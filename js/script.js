document.addEventListener('DOMContentLoaded', () => {
  initPageTransitions();
  initHeroIntro();
  initScrollProgress();
  initScrollReveal();
  initMenuFilters();
  initMenuPreview();
  initActiveTopNav();
  initForms();
  initHeaderScroll();
  initStoryOverlay();
  initCartDrawer();
  initReviewsSlider();
  initMenuNavigation();
  initMenuShowMore();
  initHeroParallax();
  initScrollEffects();
  initGalleryLightbox();
  initMobileNav();
  initCircularCategories();
});

function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${percent}%`;
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

function initScrollReveal() {
  const revealClasses = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
  const selector = revealClasses.join(', ');
  const items = document.querySelectorAll(selector);
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings in grids automatically
        const el = entry.target;
        const parent = el.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter(
            c => c.classList.contains('reveal') ||
                 c.classList.contains('reveal-left') ||
                 c.classList.contains('reveal-right') ||
                 c.classList.contains('reveal-scale')
          );
          const i = siblings.indexOf(el);
          if (i > 0 && !el.style.transitionDelay) {
            el.style.transitionDelay = `${i * 80}ms`;
          }
        }
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
}

function initMenuFilters() {
  const filters = Array.from(document.querySelectorAll('.menu-filter'));
  const items = Array.from(document.querySelectorAll('.menu-item'));
  if (!filters.length || !items.length) return;

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      const category = filter.dataset.filter;

      filters.forEach(item => item.classList.remove('is-active'));
      filter.classList.add('is-active');

      items.forEach(item => {
        const shouldShow = category === 'all' || item.dataset.category === category;
        item.classList.toggle('is-filtered-out', !shouldShow);
      });

      // Sync circular category pills if present
      document.querySelectorAll('.cat-pill').forEach(p => {
        p.classList.toggle('is-active', p.dataset.filter === category);
      });

      const firstVisible = items.find(item => !item.classList.contains('is-filtered-out'));
      if (firstVisible) setActiveMenuItem(firstVisible);
    });
  });

  // Circular category strip clicks -> filter & scroll to specials
  const catPills = document.querySelectorAll('.cat-pill');
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      const targetTab = Array.from(filters).find(f => f.dataset.filter === cat);
      if (targetTab) targetTab.click();
      const menuSection = document.getElementById('menu');
      if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initMenuPreview() {
  const items = Array.from(document.querySelectorAll('.menu-item'));
  if (!items.length) return;

  items.forEach(item => {
    item.addEventListener('mouseenter', () => setActiveMenuItem(item));
    item.addEventListener('focus', () => setActiveMenuItem(item));
  });
}

function setActiveMenuItem(item) {
  const key = item.dataset.image;
  const layers = document.querySelectorAll('.menu-preview__image');

  document.querySelectorAll('.menu-item').forEach(menuItem => {
    menuItem.classList.toggle('is-active', menuItem === item);
  });

  layers.forEach(layer => {
    layer.classList.toggle('is-active', layer.dataset.key === key);
  });

  const captionBox = document.getElementById('menuPreviewCaption');
  if (captionBox) {
    const titleEl = item.querySelector('h3');
    const priceEl = item.querySelector('span');
    const capTitle = captionBox.querySelector('h4');
    const capPrice = captionBox.querySelector('span');
    if (capTitle && titleEl) capTitle.textContent = titleEl.textContent;
    if (capPrice && priceEl) capPrice.textContent = priceEl.textContent;
  }
}

/* ============================================================
   HERO PARALLAX SCROLL
   ============================================================ */
function initHeroParallax() {
  const heroBg = document.querySelector('.hero__bg');
  const heroBgImg = document.getElementById('heroBgImg');
  const hero = document.getElementById('home');
  if (!heroBg || !hero) return;

  let ticking = false;

  const updateParallax = () => {
    const scrollY = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrollY > heroHeight * 1.2) { ticking = false; return; }

    // Move background up at 40% of scroll speed
    heroBg.style.transform = `translateY(${scrollY * 0.38}px)`;

    // Subtly brighten image as user scrolls away
    if (heroBgImg) {
      const brightness = 0.28 + Math.min(scrollY / heroHeight, 1) * 0.1;
      heroBgImg.style.filter = `brightness(${brightness}) saturate(1.1)`;
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateParallax); ticking = true; }
  }, { passive: true });
}

/* ============================================================
   ADVANCED SCROLL EFFECTS
   ============================================================ */
function initScrollEffects() {

  /* 1. Hero content drifts up + fades as user scrolls */
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const s = window.scrollY;
      heroContent.style.transform = `translateY(${s * 0.08}px)`;
      heroContent.style.opacity = String(Math.max(0, 1 - s / 950));
    }, { passive: true });
  }

  /* 2. Feature columns staggered slide-up */
  const featureCols = document.querySelectorAll('.feature-col');
  if (featureCols.length) {
    const revealStyle = document.createElement('style');
    revealStyle.textContent = '.feature-col.fc-visible{opacity:1!important;transform:translateY(0)!important;}';
    document.head.appendChild(revealStyle);

    const colObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const col = entry.target;
          const i = Array.from(col.parentElement.children).indexOf(col);
          setTimeout(() => col.classList.add('fc-visible'), i * 90);
          colObs.unobserve(col);
        }
      });
    }, { threshold: 0.12 });

    featureCols.forEach(col => {
      col.style.cssText += 'opacity:0;transform:translateY(32px);transition:opacity 650ms cubic-bezier(0.215,0.61,0.355,1),transform 650ms cubic-bezier(0.215,0.61,0.355,1);';
      colObs.observe(col);
    });
  }

  /* 3. Section headings slide in from left */
  document.querySelectorAll('.section-heading h2').forEach(h => {
    h.style.cssText += 'opacity:0;transform:translateX(-28px);';
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.transition = 'opacity 900ms ease,transform 900ms cubic-bezier(0.16,1,0.3,1)';
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateX(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    obs.observe(h);
  });

  /* 4. Gallery cards scale-up stagger */
  const galleryCards = document.querySelectorAll('.gallery-card');
  if (galleryCards.length) {
    const gObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const i = Array.from(card.parentElement.children).indexOf(card);
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          }, i * 80);
          gObs.unobserve(card);
        }
      });
    }, { threshold: 0.08 });

    galleryCards.forEach(card => {
      card.style.cssText += 'opacity:0;transform:scale(0.93) translateY(22px);transition:opacity 700ms ease,transform 700ms cubic-bezier(0.16,1,0.3,1);';
      gObs.observe(card);
    });
  }

  /* 5. Review container fade-scale on entry */
  const reviewsContainer = document.querySelector('.reviews-container');
  if (reviewsContainer) {
    reviewsContainer.style.cssText += 'opacity:0;transform:scale(0.97);';
    const rObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.transition = 'opacity 800ms ease,transform 800ms cubic-bezier(0.16,1,0.3,1)';
          e.target.style.opacity = '1';
          e.target.style.transform = 'scale(1)';
          rObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    rObs.observe(reviewsContainer);
  }

  /* 6. Navbar brand shrinks on scroll */
  const brand = document.querySelector('.navbar__brand');
  if (brand) {
    window.addEventListener('scroll', () => {
      brand.style.transition = 'font-size 400ms ease';
      brand.style.fontSize = window.scrollY > 60 ? '20px' : '';
    }, { passive: true });
  }
}

function initActiveTopNav() {
  const links = Array.from(document.querySelectorAll('.navbar__links a'));
  const sections = links
    .map(link => {
      const href = link.getAttribute('href');
      if (href && href.includes('#')) {
        const hash = href.substring(href.indexOf('#') + 1);
        return document.getElementById(hash);
      }
      return null;
    })
    .filter(Boolean);

  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const href = link.getAttribute('href');
        const hash = href && href.includes('#') ? href.substring(href.indexOf('#')) : '';
        link.classList.toggle('is-active', hash === `#${entry.target.id}`);
      });
    });
  }, {
    rootMargin: '-42% 0px -48% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}

function initForms() {
  const reserveForm = document.querySelector('.reserve__form');
  const bookingModal = document.getElementById('bookingSuccessModal');
  const bookingDetails = document.getElementById('bookingSummaryDetails');
  const bookingCloseBtn = document.getElementById('closeBookingModal');
  const bookingOverlay = document.getElementById('bookingSuccessOverlay');

  if (reserveForm && bookingModal && bookingDetails && bookingCloseBtn) {
    // Prevent selecting past reservation dates
    const dateInput = reserveForm.querySelector('input[type="date"]');
    const todayStr = new Date().toISOString().split('T')[0];
    if (dateInput) {
      dateInput.min = todayStr;
      if (!dateInput.value) dateInput.value = todayStr;
    }

    const feedbackEl = reserveForm.querySelector('#reserveFeedback');
    const submitBtn = reserveForm.querySelector('button[type="submit"]');

    reserveForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (feedbackEl) {
        feedbackEl.textContent = '';
        feedbackEl.classList.remove('is-success');
      }

      const formData = new FormData(reserveForm);
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const date = String(formData.get('date') || '').trim();
      const guests = Number(formData.get('guests') || 0);

      if (!name || !phone || !date || guests < 1) {
        if (feedbackEl) feedbackEl.textContent = 'Please complete all required fields (Name, Phone, Guests, and Date).';
        return;
      }
      if (date < todayStr) {
        if (feedbackEl) feedbackEl.textContent = 'Please select today or a future reservation date.';
        return;
      }

      const payload = {
        name,
        phone,
        email: String(formData.get('email') || '').trim(),
        guests,
        date,
        time: String(formData.get('time') || '').trim(),
        requests: String(formData.get('requests') || '').trim(),
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Reserving...';
      }

      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch('/api/reservations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const json = await res.json();
          if (!res.ok || !json.ok) {
            throw new Error(json.error || 'Unable to submit reservation.');
          }
        } catch (err) {
          if (feedbackEl) feedbackEl.textContent = err.message || 'Could not reach reservation service. Please try again.';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Book My Table';
          }
          return;
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Book My Table';
      }

      bookingDetails.innerHTML = `
        <div class="modal-summary-item"><span>Guest Name</span><span>${payload.name}</span></div>
        <div class="modal-summary-item"><span>Party Size</span><span>${payload.guests} guests</span></div>
        <div class="modal-summary-item"><span>Date</span><span>${payload.date}</span></div>
        <div class="modal-summary-item"><span>Time</span><span>${payload.time}</span></div>
      `;

      bookingModal.classList.add('is-active');
      bookingModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const closeBooking = () => {
        bookingModal.classList.remove('is-active');
        bookingModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        reserveForm.reset();
        if (dateInput) dateInput.value = todayStr;
      };

      bookingCloseBtn.addEventListener('click', closeBooking, { once: true });
      if (bookingOverlay) bookingOverlay.addEventListener('click', closeBooking, { once: true });
    });
  }

  // Handle contact page form if present
  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', async event => {
      event.preventDefault();
      const fd = new FormData(contactPageForm);
      const payload = {
        name: fd.get('contact-name'),
        phone: fd.get('contact-phone'),
        email: fd.get('contact-email'),
        subject: fd.get('subject'),
        message: fd.get('message'),
      };
      if (window.location.protocol !== 'file:') {
        try {
          await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
        } catch {
          // Fallback to client confirmation
        }
      }
      contactPageForm.reset();
      if (window.AnnapoornaAuth) {
        window.AnnapoornaAuth.showSiteToast('Thank you for reaching out! We will contact you soon.');
      }
    });
  }

  // Handle other generic contact forms
  document.querySelectorAll('form:not(.reserve__form):not(#contactPageForm):not(#placeOrderForm):not(#popupLoginForm):not(#popupRegisterForm)').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      form.classList.add('is-submitted');
      window.setTimeout(() => {
        form.classList.remove('is-submitted');
        form.reset();
        if (window.AnnapoornaAuth) {
          window.AnnapoornaAuth.showSiteToast('Thank you for reaching out! We will contact you soon.');
        }
      }, 900);
    });
  });
}

