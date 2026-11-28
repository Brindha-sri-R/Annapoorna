const crypto = require('crypto');
const { isMongoConnected, findOne, insertOne } = require('../config/db');
const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const Contact = require('../models/Contact');
const User = require('../models/User');

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function getAuthenticatedUser(req) {
  const authHeader = req.headers['authorization'] || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  return User.verifyToken(match[1].trim());
}

async function handleApiRequest(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'annapoorna-api',
      database: isMongoConnected() ? 'mongodb' : 'local-json',
      timestamp: new Date().toISOString(),
    });
  }

  if (req.method === 'GET' && pathname === '/api/auth/config') {
    return sendJson(res, 200, {
      ok: true,
      googleClientId: process.env.VITE_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || '',
    });
  }

  if (req.method === 'POST' && pathname === '/api/auth/google') {
    try {
      const body = await parseJsonBody(req);
      const credential = String(body.credential || '').trim();
      if (!credential) {
        return sendJson(res, 400, { ok: false, error: 'Missing Google credential.' });
      }

      const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
      const info = await verifyRes.json();
      if (!verifyRes.ok || !info.email || info.email_verified !== 'true') {
        return sendJson(res, 401, { ok: false, error: 'Could not verify Google account.' });
      }

      const expectedAud = process.env.VITE_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || '';
      if (expectedAud && info.aud !== expectedAud) {
        return sendJson(res, 401, { ok: false, error: 'Google client mismatch.' });
      }

      const email = String(info.email).trim().toLowerCase();
      let user = await findOne(User.collection, { email });
      if (!user) {
        user = {
          id: crypto.randomUUID ? crypto.randomUUID() : `usr_${Date.now()}`,
          name: String(info.name || email.split('@')[0]).trim(),
          email,
          phone: '',
          provider: 'google',
          createdAt: new Date().toISOString(),
        };
        await insertOne(User.collection, user);
      }

      const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone || '' };
      const token = User.createToken(safeUser);
      return sendJson(res, 200, { ok: true, token, user: safeUser });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // ── Authentication Routes ──
  if (req.method === 'POST' && pathname === '/api/auth/register') {
    try {
      const body = await parseJsonBody(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const phone = String(body.phone || '').trim();
      const password = String(body.password || '');

      if (name.length < 2) {
        return sendJson(res, 400, { ok: false, error: 'Please enter your full name (at least 2 characters).' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
      }
      if (phone.replace(/\D/g, '').length < 10) {
        return sendJson(res, 400, { ok: false, error: 'Please enter a valid 10-digit phone number.' });
      }
      if (password.length < 6) {
        return sendJson(res, 400, { ok: false, error: 'Password must be at least 6 characters long.' });
      }

      const existing = await findOne(User.collection, { email });
      if (existing) {
        return sendJson(res, 409, { ok: false, error: 'An account with this email already exists. Please sign in.' });
      }

      const newUser = {
        id: crypto.randomUUID ? crypto.randomUUID() : `usr_${Date.now()}`,
        name,
        email,
        phone,
        passwordHash: User.hashPassword(password),
        createdAt: new Date().toISOString(),
      };
      await insertOne(User.collection, newUser);

      const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone };
      const token = User.createToken(safeUser);
      return sendJson(res, 201, { ok: true, token, user: safeUser });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const body = await parseJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');

      if (!email || !password) {
        return sendJson(res, 400, { ok: false, error: 'Email and password are required.' });
      }

      const user = await findOne(User.collection, { email });
      if (!user || !User.verifyPassword(password, user.passwordHash)) {
        return sendJson(res, 401, { ok: false, error: 'Invalid email or password.' });
      }

      const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone };
      const token = User.createToken(safeUser);
      return sendJson(res, 200, { ok: true, token, user: safeUser });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'GET' && pathname === '/api/auth/me') {
    const authUser = getAuthenticatedUser(req);
    if (!authUser) {
      return sendJson(res, 401, { ok: false, error: 'Not authenticated.' });
    }
    return sendJson(res, 200, { ok: true, user: authUser });
  }

  // ── Orders (Strict Login Required) ──
  if (req.method === 'POST' && pathname === '/api/orders') {
    const authUser = getAuthenticatedUser(req);
    if (!authUser) {
      return sendJson(res, 401, { ok: false, error: 'Login required. Please sign in before placing an order.' });
    }

    try {
      const body = await parseJsonBody(req);
      const order = Order.createOrderPayload(body);
      if (!order.customerName || !order.phone || !order.items.length) {
        return sendJson(res, 400, { ok: false, error: 'Name, phone, and at least one dish are required.' });
      }
      order.userId = authUser.id;
      order.userEmail = authUser.email;
      await insertOne(Order.collection, order);
      return sendJson(res, 201, { ok: true, order });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/api/orders/')) {
    const authUser = getAuthenticatedUser(req);
    if (!authUser) {
      return sendJson(res, 401, { ok: false, error: 'Login required.' });
    }
    const code = pathname.replace('/api/orders/', '').trim();
    const found = await findOne(Order.collection, { orderCode: code, userId: authUser.id });
    if (!found) return sendJson(res, 404, { ok: false, error: 'Order not found' });
    return sendJson(res, 200, { ok: true, order: found });
  }

  // ── Reservations ──
  if (req.method === 'POST' && pathname === '/api/reservations') {
    try {
      const body = await parseJsonBody(req);
      const reservation = Reservation.createReservationPayload(body);
      if (!reservation.name || !reservation.phone || !reservation.date) {
        return sendJson(res, 400, { ok: false, error: 'Name, phone, and date are required.' });
      }
      await insertOne(Reservation.collection, reservation);
      return sendJson(res, 201, { ok: true, reservation });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // ── Contact Enquiries ──
  if (req.method === 'POST' && pathname === '/api/contact') {
    try {
      const body = await parseJsonBody(req);
      const contact = Contact.createContactPayload(body);
      if (!contact.name || !contact.message) {
        return sendJson(res, 400, { ok: false, error: 'Name and message are required.' });
      }
      await insertOne(Contact.collection, contact);
      return sendJson(res, 201, { ok: true, contact });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  return sendJson(res, 404, { ok: false, error: 'API route not found' });
}

module.exports = { handleApiRequest };
