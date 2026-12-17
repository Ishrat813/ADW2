/* ==========================================================================
   ANAS DESIGNING WEAR — Frontend Admin Dashboard (admin.js)
   SECURITY NOTICE: Frontend-only auth is NOT secure for production.
   All data is stored locally in this browser's LocalStorage.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.adminPage || '';
  if (page === 'login') {
    const form = document.getElementById('admin-login-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('admin-user').value.trim();
        const pass = document.getElementById('admin-pass').value.trim();
        if (user === 'admin' && pass === 'anas2026') {
          ADWStore.set(ADW_KEYS.ADMIN_AUTH, { loggedIn: true, at: Date.now() });
          window.location.href = 'admin-dashboard.html';
        } else {
          showToast('Demo credentials: admin / anas2026');
        }
      });
    }
    return;
  }

  // Dashboard stats
  if (page === 'dashboard') {
    const prods = getAllProducts(true);
    const cats = ADWStore.get(ADW_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    const orders = ADWStore.get(ADW_KEYS.ORDERS, []);
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('stat-products', prods.length);
    setText('stat-categories', cats.length);
    setText('stat-new', prods.filter(p => p.isNew).length);
    setText('stat-orders', orders.length);
  }

  // Products table
  if (page === 'products') {
    const tbody = document.getElementById('admin-products-tbody');
    if (tbody) {
      const render = () => {
        const list = getAllProducts(true);
        tbody.innerHTML = list.map(p => `
          <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${formatINR(p.discountPrice || p.price)}</td>
            <td>${p.published === false ? 'Hidden' : 'Published'}</td>
            <td>
              <button class="btn btn-outline btn-sm" onclick="adminDeleteProduct('${p.id}')">Delete</button>
            </td>
          </tr>`).join('');
      };
      window.adminDeleteProduct = (id) => {
        const next = getAllProducts(true).filter(p => p.id !== id);
        ADWStore.set(ADW_KEYS.PRODUCTS, next);
        render();
        showToast('Product deleted');
      };
      render();
    }
  }

  // Add product form
  if (page === 'add-product') {
    const form = document.getElementById('admin-add-product-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const prod = {
          id: 'ADW-' + Math.floor(100 + Math.random() * 900),
          name: document.getElementById('ap-name').value.trim(),
          category: document.getElementById('ap-cat').value,
          collection: 'royal-wedding',
          price: Number(document.getElementById('ap-price').value) || 0,
          discountPrice: document.getElementById('ap-discount').value ? Number(document.getElementById('ap-discount').value) : null,
          sizes: (document.getElementById('ap-sizes').value || '38,40,42').split(',').map(s => s.trim()),
          colors: (document.getElementById('ap-colors').value || 'Ivory').split(',').map(s => s.trim()),
          stock: document.getElementById('ap-stock').value || 'In Stock',
          isNew: document.getElementById('ap-new').checked,
          isBestSeller: document.getElementById('ap-best').checked,
          published: true,
          images: [document.getElementById('ap-img').value.trim() || 'assets/products/sherwani-1.svg'],
          description: document.getElementById('ap-desc').value.trim()
        };
        const list = getAllProducts(true);
        list.unshift(prod);
        if (ADWStore.set(ADW_KEYS.PRODUCTS, list)) {
          showToast('Product saved to LocalStorage');
          setTimeout(() => { window.location.href = 'admin-products.html'; }, 600);
        }
      });
    }
  }

  // Orders list
  if (page === 'orders') {
    const tbody = document.getElementById('admin-orders-tbody');
    if (tbody) {
      const orders = ADWStore.get(ADW_KEYS.ORDERS, []);
      tbody.innerHTML = orders.length
        ? orders.map(o => `<tr><td>${o.id}</td><td>${o.date}</td><td>${o.customer}</td><td>${o.city}</td><td>${o.itemsCount}</td><td>${formatINR(o.total)}</td></tr>`).join('')
        : '<tr><td colspan="6">No local WhatsApp enquiries recorded yet.</td></tr>';
    }
  }

  // Settings form
  if (page === 'settings') {
    const s = ADWStore.get(ADW_KEYS.SETTINGS, DEFAULT_SETTINGS);
    const waEl = document.getElementById('set-wa');
    const addrEl = document.getElementById('set-addr');
    const annEl = document.getElementById('set-ann');
    if (waEl) waEl.value = s.whatsapp || '';
    if (addrEl) addrEl.value = s.address || '';
    if (annEl) annEl.value = s.announcement || '';
    const form = document.getElementById('admin-settings-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const next = { ...s, whatsapp: waEl.value.trim(), address: addrEl.value.trim(), announcement: annEl.value.trim() };
        ADWStore.set(ADW_KEYS.SETTINGS, next);
        showToast('Settings updated');
      });
    }
  }

  // Banners form
  if (page === 'banners') {
    const b = ADWStore.get(ADW_KEYS.BANNERS, DEFAULT_BANNERS);
    const tEl = document.getElementById('ban-title');
    const txtEl = document.getElementById('ban-text');
    if (tEl) tEl.value = b.heroTitle || '';
    if (txtEl) txtEl.value = b.heroText || '';
    const form = document.getElementById('admin-banners-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        ADWStore.set(ADW_KEYS.BANNERS, { ...b, heroTitle: tEl.value.trim(), heroText: txtEl.value.trim() });
        showToast('Homepage banner updated');
      });
    }
  }
});

function adminLogout() {
  localStorage.removeItem(ADW_KEYS.ADMIN_AUTH);
  window.location.href = 'admin-login.html';
}
