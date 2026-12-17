/* ==========================================================================
   ANAS DESIGNING WEAR — Global UI & Navigation (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  ADWStore.init();
  updateBadges();
  bindMobileMenu();
  bindSearchModal();
  initScrollReveal();
  hydrateGlobalSettings();
  hydrateHomepage();
});

function updateBadges() {
  const cart = ADWStore.get(ADW_KEYS.CART, []);
  const wish = ADWStore.get(ADW_KEYS.WISHLIST, []);
  const cartCount = cart.reduce((sum, i) => sum + (Number(i.qty) || 1), 0);
  document.querySelectorAll('.js-cart-count').forEach(el => {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? 'inline-flex' : 'none';
  });
  document.querySelectorAll('.js-wish-count').forEach(el => {
    el.textContent = wish.length;
    el.style.display = wish.length > 0 ? 'inline-flex' : 'none';
  });
}

function showToast(msg) {
  let toast = document.getElementById('adw-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'adw-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._adwToastTimer);
  window._adwToastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function toggleWishlist(productId, btn) {
  let wish = ADWStore.get(ADW_KEYS.WISHLIST, []);
  if (wish.includes(productId)) {
    wish = wish.filter(id => id !== productId);
    if (btn) { btn.classList.remove('active'); btn.textContent = '♡'; }
    showToast('Removed from wishlist');
  } else {
    wish.push(productId);
    if (btn) { btn.classList.add('active'); btn.textContent = '♥'; }
    showToast('Added to wishlist');
  }
  ADWStore.set(ADW_KEYS.WISHLIST, wish);
  updateBadges();
}

function bindMobileMenu() {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  if (!openBtn || !drawer || !overlay) return;
  const open = () => { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; };
  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
}

function bindSearchModal() {
  const triggers = document.querySelectorAll('.js-search-open');
  const overlay = document.getElementById('search-overlay');
  const closeBtn = document.getElementById('search-close');
  const form = document.getElementById('global-search-form');
  if (!overlay) return;
  triggers.forEach(t => t.addEventListener('click', () => {
    overlay.classList.add('open');
    const inp = overlay.querySelector('input');
    if (inp) setTimeout(() => inp.focus(), 80);
  }));
  if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const q = (form.querySelector('input').value || '').trim();
      if (q) window.location.href = 'shop.html?q=' + encodeURIComponent(q);
    });
  }
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

function hydrateGlobalSettings() {
  const s = ADWStore.get(ADW_KEYS.SETTINGS, DEFAULT_SETTINGS);
  document.querySelectorAll('.js-announcement').forEach(el => { if (s.announcement) el.textContent = s.announcement; });
  document.querySelectorAll('.js-store-address').forEach(el => { if (s.address) el.textContent = s.address; });
}

function hydrateHomepage() {
  const banners = ADWStore.get(ADW_KEYS.BANNERS, DEFAULT_BANNERS);
  const heroTitle = document.getElementById('hero-title');
  const heroText = document.getElementById('hero-text');
  const heroImg = document.getElementById('hero-bg-img');
  if (heroTitle && banners.heroTitle) heroTitle.textContent = banners.heroTitle;
  if (heroText && banners.heroText) heroText.textContent = banners.heroText;
  if (heroImg && banners.heroImage) heroImg.src = banners.heroImage;

  const newGrid = document.getElementById('home-new-arrivals');
  if (newGrid) {
    const items = getAllProducts().filter(p => p.isNew).slice(0, 4);
    newGrid.innerHTML = items.map(renderProductCard).join('');
  }
  const bestGrid = document.getElementById('home-best-sellers');
  if (bestGrid) {
    const items = getAllProducts().filter(p => p.isBestSeller).slice(0, 4);
    bestGrid.innerHTML = items.map(renderProductCard).join('');
  }
  initScrollReveal();
}
