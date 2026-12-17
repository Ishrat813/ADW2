/* ==========================================================================
   ANAS DESIGNING WEAR — Shop & Category Filtering (shop.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-product-grid');
  if (!grid) return;

  const pageCategory = grid.dataset.category || '';
  const pageFilter = grid.dataset.filter || '';
  const params = new URLSearchParams(window.location.search);
  let activeCat = pageCategory || params.get('category') || 'all';
  let searchQuery = (params.get('q') || '').toLowerCase();
  let sortMode = 'newest';

  const searchInput = document.getElementById('shop-search-input');
  const sortSelect = document.getElementById('shop-sort-select');
  const pillsWrap = document.getElementById('shop-category-pills');

  if (searchInput && searchQuery) searchInput.value = searchQuery;

  if (pillsWrap) {
    const cats = ADWStore.get(ADW_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    pillsWrap.innerHTML = `<button class="filter-pill ${activeCat === 'all' ? 'active' : ''}" data-cat="all">All</button>` +
      cats.map(c => `<button class="filter-pill ${activeCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');
    pillsWrap.addEventListener('click', e => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      pillsWrap.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      render();
    });
  }

  function render() {
    let list = getAllProducts();
    if (pageFilter === 'new') list = list.filter(p => p.isNew);
    if (pageFilter === 'best') list = list.filter(p => p.isBestSeller);
    if (activeCat && activeCat !== 'all') list = list.filter(p => p.category === activeCat);
    if (searchQuery) {
      list = list.filter(p =>
        (p.name || '').toLowerCase().includes(searchQuery) ||
        (p.category || '').toLowerCase().includes(searchQuery) ||
        (p.description || '').toLowerCase().includes(searchQuery)
      );
    }
    if (sortMode === 'price-asc') list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    if (sortMode === 'price-desc') list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));

    const countEl = document.getElementById('shop-count');
    if (countEl) countEl.textContent = `${list.length} piece${list.length === 1 ? '' : 's'}`;

    grid.innerHTML = list.length
      ? list.map(renderProductCard).join('')
      : '<p style="grid-column:1/-1;color:var(--text-secondary);padding:32px 0;">No products matched your selection.</p>';
    initScrollReveal();
  }

  render();
});
