/* ==========================================================================
   ANAS DESIGNING WEAR — Wishlist (wishlist.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('wishlist-root');
  if (!root) return;

  function render() {
    const ids = ADWStore.get(ADW_KEYS.WISHLIST, []);
    const all = getAllProducts();
    const items = all.filter(p => ids.includes(p.id));
    if (!items.length) {
      root.innerHTML = `
        <div style="text-align:center;padding:64px 20px;">
          <h2 style="font-size:1.8rem;margin-bottom:12px;">Your wishlist is empty</h2>
          <p style="color:var(--text-secondary);margin-bottom:24px;">Save your favourite pieces to revisit them later.</p>
          <a href="shop.html" class="btn btn-primary">Explore Shop</a>
        </div>`;
      return;
    }
    root.innerHTML = `<div class="product-grid">${items.map(p => `
      <article class="product-card">
        <div class="product-img-wrap">
          <a href="product.html?id=${encodeURIComponent(p.id)}"><img src="${p.images[0]}" alt="${p.name}" /></a>
        </div>
        <div class="product-info">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title">${p.name}</a>
          <div class="product-price">${formatINR(p.discountPrice || p.price)}</div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button class="btn btn-primary btn-sm" style="flex:1;" onclick="moveWishToCart('${p.id}')">Move to Bag</button>
            <button class="btn btn-outline btn-sm" onclick="removeWish('${p.id}')">Remove</button>
          </div>
        </div>
      </article>`).join('')}</div>`;
  }

  window.removeWish = (id) => {
    const wish = ADWStore.get(ADW_KEYS.WISHLIST, []).filter(x => x !== id);
    ADWStore.set(ADW_KEYS.WISHLIST, wish);
    updateBadges();
    render();
  };

  window.moveWishToCart = (id) => {
    const p = getAllProducts().find(x => x.id === id);
    if (!p) return;
    const cart = ADWStore.get(ADW_KEYS.CART, []);
    cart.push({ id: p.id, name: p.name, price: p.discountPrice || p.price, image: p.images[0], size: (p.sizes && p.sizes[0]) || 'M', color: (p.colors && p.colors[0]) || 'Default', qty: 1 });
    ADWStore.set(ADW_KEYS.CART, cart);
    removeWish(id);
    showToast('Moved to shopping bag');
  };

  render();
});
