/* ==========================================================================
   ANAS DESIGNING WEAR — LocalStorage Data Layer (store.js)
   NOTE: Data is browser-specific and does not synchronize across devices.
   ========================================================================== */

const ADW_KEYS = {
  PRODUCTS: 'adw_products_v1',
  CATEGORIES: 'adw_categories_v1',
  COLLECTIONS: 'adw_collections_v1',
  CART: 'adw_cart_v1',
  WISHLIST: 'adw_wishlist_v1',
  ORDERS: 'adw_orders_v1',
  BANNERS: 'adw_banners_v1',
  SETTINGS: 'adw_settings_v1',
  ADMIN_AUTH: 'adw_admin_auth_v1'
};

const DEFAULT_SETTINGS = {
  brandName: 'ANAS DESIGNING WEAR',
  address: 'Bhai-Bhai Complex, Near Mohan Jain Eye Hospital, Sujangarh, Rajasthan 331507, India',
  phones: ['+91 9001613292', '+91 7733887164', '+91 8824195999'],
  whatsapp: '919001613292',
  instagram: 'https://www.instagram.com/anas_adw/',
  website: 'https://anas-designing-wear.grexa.site/',
  announcement: 'New Festive & Wedding Edit 2026 — Visit Our Sujangarh Showroom'
};

const DEFAULT_BANNERS = {
  heroTitle: 'STYLE THAT DEFINES YOU.',
  heroText: 'Discover contemporary menswear, refined occasion wear and timeless designs crafted for every important moment.',
  heroImage: 'assets/banners/hero.svg',
  heroCta1: 'Explore Collection',
  heroCta2: 'Discover Our Story'
};

const DEFAULT_CATEGORIES = [
  { id: 'sherwani', name: 'Sherwanis', page: 'sherwani.html', image: 'assets/products/sherwani-1.svg' },
  { id: 'wedding-wear', name: 'Wedding Wear', page: 'wedding-wear.html', image: 'assets/products/wedding-1.svg' },
  { id: 'indo-western', name: 'Indo-Western', page: 'indo-western.html', image: 'assets/products/indowestern-1.svg' },
  { id: 'designer-suits', name: 'Designer Suits', page: 'designer-suits.html', image: 'assets/products/suit-1.svg' },
  { id: 'kurta-sets', name: 'Kurta Sets', page: 'kurta-sets.html', image: 'assets/products/kurta-1.svg' },
  { id: 'blazers', name: 'Blazers', page: 'blazers.html', image: 'assets/products/blazer-1.svg' },
  { id: 'formal-wear', name: 'Formal Wear', page: 'formal-wear.html', image: 'assets/products/formal-1.svg' },
  { id: 'casual-wear', name: 'Casual Wear', page: 'casual-wear.html', image: 'assets/products/casual-1.svg' },
  { id: 'shirts', name: 'Shirts', page: 'shirts.html', image: 'assets/products/shirt-1.svg' },
  { id: 'trousers', name: 'Trousers', page: 'trousers.html', image: 'assets/products/trouser-1.svg' }
];

const DEFAULT_COLLECTIONS = [
  { id: 'royal-wedding', name: 'The Royal Wedding Edit', description: 'Statement sherwanis and ceremonial silhouettes.', image: 'assets/banners/collection-1.svg' },
  { id: 'modern-fusion', name: 'Contemporary Indo-Western', description: 'Architectural cuts tailored for receptions and sangeets.', image: 'assets/banners/collection-2.svg' },
  { id: 'editorial-tailoring', name: 'Editorial Tailoring', description: 'Refined designer suits, blazers, and everyday essentials.', image: 'assets/banners/collection-3.svg' }
];

const ADWStore = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('LocalStorage read error:', e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('LocalStorage write error (quota may be exceeded):', e);
      if (typeof showToast === 'function') {
        showToast('Browser storage limit reached. Try smaller images or remove unused items.');
      }
      return false;
    }
  },
  init() {
    if (!localStorage.getItem(ADW_KEYS.SETTINGS)) this.set(ADW_KEYS.SETTINGS, DEFAULT_SETTINGS);
    if (!localStorage.getItem(ADW_KEYS.BANNERS)) this.set(ADW_KEYS.BANNERS, DEFAULT_BANNERS);
    if (!localStorage.getItem(ADW_KEYS.CATEGORIES)) this.set(ADW_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    if (!localStorage.getItem(ADW_KEYS.COLLECTIONS)) this.set(ADW_KEYS.COLLECTIONS, DEFAULT_COLLECTIONS);
    if (!localStorage.getItem(ADW_KEYS.PRODUCTS) && typeof DEFAULT_PRODUCTS !== 'undefined') {
      this.set(ADW_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    }
    if (!localStorage.getItem(ADW_KEYS.CART)) this.set(ADW_KEYS.CART, []);
    if (!localStorage.getItem(ADW_KEYS.WISHLIST)) this.set(ADW_KEYS.WISHLIST, []);
    if (!localStorage.getItem(ADW_KEYS.ORDERS)) this.set(ADW_KEYS.ORDERS, []);
  }
};
