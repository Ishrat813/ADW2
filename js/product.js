/* ==========================================================================
   ANAS DESIGNING WEAR — Product Detail Page (product.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('product-detail-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const all = getAllProducts();
  const product = all.find(p => p.id === id) || all[0];
  if (!product) {
    root.innerHTML = '<p>Product not found.</p>';
    return;
  }

  let selectedSize = (product.sizes && product.sizes[0]) || 'M';
  let selectedColor = (product.colors && product.colors[0]) || 'Standard';
  let qty = 1;
  const price = product.discountPrice || product.price;
  const img = (product.images && product.images[0]) || 'assets/products/sherwani-1.svg';

  root.innerHTML = `
    <div class="product-detail-layout">
      <div class="product-gallery-main">
        <img id="pd-main-img" src="${img}" alt="${product.name}" />
      </div>
      <div class="product-detail-info">
        <span class="eyebrow">${(product.category || '').replace('-', ' ')}</span>
        <h1 style="font-size:clamp(1.8rem,3.5vw,2.6rem);">${product.name}</h1>
        <div class="product-price" style="font-size:1.25rem;">
          <span>${formatINR(price)}</span>
          ${product.discountPrice ? `<span class="price-old">${formatINR(product.price)}</span>` : ''}
        </div>
        <p style="font-size:0.85rem;color:var(--accent-olive);font-weight:500;">${product.stock || 'In Stock'} &bull; SKU: ${product.id}</p>
        <p style="color:var(--text-secondary);font-size:0.95rem;">${product.description || ''}</p>

        <div>
          <span class="option-label">Select Size</span>
          <div class="option-group" id="pd-sizes">
            ${(product.sizes || ['M']).map((s, i) => `<button type="button" class="option-btn ${i===0?'selected':''}" data-val="${s}">${s}</button>`).join('')}
          </div>
        </div>

        <div>
          <span class="option-label">Select Colour</span>
          <div class="option-group" id="pd-colors">
            ${(product.colors || ['Default']).map((c, i) => `<button type="button" class="option-btn ${i===0?'selected':''}" data-val="${c}">${c}</button>`).join('')}
          </div>
        </div>

        <div>
          <span class="option-label">Quantity</span>
          <div class="qty-controls">
            <button type="button" id="pd-qty-minus">−</button>
            <span id="pd-qty-val">1</span>
            <button type="button" id="pd-qty-plus">+</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;">
          <button type="button" class="btn btn-primary" id="pd-add-cart">Add to Bag</button>
          <button type="button" class="btn btn-outline" onclick="toggleWishlist('${product.id}', this)">Save to Wishlist</button>
        </div>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:6px;">
          Need custom fitting? Visit our showroom in Sujangarh or <a href="size-guide.html" style="text-decoration:underline;">view the Size Guide</a>.
        </p>
      </div>
    </div>
    <div class="sticky-cart-bar">
      <button type="button" class="btn btn-primary" style="flex:1;" id="pd-sticky-add">Add to Bag — ${formatINR(price)}</button>
    </div>
  `;

  root.querySelectorAll('#pd-sizes .option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedSize = btn.dataset.val;
      root.querySelectorAll('#pd-sizes .option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  root.querySelectorAll('#pd-colors .option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedColor = btn.dataset.val;
      root.querySelectorAll('#pd-colors .option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  document.getElementById('pd-qty-minus').addEventListener('click', () => {
    if (qty > 1) { qty--; document.getElementById('pd-qty-val').textContent = qty; }
  });
  document.getElementById('pd-qty-plus').addEventListener('click', () => {
    qty++; document.getElementById('pd-qty-val').textContent = qty;
  });

  function addCurrent() {
    const cart = ADWStore.get(ADW_KEYS.CART, []);
    const existing = cart.find(i => i.id === product.id && i.size === selectedSize && i.color === selectedColor);
    if (existing) existing.qty += qty;
    else cart.push({ id: product.id, name: product.name, price, image: img, size: selectedSize, color: selectedColor, qty });
    ADWStore.set(ADW_KEYS.CART, cart);
    updateBadges();
    showToast('Added to shopping bag');
  }
  document.getElementById('pd-add-cart').addEventListener('click', addCurrent);
  document.getElementById('pd-sticky-add').addEventListener('click', addCurrent);

  const rel = document.getElementById('related-products');
  if (rel) {
    const related = all.filter(p => p.id !== product.id).slice(0, 4);
    rel.innerHTML = related.map(renderProductCard).join('');
    initScrollReveal();
  }
});
