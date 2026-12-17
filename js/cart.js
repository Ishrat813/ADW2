/* ==========================================================================
   ANAS DESIGNING WEAR — Shopping Cart (cart.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('cart-root');
  if (!wrap) return;

  function render() {
    const cart = ADWStore.get(ADW_KEYS.CART, []);
    if (!cart.length) {
      wrap.innerHTML = `
        <div style="text-align:center;padding:64px 20px;">
          <h2 style="font-size:1.8rem;margin-bottom:12px;">Your shopping bag is empty</h2>
          <p style="color:var(--text-secondary);margin-bottom:24px;">Explore our latest menswear and wedding collections.</p>
          <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
        </div>`;
      return;
    }

    const subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    wrap.innerHTML = `
      <div class="cart-layout">
        <div>
          ${cart.map((item, idx) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.name}" />
              <div style="display:flex;flex-direction:column;gap:6px;">
                <a href="product.html?id=${encodeURIComponent(item.id)}" class="product-title">${item.name}</a>
                <span style="font-size:0.82rem;color:var(--text-secondary);">Size: ${item.size} &bull; Colour: ${item.color}</span>
                <span style="font-weight:500;">${formatINR(item.price)}</span>
                <div style="display:flex;align-items:center;gap:14px;margin-top:6px;">
                  <div class="qty-controls">
                    <button type="button" onclick="updateCartQty(${idx}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button type="button" onclick="updateCartQty(${idx}, 1)">+</button>
                  </div>
                  <button type="button" style="background:none;border:none;color:var(--accent-terracotta);font-size:0.82rem;cursor:pointer;text-decoration:underline;" onclick="removeCartItem(${idx})">Remove</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="summary-card">
          <h3 style="font-size:1.35rem;margin-bottom:16px;">Order Summary</h3>
          <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>Confirmed via WhatsApp</span></div>
          <div class="summary-row total"><span>Estimated Total</span><span>${formatINR(subtotal)}</span></div>
          <a href="checkout.html" class="btn btn-primary" style="width:100%;margin-top:20px;">Proceed to Checkout</a>
          <a href="shop.html" class="btn btn-outline" style="width:100%;margin-top:10px;">Continue Shopping</a>
        </div>
      </div>`;
  }

  window.updateCartQty = (idx, delta) => {
    const cart = ADWStore.get(ADW_KEYS.CART, []);
    if (!cart[idx]) return;
    cart[idx].qty = Math.max(1, cart[idx].qty + delta);
    ADWStore.set(ADW_KEYS.CART, cart);
    updateBadges();
    render();
  };

  window.removeCartItem = (idx) => {
    const cart = ADWStore.get(ADW_KEYS.CART, []);
    cart.splice(idx, 1);
    ADWStore.set(ADW_KEYS.CART, cart);
    updateBadges();
    render();
    showToast('Item removed from bag');
  };

  render();
});
