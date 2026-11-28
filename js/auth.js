(() => {
  const TOKEN_KEY = 'annapoorna_auth_token';
  const USER_KEY = 'annapoorna_auth_user';
  let onAuthSuccessCallback = null;
  let googleInitialized = false;

  function showSiteToast(message) {
    let toast = document.getElementById('siteToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'siteToast';
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  async function safeFetchJson(url, options = {}) {
    if (window.location.protocol === 'file:') {
      throw new Error('Please run "npm run dev" and open http://localhost:3000.');
    }
    const res = await fetch(url, options);
    const raw = await res.text();
    let json = {};
    try {
      json = raw ? JSON.parse(raw) : {};
    } catch {
      throw new Error('Server did not return JSON. Please ensure "npm run dev" or Vercel API is active.');
    }
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `Request failed (${res.status}).`);
    }
    return json;
  }

  function getSession() {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
      return token && user ? { token, user } : null;
    } catch {
      return null;
    }
  }

  function saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  function closeAuthModal() {
    const modal = document.getElementById('authPopupModal');
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  async function initGoogleButton() {
    if (googleInitialized) return;
    const slot = document.getElementById('googleSignInSlot');
    if (!slot) return;

    try {
      const cfg = await safeFetchJson('/api/auth/config');
      if (!cfg.googleClientId) return;

      const tryRender = () => {
        if (!window.google || !window.google.accounts || !window.google.accounts.id) return false;
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId,
          callback: async (response) => {
            const errEl = document.getElementById('authModalError');
            if (errEl) errEl.textContent = '';
            try {
              const json = await safeFetchJson('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credential: response.credential }),
              });
              saveSession(json.token, json.user);
              closeAuthModal();
              showSiteToast(`Welcome, ${json.user.name}!`);
              if (typeof onAuthSuccessCallback === 'function') {
                onAuthSuccessCallback(json);
              }
            } catch (err) {
              if (errEl) errEl.textContent = err.message;
            }
          },
        });
        slot.innerHTML = '';
        window.google.accounts.id.renderButton(slot, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          width: 340,
          text: 'continue_with',
        });
        googleInitialized = true;
        return true;
      };

      if (!tryRender()) {
        let attempts = 0;
        const timer = setInterval(() => {
          attempts += 1;
          if (tryRender() || attempts > 20) clearInterval(timer);
        }, 250);
      }
    } catch {
      // Keep styled fallback button visible if offline or unconfigured
    }
  }

  function bindGoogleFallback() {
    const fbBtn = document.getElementById('googleSignInFallbackBtn');
    if (!fbBtn) return;
    fbBtn.addEventListener('click', () => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.prompt();
      } else {
        const errEl = document.getElementById('authModalError');
        if (errEl) errEl.textContent = 'Google Sign-In is unavailable right now. Please sign in with email or add VITE_GOOGLE_CLIENT_ID in Vercel.';
      }
    });
  }

  function openAuthModal({ onSuccess } = {}) {
    const modal = document.getElementById('authPopupModal');
    if (!modal) return;
    onAuthSuccessCallback = onSuccess || null;
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    initGoogleButton();
  }

  function bindAuthModal() {
    const modal = document.getElementById('authPopupModal');
    if (!modal) return;

    const overlay = document.getElementById('authPopupOverlay');
    const closeBtn = document.getElementById('closeAuthPopup');
    const switchBtn = document.getElementById('authSwitchBtn');
    const switchPrompt = document.getElementById('authSwitchPrompt');
    const titleEl = document.getElementById('authModalTitle');
    const subEl = document.getElementById('authModalSub');
    const loginForm = document.getElementById('popupLoginForm');
    const registerForm = document.getElementById('popupRegisterForm');
    const errEl = document.getElementById('authModalError');

    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
    if (overlay) overlay.addEventListener('click', closeAuthModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) {
        closeAuthModal();
      }
    });

    // Password eye toggle
    modal.querySelectorAll('.auth-pw-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.closest('.auth-input-wrap')?.querySelector('input');
        if (!input) return;
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        btn.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
      });
    });

    // Helper to switch between Sign In and Create Account
    const setAuthMode = (mode) => {
      if (errEl) errEl.textContent = '';
      const isRegister = mode === 'register';
      if (loginForm) loginForm.classList.toggle('is-hidden', isRegister);
      if (registerForm) registerForm.classList.toggle('is-hidden', !isRegister);
      if (titleEl) titleEl.textContent = isRegister ? 'Create account' : 'Sign in';
      if (subEl) subEl.textContent = isRegister
        ? 'Create your guest account to place orders at Annapoorna.'
        : 'Sign in to continue to your Annapoorna banana leaf order.';
      if (switchPrompt) switchPrompt.textContent = isRegister ? 'Already have an account?' : "Don't have an account?";
      if (switchBtn) {
        switchBtn.textContent = isRegister ? 'Sign in' : 'Sign up';
        switchBtn.dataset.mode = isRegister ? 'login' : 'register';
      }
    };

    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        setAuthMode(switchBtn.dataset.mode || 'register');
      });
    }

    const backToLoginBtn = document.getElementById('authBackToLoginBtn');
    if (backToLoginBtn) {
      backToLoginBtn.addEventListener('click', () => setAuthMode('login'));
    }

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (errEl) errEl.textContent = '';
        const btn = loginForm.querySelector('button[type="submit"]');
        const fd = new FormData(loginForm);
        const email = String(fd.get('email') || '').trim();
        const password = String(fd.get('password') || '');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (errEl) errEl.textContent = 'Please enter a valid email address.';
          return;
        }
        if (password.length < 6) {
          if (errEl) errEl.textContent = 'Password must be at least 6 characters.';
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
          saveSession(json.token, json.user);
          loginForm.reset();
          closeAuthModal();
          showSiteToast(`Signed in as ${json.user.name}`);
          if (typeof onAuthSuccessCallback === 'function') {
            onAuthSuccessCallback(json);
          }
        } catch (err) {
          if (errEl) errEl.textContent = err.message;
        } finally {
          btn.disabled = false;
          btn.textContent = 'Sign In & Continue';
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (errEl) errEl.textContent = '';
        const btn = registerForm.querySelector('button[type="submit"]');
        const fd = new FormData(registerForm);
        const name = String(fd.get('name') || '').trim();
        const phone = String(fd.get('phone') || '').trim();
        const email = String(fd.get('email') || '').trim();
        const password = String(fd.get('password') || '');

        if (name.length < 2) {
          if (errEl) errEl.textContent = 'Please enter your full name (at least 2 characters).';
          return;
        }
        if (phone.replace(/\D/g, '').length < 10) {
          if (errEl) errEl.textContent = 'Please enter a valid 10-digit phone number.';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (errEl) errEl.textContent = 'Please enter a valid email address.';
          return;
        }
        if (password.length < 6) {
          if (errEl) errEl.textContent = 'Password must be at least 6 characters.';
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
          saveSession(json.token, json.user);
          registerForm.reset();
          closeAuthModal();
          showSiteToast(`Welcome to Annapoorna, ${json.user.name}!`);
          if (typeof onAuthSuccessCallback === 'function') {
            onAuthSuccessCallback(json);
          }
        } catch (err) {
          if (errEl) errEl.textContent = err.message;
        } finally {
          btn.disabled = false;
          btn.textContent = 'Create Account & Continue';
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindAuthModal();
    bindGoogleFallback();
  });

  window.AnnapoornaAuth = {
    getSession,
    saveSession,
    clearSession,
    openAuthModal,
    closeAuthModal,
    showSiteToast,
    safeFetchJson,
  };
})();
