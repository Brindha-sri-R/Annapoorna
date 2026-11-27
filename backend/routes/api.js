const { readCollection, appendToCollection } = require('../config/db');
const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const Contact = require('../models/Contact');

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req) {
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

async function handleApiRequest(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, service: 'annapoorna-api', timestamp: new Date().toISOString() });
  }

  if (req.method === 'POST' && pathname === '/api/orders') {
    try {
      const body = await parseJsonBody(req);
      const order = Order.createOrderPayload(body);
      if (!order.customerName || !order.phone || !order.items.length) {
        return sendJson(res, 400, { ok: false, error: 'Name, phone, and at least one dish are required.' });
      }
      appendToCollection(Order.collection, order);
      return sendJson(res, 201, { ok: true, order });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/api/orders/')) {
    const code = pathname.replace('/api/orders/', '').trim();
    const orders = readCollection(Order.collection);
    const found = orders.find(o => o.orderCode === code);
    if (!found) return sendJson(res, 404, { ok: false, error: 'Order not found' });
    return sendJson(res, 200, { ok: true, order: found });
  }

  if (req.method === 'POST' && pathname === '/api/reservations') {
    try {
      const body = await parseJsonBody(req);
      const reservation = Reservation.createReservationPayload(body);
      if (!reservation.name || !reservation.phone || !reservation.date) {
        return sendJson(res, 400, { ok: false, error: 'Name, phone, and date are required.' });
      }
      appendToCollection(Reservation.collection, reservation);
      return sendJson(res, 201, { ok: true, reservation });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'POST' && pathname === '/api/contact') {
    try {
      const body = await parseJsonBody(req);
      const contact = Contact.createContactPayload(body);
      if (!contact.name || !contact.message) {
        return sendJson(res, 400, { ok: false, error: 'Name and message are required.' });
      }
      appendToCollection(Contact.collection, contact);
      return sendJson(res, 201, { ok: true, contact });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  return sendJson(res, 404, { ok: false, error: 'API route not found' });
}

module.exports = { handleApiRequest };