/* --- HEADER SCROLL STATE --- */
function initHeaderScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --- FULLSCREEN STORY OVERLAY CONTROLLER --- */
function initStoryOverlay() {
  const overlay = document.getElementById('storyOverlay');
  const openLinks = [
    document.getElementById('heritageLink'),
    document.getElementById('heroStoryLink')
  ].filter(Boolean);
  const closeBtn = document.getElementById('closeStory');

  if (!overlay || !openLinks.length || !closeBtn) return;

  const openOverlay = (e) => {
    if (e) e.preventDefault();
    overlay.classList.add('is-active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent bg scroll
  };

  const closeOverlay = () => {
    overlay.classList.remove('is-active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openLinks.forEach(link => link.addEventListener('click', openOverlay));
  closeBtn.addEventListener('click', closeOverlay);

  // Tab switching logic
  const tabs = document.querySelectorAll('.story-overlay__tab');
  const panes = document.querySelectorAll('.story-overlay__pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });

      panes.forEach(pane => {
        const isActive = pane.id === `pane-${targetTab}`;
        pane.classList.toggle('is-active', isActive);
      });
    });
  });
}

/* --- CART DRAWER & LEAF SYSTEM --- */
const CART_STORAGE_KEY = 'annapoorna_cart';
let cart = [];

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

