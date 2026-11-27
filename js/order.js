document.addEventListener('DOMContentLoaded', () => {
  const CART_KEY = 'annapoorna_cart';
  const AUTH_TOKEN_KEY = 'annapoorna_auth_token';
  const AUTH_USER_KEY = 'annapoorna_auth_user';
  let orderType = 'takeaway';

  const QUICK_ITEMS = [
    { id: 'masala-dosa', name: 'Masala Dosa', price: 95, img: 'assests/images/Masal Dosa.webp' },
    { id: 'banana-leaf-meals', name: 'Banana Leaf Meals', price: 160, img: 'assests/images/Banana Leaf Meals.webp' },
    { id: 'filter-coffee', name: 'Filter Coffee', price: 45, img: 'assests/images/Filter Coffee.webp' },
  ];

  const IMAGE_MAP = {
    'masala-dosa': 'assests/images/Masal Dosa.webp',
    'ghee-podi-dosa': 'assests/images/Ghee Podi Dosa.webp',
    'idli-sambar': 'assests/images/Idli Sambar.webp',
    'medu-vada': 'assests/images/Medu Vada.webp',
    'ven-pongal': 'assests/images/Ven Pongal.webp',
    'banana-leaf-meals': 'assests/images/Banana Leaf Meals.webp',
    'chettinad-thali': 'assests/images/chettinadu thali.webp',
    'filter-coffee': 'assests/images/Filter Coffee.webp',
    'curd-rice': 'assests/images/Curd Rice.webp',
    'kara-kuzhambu': 'assests/images/Karakulambu.webp',
    'urundai-kuzhambu': 'assests/images/Urundai kulambu.webp',
    'semiya-payasam': 'assests/images/Semiya Payasam.webp',
    'mysore-pak': 'assests/images/Mysore Pak.webp',
    'masala-chai': 'assests/images/masala chai.webp',
    'spiced-buttermilk': 'assests/images/Spiced Buttermilk.webp',
  };

  async function safeFetchJson(url, options = {}) {
    if (window.location.protocol === 'file:') {
      throw new Error('Please start the server with "npm run dev" and open http://localhost:3000/order.html.');
    }
    const res = await fetch(url, options);
    const rawText = await res.text();
    let json = null;
    try {
      json = rawText ? JSON.parse(rawText) : {};
    } catch {
      throw new Error('Backend API is not responding with JSON. Make sure "npm run dev" is running on this port.');
    }
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `Request failed (${res.status}).`);
    }
    return json;
  }

  function getAuthSession() {
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      const user = JSON.parse(localStorage.getItem(AUTH_USER_KEY) || 'null');
      return token && user ? { token, user } : null;
    } catch {
      return null;
    }
  }

  function saveAuthSession(token, user) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }

  function clearAuthSession() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }

  function syncAuthUI() {
    const session = getAuthSession();
    const loggedOutView = document.getElementById('authLoggedOutView');
    const loggedInView = document.getElementById('authLoggedInView');
    const userDisplay = document.getElementById('authUserDisplay');
    const formCard = document.getElementById('orderFormCard');
    const fieldset = document.getElementById('orderFormFieldset');
    const subEl = document.getElementById('orderFormSub');
    const submitBtn = document.getElementById('confirmOrderBtn');

    if (session) {
      loggedOutView.classList.add('is-hidden');
      loggedInView.classList.remove('is-hidden');
      userDisplay.textContent = `${session.user.name} (${session.user.email})`;
      formCard.classList.remove('is-locked');
      fieldset.disabled = false;
      subEl.textContent = 'Choose how you would like your meal prepared.';
      submitBtn.textContent = 'Confirm Order';

      const nameInput = document.getElementById('orderCustomerName');
      const phoneInput = document.getElementById('orderPhone');
      const emailInput = document.getElementById('orderEmail');
      if (nameInput && !nameInput.value) nameInput.value = session.user.name || '';
      if (phoneInput && !phoneInput.value) phoneInput.value = session.user.phone || '';
      if (emailInput && !emailInput.value) emailInput.value = session.user.email || '';
    } else {
      loggedOutView.classList.remove('is-hidden');
      loggedInView.classList.add('is-hidden');
      formCard.classList.add('is-locked');
      fieldset.disabled = true;
      subEl.textContent = 'Sign in above to unlock order placement.';
      submitBtn.textContent = 'Sign In to Confirm Order';
    }
  }

  // Auth Tabs (Login / Register)
  const authTabs = document.querySelectorAll('.order-auth-tab');
  const loginForm = document.getElementById('orderLoginForm');
  const registerForm = document.getElementById('orderRegisterForm');
  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      authTabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const mode = tab.dataset.authTab;
      loginForm.classList.toggle('is-hidden', mode !== 'login');
      registerForm.classList.toggle('is-hidden', mode !== 'register');
    });
  });

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('loginFeedback');
      const btn = document.getElementById('loginSubmitBtn');
      fb.textContent = '';

      const fd = new FormData(loginForm);
      const email = String(fd.get('email') || '').trim();
      const password = String(fd.get('password') || '');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fb.textContent = 'Please enter a valid email address.';
        return;
      }
      if (password.length < 6) {
        fb.textContent = 'Password must be at least 6 characters.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Signing In...';
      try {
        const json = await safeFetchJson('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        saveAuthSession(json.token, json.user);
        loginForm.reset();
        syncAuthUI();
      } catch (err) {
        fb.textContent = err.message;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sign In & Continue';
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('registerFeedback');
      const btn = document.getElementById('registerSubmitBtn');
      fb.textContent = '';

      const fd = new FormData(registerForm);
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const password = String(fd.get('password') || '');

      if (name.length < 2) {
        fb.textContent = 'Please enter your full name (at least 2 characters).';
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        fb.textContent = 'Please enter a valid 10-digit phone number.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fb.textContent = 'Please enter a valid email address.';
        return;
      }
      if (password.length < 6) {
        fb.textContent = 'Password must be at least 6 characters.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Creating Account...';
      try {
        const json = await safeFetchJson('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, email, password }),
        });
        saveAuthSession(json.token, json.user);
        registerForm.reset();
        syncAuthUI();
      } catch (err) {
        fb.textContent = err.message;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Create Account & Continue';
      }
    });
  }

  const signOutBtn = document.getElementById('orderSignOutBtn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      clearAuthSession();
      syncAuthUI();
    });
  }

  // Ask to log out when navigating away from order.html while signed in
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return;
    link.addEventListener('click', () => {
      const session = getAuthSession();
      if (session) {
        const shouldLogout = window.confirm(`You are signed in as ${session.user.name}. Do you want to log out before leaving?`);
        if (shouldLogout) {
          clearAuthSession();
        }
      }
    });
  });

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  function renderSummary() {
    const cart = getCart();
    const listEl = document.getElementById('orderItemsList');
    const countEl = document.getElementById('orderItemCount');
    const subEl = document.getElementById('orderSubtotal');
    const totalEl = document.getElementById('orderGrandTotal');
    if (!listEl) return;

    const totalQty = cart.reduce((s, i) => s + i.quantity, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    if (countEl) countEl.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;
    if (subEl) subEl.textContent = `\u20B9${subtotal}`;
    if (totalEl) totalEl.textContent = `\u20B9${subtotal}`;

    if (!cart.length) {
      listEl.innerHTML = `
        <div class="order-empty">
          <p>Your banana leaf is empty. Add a dish below or browse the menu.</p>
          <div class="order-quick-add">
            ${QUICK_ITEMS.map(q => `<button type="button" class="order-quick-chip" data-quick-id="${q.id}">+ ${q.name} (\u20B9${q.price})</button>`).join('')}
          </div>
        </div>
      `;
      listEl.querySelectorAll('.order-quick-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = QUICK_ITEMS.find(q => q.id === btn.dataset.quickId);
          if (!item) return;
          const next = getCart();
          next.push({ id: item.id, name: item.name, price: item.price, imgSrc: item.id, quantity: 1 });
          saveCart(next);
          renderSummary();
        });
      });
      return;
    }

    listEl.innerHTML = cart.map(item => {
      const thumb = IMAGE_MAP[item.imgSrc || item.id] || 'assests/images/Banana Leaf Meals.webp';
      return `
        <div class="order-item-row">
          <img src="${thumb}" alt="${item.name}">
          <div>
            <div class="order-item-row__title">${item.name}</div>
            <div class="order-item-row__unit">\u20B9${item.price} each</div>
          </div>
          <div class="order-item-row__qty">
            <button type="button" class="order-qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span>${item.quantity}</span>
            <button type="button" class="order-qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase quantity">&plus;</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.order-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const delta = Number(btn.dataset.delta);
        const next = getCart().map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0);
        saveCart(next);
        renderSummary();
      });
    });
  }

  // Order type selector
  const typeBtns = document.querySelectorAll('.order-type-btn');
  const addrLabel = document.getElementById('addressLabel');
  const addrInput = document.getElementById('addressInput');
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      orderType = btn.dataset.orderType;
      if (orderType === 'dine-in') {
        addrLabel.textContent = 'Table Number / Arrival Time';
        addrInput.placeholder = 'e.g. Table 4 or Arriving at 1:15 PM';
      } else if (orderType === 'delivery') {
        addrLabel.textContent = 'Tiruppur Delivery Address';
        addrInput.placeholder = 'House no., street, landmark';
      } else {
        addrLabel.textContent = 'Pickup Time / Notes';
        addrInput.placeholder = 'e.g. Ready in 20 mins';
      }
    });
  });

  // Form submit -> POST /api/orders (Strict Auth Required)
  const form = document.getElementById('placeOrderForm');
  const feedback = document.getElementById('orderFeedback');
  const submitBtn = document.getElementById('confirmOrderBtn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.textContent = '';

      const session = getAuthSession();
      if (!session) {
        feedback.textContent = 'Please sign in before placing an order.';
        syncAuthUI();
        return;
      }

      const cart = getCart();
      if (!cart.length) {
        feedback.textContent = 'Please add at least one dish to your banana leaf before confirming.';
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      if (!String(data.customerName || '').trim() || String(data.phone || '').replace(/\D/g, '').length < 10) {
        feedback.textContent = 'Please enter your full name and a valid 10-digit phone number.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Ticket...';

      let orderResult = null;
      try {
        const json = await safeFetchJson('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.token}`,
          },
          body: JSON.stringify({ ...data, orderType, items: cart }),
        });
        orderResult = json.order;
      } catch (err) {
        if (err.message.toLowerCase().includes('login required') || err.message.toLowerCase().includes('authenticated')) {
          clearAuthSession();
          syncAuthUI();
        }
        feedback.textContent = err.message;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirm Order';
        return;
      }

      saveCart([]);
      renderSummary();
      form.reset();
      syncAuthUI();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm Order';

      const modal = document.getElementById('orderConfirmedModal');
      const codeEl = document.getElementById('confirmedOrderCode');
      const detailsEl = document.getElementById('confirmedOrderDetails');
      if (codeEl) codeEl.textContent = `Order ${orderResult.orderCode}`;
      if (detailsEl) {
        detailsEl.innerHTML = `
          <div class="modal-summary-item"><span>Guest</span><span>${data.customerName}</span></div>
          <div class="modal-summary-item"><span>Order Type</span><span>${orderType.toUpperCase()}</span></div>
          <div class="modal-summary-item"><span>Total</span><span>\u20B9${orderResult.subtotal}</span></div>
        `;
      }
      if (modal) {
        modal.classList.add('is-active');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  }

  syncAuthUI();
  renderSummary();
});
