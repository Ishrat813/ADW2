/* ==========================================================================
   ANAS DESIGNING WEAR — WhatsApp Checkout (checkout.js)
   No fake payment processing. Opens WhatsApp with prefilled order enquiry.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const summaryEl = document.getElementById('checkout-summary');
  const form = document.getElementById('checkout-form');
  if (!summaryEl || !form) return;

  const cart = ADWStore.get(ADW_KEYS.CART, []);
  const subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);

  if (!cart.length) {
    summaryEl.innerHTML = '<p style="color:var(--text-secondary);">Your bag is empty. <a href="shop.html" style="text-decoration:underline;">Shop now</a>.</p>';
  } else {
    summaryEl.innerHTML = cart.map(i => `
      <div class="summary-row">
        <span>${i.name} (${i.size}, ${i.color}) × ${i.qty}</span>
        <span>${formatINR(i.price * i.qty)}</span>
      </div>`).join('') +
      `<div class="summary-row total"><span>Estimated Total</span><span>${formatINR(subtotal)}</span></div>`;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!cart.length) { showToast('Please add items to your bag first.'); return; }
    const name = document.getElementById('co-name').value.trim();
    const phone = document.getElementById('co-phone').value.trim();
    const city = document.getElementById('co-city').value.trim();
    const address = document.getElementById('co-address').value.trim();
    const notes = document.getElementById('co-notes').value.trim();

    const settings = ADWStore.get(ADW_KEYS.SETTINGS, DEFAULT_SETTINGS);
    const waNumber = (settings.whatsapp || '919001613292').replace(/\D/g, '');

    const lines = [
      'Hello ANAS DESIGNING WEAR,',
      'I would like to enquire about the following order:',
      '',
      ...cart.map((i, idx) => `${idx + 1}. ${i.name} (ID: ${i.id}) | Size: ${i.size} | Colour: ${i.color} | Qty: ${i.qty} | ${formatINR(i.price * i.qty)}`),
      '',
      `Estimated Total: ${formatINR(subtotal)}`,
      '',
      `Customer Name: ${name}`,
      `Phone: ${phone}`,
      `City: ${city}`,
      `Address: ${address}`
    ];
    if (notes) lines.push(`Notes: ${notes}`);
    lines.push('', 'Note: Please confirm availability and shipping details.');

    // Save local enquiry record (no sensitive payment data stored)
    const orders = ADWStore.get(ADW_KEYS.ORDERS, []);
    orders.unshift({ id: 'ENQ-' + Date.now(), date: new Date().toLocaleDateString('en-IN'), customer: name, city, total: subtotal, itemsCount: cart.length });
    ADWStore.set(ADW_KEYS.ORDERS, orders);

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener');
    window.location.href = 'order-success.html';
  });
});