function initCartDrawer() {
  cart = loadCart();
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartDrawerOverlay');
  const toggle = document.getElementById('cartToggle');
  const closeBtn = document.getElementById('closeCart');
  const startAdding = document.getElementById('startAdding');
  const checkoutBtn = document.getElementById('checkoutBtn');

  updateCartUI();
  if (!drawer || !toggle || !closeBtn) return;

  const toggleDrawer = (e) => {
    if (e) e.preventDefault();
    const isActive = drawer.classList.toggle('is-active');
    if (overlay) overlay.classList.toggle('is-active', isActive);
    drawer.setAttribute('aria-hidden', isActive ? 'false' : 'true');
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-active');
    if (overlay) overlay.classList.remove('is-active');
    drawer.setAttribute('aria-hidden', 'true');
  };

  toggle.addEventListener('click', toggleDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  if (startAdding) startAdding.addEventListener('click', closeDrawer);

  // Intercept '+' button clicks
  const itemButtons = document.querySelectorAll('.menu-item button, .special-card__add');
  itemButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const menuItem = button.closest('.menu-item, .special-card');
      if (!menuItem) return;

      const id = menuItem.dataset.image;
      const nameEl = menuItem.querySelector('h3, .special-card__title');
      const priceEl = menuItem.querySelector('.special-card__price') || menuItem.querySelector('span');
      const name = nameEl ? nameEl.textContent.trim() : 'Dish';
      const priceText = priceEl ? priceEl.textContent : '0';
      const price = parseInt(priceText.replace(/[^0-9]/g, ''), 10);
      const imgSrc = menuItem.dataset.image;

      addToCart({ id, name, price, imgSrc });

      // Show button added state temporarily
      button.classList.add('is-added');
      window.setTimeout(() => button.classList.remove('is-added'), 360);

      // Slide open the drawer for immediate feedback
      drawer.classList.add('is-active');
      if (overlay) overlay.classList.add('is-active');
      drawer.setAttribute('aria-hidden', 'false');
    });
  });

  // Navigate to dedicated Place Order page (require Sign In popup first)
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      saveCart();
      if (window.AnnapoornaAuth && !window.AnnapoornaAuth.getSession()) {
        closeDrawer();
        window.AnnapoornaAuth.openAuthModal({
          onSuccess: () => {
            window.location.href = 'order.html';
          },
        });
        return;
      }
      window.location.href = 'order.html';
    });
  }
}

