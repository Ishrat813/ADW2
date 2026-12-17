/* ==========================================================================
   ANAS DESIGNING WEAR — Seed Product Catalog (products.js)
   Replace placeholder images in assets/products/ with your showroom photos.
   ========================================================================== */

const DEFAULT_PRODUCTS = [
  {
    id: 'ADW-SH-001',
    name: 'Ivory Raw Silk Sherwani',
    category: 'sherwani',
    collection: 'royal-wedding',
    price: 24500,
    discountPrice: 21900,
    sizes: ['38', '40', '42', '44'],
    colors: ['Ivory', 'Champagne'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: true,
    published: true,
    images: ['assets/products/sherwani-1.svg'],
    description: 'Hand-finished raw silk sherwani with tonal embroidery and a structured mandarin collar. Ideal for groom ceremonies.'
  },
  {
    id: 'ADW-WD-002',
    name: 'Sandstone Heritage Wedding Set',
    category: 'wedding-wear',
    collection: 'royal-wedding',
    price: 28000,
    discountPrice: null,
    sizes: ['38', '40', '42', '44'],
    colors: ['Sand', 'Warm Taupe'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: false,
    published: true,
    images: ['assets/products/wedding-1.svg'],
    description: 'Complete ceremonial ensemble crafted in breathable blended silk with coordinated churidar and stole.'
  },
  {
    id: 'ADW-IW-003',
    name: 'Asymmetric Olive Indo-Western',
    category: 'indo-western',
    collection: 'modern-fusion',
    price: 16500,
    discountPrice: 14900,
    sizes: ['36', '38', '40', '42'],
    colors: ['Olive', 'Charcoal'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: true,
    published: true,
    images: ['assets/products/indowestern-1.svg'],
    description: 'Modern draped Indo-Western jacket paired with tailored tapered trousers for reception evenings.'
  },
  {
    id: 'ADW-DS-004',
    name: 'Olive Double-Breasted Designer Suit',
    category: 'designer-suits',
    collection: 'editorial-tailoring',
    price: 18900,
    discountPrice: null,
    sizes: ['38', '40', '42', '44'],
    colors: ['Olive', 'Espresso'],
    stock: 'In Stock',
    isNew: false,
    isBestSeller: true,
    published: true,
    images: ['assets/products/suit-1.svg'],
    description: 'Sharp Italian-inspired silhouette tailored from fine wool-blend suiting with peak lapels.'
  },
  {
    id: 'ADW-KS-005',
    name: 'Oatmeal Textured Kurta Set',
    category: 'kurta-sets',
    collection: 'royal-wedding',
    price: 6800,
    discountPrice: 5900,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Oatmeal', 'Terracotta'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: true,
    published: true,
    images: ['assets/products/kurta-1.svg'],
    description: 'Minimalist textured cotton-silk kurta paired with relaxed straight-fit trousers for festive gatherings.'
  },
  {
    id: 'ADW-BL-006',
    name: 'Stone Tailored Linen Blazer',
    category: 'blazers',
    collection: 'editorial-tailoring',
    price: 9500,
    discountPrice: null,
    sizes: ['38', '40', '42', '44'],
    colors: ['Stone', 'Sand'],
    stock: 'In Stock',
    isNew: false,
    isBestSeller: false,
    published: true,
    images: ['assets/products/blazer-1.svg'],
    description: 'Lightweight structured blazer designed to pair effortlessly with crisp shirts or fine knits.'
  },
  {
    id: 'ADW-FW-007',
    name: 'Signature Two-Piece Formal Suit',
    category: 'formal-wear',
    collection: 'editorial-tailoring',
    price: 12900,
    discountPrice: 11200,
    sizes: ['38', '40', '42', '44'],
    colors: ['Slate', 'Charcoal'],
    stock: 'In Stock',
    isNew: false,
    isBestSeller: false,
    published: true,
    images: ['assets/products/formal-1.svg'],
    description: 'Clean, modern formal tailoring built for boardrooms, conferences, and evening occasions.'
  },
  {
    id: 'ADW-CW-008',
    name: 'Relaxed Neutral Overshirt',
    category: 'casual-wear',
    collection: 'editorial-tailoring',
    price: 3800,
    discountPrice: null,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Olive'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: false,
    published: true,
    images: ['assets/products/casual-1.svg'],
    description: 'Contemporary cotton twill overshirt offering effortless layering and everyday comfort.'
  },
  {
    id: 'ADW-SR-009',
    name: 'Crisp Ecru Poplin Shirt',
    category: 'shirts',
    collection: 'editorial-tailoring',
    price: 2900,
    discountPrice: 2490,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ecru', 'White'],
    stock: 'In Stock',
    isNew: false,
    isBestSeller: true,
    published: true,
    images: ['assets/products/shirt-1.svg'],
    description: 'Long-staple cotton poplin shirt tailored with a refined spread collar and clean cuffs.'
  },
  {
    id: 'ADW-TR-010',
    name: 'Pleated Sand Gurkha Trousers',
    category: 'trousers',
    collection: 'editorial-tailoring',
    price: 4200,
    discountPrice: null,
    sizes: ['30', '32', '34', '36'],
    colors: ['Sand', 'Olive'],
    stock: 'In Stock',
    isNew: true,
    isBestSeller: false,
    published: true,
    images: ['assets/products/trouser-1.svg'],
    description: 'High-waist pleated trousers with side-tab adjusters crafted for a polished drape.'
  }
];

function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

function getAllProducts(includeUnpublished = false) {
  const list = ADWStore.get(ADW_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  return includeUnpublished ? list : list.filter(p => p.published !== false);
}

function renderProductCard(p) {
  const wishlist = ADWStore.get(ADW_KEYS.WISHLIST, []);
  const isWished = wishlist.includes(p.id);
  const price = p.discountPrice || p.price;
  const img = (p.images && p.images[0]) ? p.images[0] : 'assets/products/sherwani-1.svg';
  const badge = p.isNew ? '<span class="product-badge olive">New</span>' : (p.isBestSeller ? '<span class="product-badge">Best Seller</span>' : '');
  return `
    <article class="product-card reveal">
      <div class="product-img-wrap">
        <a href="product.html?id=${encodeURIComponent(p.id)}">
          <img src="${img}" alt="${p.name}" loading="lazy" />
        </a>
        ${badge}
        <button class="wishlist-toggle ${isWished ? 'active' : ''}" data-wish-id="${p.id}" aria-label="Toggle wishlist" onclick="toggleWishlist('${p.id}', this)">
          ${isWished ? '♥' : '♡'}
        </button>
      </div>
      <div class="product-info">
        <span class="product-cat">${(p.category || '').replace('-', ' ')}</span>
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title">${p.name}</a>
        <div class="product-price">
          <span>${formatINR(price)}</span>
          ${p.discountPrice ? `<span class="price-old">${formatINR(p.price)}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}