function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  saveCart();
  const itemsContainer = document.getElementById('cartItemsList');
  const emptyMsg = document.getElementById('cartEmptyMessage');
  const footer = document.getElementById('cartFooter');
  const countEl = document.getElementById('cartCount');
  const leafCountEl = document.getElementById('leafCount');
  const subtotalEl = document.getElementById('cartSubtotal');

  if (!itemsContainer) return;

  // Clear container
  itemsContainer.innerHTML = '';

  let totalQty = 0;
  let subtotal = 0;

  if (cart.length === 0) {
    emptyMsg.style.display = 'block';
    footer.style.display = 'none';
  } else {
    emptyMsg.style.display = 'none';
    footer.style.display = 'block';

    cart.forEach(item => {
      totalQty += item.quantity;
      subtotal += item.price * item.quantity;

      // Find real image path
      const cardImg = document.querySelector(`.special-card[data-image="${item.imgSrc}"] img`);
      const previewImg = document.querySelector(`.menu-preview__image[data-key="${item.imgSrc}"] img`);
      const imgSrcPath = cardImg ? cardImg.getAttribute('src') : (previewImg ? previewImg.getAttribute('src') : 'assests/images/hero-bg.jpg');

      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <div class="cart-item__thumb">
          <img src="${imgSrcPath}" alt="${item.name}">
        </div>
        <div class="cart-item__details">
          <h3>${item.name}</h3>
          <div class="cart-item__price">&#8377;${item.price}</div>
        </div>
        <div class="cart-item__actions">
          <div class="cart-item__qty">
            <button type="button" class="minus-qty-btn" data-id="${item.id}">&minus;</button>
            <span>${item.quantity}</span>
            <button type="button" class="plus-qty-btn" data-id="${item.id}">&plus;</button>
          </div>
          <button type="button" class="cart-item__remove" data-id="${item.id}">Remove</button>
        </div>
      `;
      itemsContainer.appendChild(itemEl);
    });
  }

  // Update counts
  if (countEl) countEl.textContent = String(totalQty);
  if (leafCountEl) leafCountEl.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = `\u20B9${subtotal}`;

  // Re-bind change listeners
  itemsContainer.querySelectorAll('.minus-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, -1));
  });
  itemsContainer.querySelectorAll('.plus-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, 1));
  });
  itemsContainer.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => removeItem(btn.dataset.id));
  });
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeItem(id);
  } else {
    updateCartUI();
  }
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

/* --- SUCCESS STATE MODALS --- */
function showCheckoutSuccessModal() {
  const modal = document.getElementById('checkoutSuccessModal');
  const details = document.getElementById('orderSummaryDetails');
  const closeBtn = document.getElementById('closeCheckoutModal');
  const overlay = document.getElementById('checkoutSuccessOverlay');

  if (!modal || !details || !closeBtn) return;

  let totalQty = 0;
  let subtotal = 0;
  let summaryHtml = '';

  cart.forEach(item => {
    totalQty += item.quantity;
    subtotal += item.price * item.quantity;
    summaryHtml += `
      <div class="modal-summary-item">
        <span>${item.name} &times; ${item.quantity}</span>
        <span>&#8377;${item.price * item.quantity}</span>
      </div>
    `;
  });

  summaryHtml += `
    <div class="modal-summary-item" style="border-top: 1px dashed var(--line); margin-top: 10px; padding-top: 10px; font-weight: 800;">
      <span>Total Paid</span>
      <span style="color: var(--gold);">&#8377;${subtotal}</span>
    </div>
  `;

  details.innerHTML = summaryHtml;
  modal.classList.add('is-active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeModal = () => {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Empty the cart
    cart = [];
    updateCartUI();
  };

  closeBtn.addEventListener('click', closeModal, { once: true });
  if (overlay) overlay.addEventListener('click', closeModal, { once: true });
}

/* --- REVIEWS SLIDER --- */
function initReviewsSlider() {
  const slides = document.querySelectorAll('.review-slide');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');

  if (!slides.length || !prevBtn || !nextBtn) return;

  let current = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
    });
  };

  prevBtn.addEventListener('click', () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });

  nextBtn.addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });

  // Auto play
  let interval = setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 6000);

  const resetInterval = () => {
    clearInterval(interval);
    interval = setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 6000);
  };

  prevBtn.addEventListener('click', resetInterval);
  nextBtn.addEventListener('click', resetInterval);
}

function initMenuNavigation() {
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // If clicking the button or anything inside the button, don't navigate
      if (e.target.closest('button')) return;
      
      const dishId = item.dataset.dishId || item.dataset.image;
      if (dishId) {
        window.location.href = `dish-detail.html?dish=${dishId}`;
      }
    });
  });
}

function initMenuShowMore() {
  const showMoreBtn = document.getElementById('showMoreRecipesBtn');
  const menuList = document.getElementById('menuList');
  if (!showMoreBtn || !menuList) return;

  showMoreBtn.addEventListener('click', () => {
    const isExtendedShown = menuList.classList.toggle('show-extended');
    if (isExtendedShown) {
      showMoreBtn.textContent = 'Show Less Recipes';
    } else {
      showMoreBtn.textContent = 'Show More Recipes';
      const menuSection = document.getElementById('menu');
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

/* --- HERO CINEMATIC INTRO --- */
function initHeroIntro() {
  const overlay = document.getElementById('heroIntroOverlay');
  if (!overlay) return;

  // Skip on reduced motion only — always plays on every refresh
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    overlay.style.display = 'none';
    return;
  }

  // Prevent scrolling during intro
  document.body.style.overflow = 'hidden';

  // After animations play (~2.4s), trigger fade-out
  setTimeout(() => {
    overlay.classList.add('fade-out');
  }, 2400);

  // Remove overlay from DOM after fade completes
  overlay.addEventListener('animationend', (e) => {
    if (e.animationName === 'introFadeOut') {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}

function initPageTransitions() {
  // Smoothly fade in the body
  document.body.classList.add('page-loaded');

  const links = document.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Skip hash links on the same page
    if (href.startsWith('#')) return;

    // Skip mailto, tel, external, or wa.me links
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:') || href.startsWith('http') || link.target === '_blank') {
      return;
    }

    // Intercept internal page navigations
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.classList.remove('page-loaded');
      document.body.classList.add('page-exit');
      setTimeout(() => {
        window.location.href = href;
      }, 400);
    });
  });
}

function initGalleryLightbox() {
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const closeBtn = document.getElementById('closeLightbox');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  if (!lightbox || !lightboxImg || !cards.length) return;

  let currentIndex = 0;

  const showSlide = (index) => {
    currentIndex = (index + cards.length) % cards.length;
    const card = cards[currentIndex];
    const src = card.dataset.img;
    const caption = card.dataset.caption || '';
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
  };

  const openLightbox = (index) => {
    showSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showSlide(currentIndex + 1); });
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
  });
}

function initMobileNav() {
  const toggle = document.getElementById('mobileNavToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  const closeBtn = document.getElementById('mobileNavClose');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('is-open'));
  });
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function initCircularCategories() {
  const catPills = document.querySelectorAll('.cat-pill');
  const menuFilters = document.querySelectorAll('.menu-filter');
  const menuSection = document.getElementById('menu');
  if (!catPills.length) return;

  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.catFilter;
      catPills.forEach(p => p.classList.toggle('is-active', p === pill));

      const matchingFilter = Array.from(menuFilters).find(f => f.dataset.filter === cat);
      if (matchingFilter) {
        matchingFilter.click();
      }
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  menuFilters.forEach(filterBtn => {
    filterBtn.addEventListener('click', () => {
      const cat = filterBtn.dataset.filter;
      catPills.forEach(p => p.classList.toggle('is-active', p.dataset.catFilter === cat));
    });
  });
}

