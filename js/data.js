const CATEGORIES = [
  { id: 1, name: 'New Arrivals', slug: 'new-arrivals', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80' },
  { id: 2, name: 'Unstitched', slug: 'unstitched', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80' },
  { id: 3, name: 'Ready To Wear', slug: 'ready-to-wear', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80' },
  { id: 4, name: 'Men', slug: 'men', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80' },
  { id: 5, name: 'Fragrances', slug: 'fragrances', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
  { id: 6, name: 'Beauty', slug: 'beauty', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80' },
  { id: 7, name: 'Kids', slug: 'kids', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&q=80' },
  { id: 8, name: 'Sale', slug: 'sale', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80' },
];

const HERO_SLIDES = [
  { title: 'Grand Summer Sale', subtitle: 'Flat 50% OFF on New Arrivals', cta: 'Shop Now', link: 'pages/collection.html?cat=sale', bg: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1920&q=85' },
  { title: 'Eid Luxe Edit', subtitle: 'Exclusive Festive Collection', cta: 'Explore Now', link: 'pages/collection.html?cat=new-arrivals', bg: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=1920&q=85' },
  { title: "Women's Collection", subtitle: 'Elegant Unstitched & Ready To Wear', cta: 'View Collection', link: 'pages/collection.html?cat=ready-to-wear', bg: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=85' },
];

const PRODUCTS = [
  { id: 1, name: 'Misl - 3 Pc Suit', category: 'unstitched', price: 4495, originalPrice: 8990, discount: 50, rating: 4.5, reviews: 128, img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80', img2: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', badge: 'SALE', sizes: ['XS','S','M','L','XL'] },
  { id: 2, name: 'Imperial Petals - 3 Pc', category: 'unstitched', price: 4695, originalPrice: 9390, discount: 50, rating: 4.8, reviews: 89, img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', img2: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', badge: 'SALE', sizes: ['S','M','L'] },
  { id: 3, name: 'Ocean Mist Lawn', category: 'unstitched', price: 5990, originalPrice: 7490, discount: 20, rating: 4.6, reviews: 215, img: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&q=80', img2: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80', badge: 'NEW', sizes: ['XS','S','M','L','XL','XXL'] },
  { id: 4, name: 'Laleen Embroidered', category: 'unstitched', price: 4495, originalPrice: 8990, discount: 50, rating: 4.7, reviews: 165, img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80', img2: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', badge: 'SALE', sizes: ['S','M','L','XL'] },
  { id: 5, name: 'Dandelion Dream', category: 'unstitched', price: 4495, originalPrice: 8990, discount: 50, rating: 4.4, reviews: 98, img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', img2: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&q=80', badge: 'SALE', sizes: ['S','M','L'] },
  { id: 6, name: 'Rose Petal Chiffon', category: 'ready-to-wear', price: 8490, originalPrice: 11990, discount: 30, rating: 4.9, reviews: 302, img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', img2: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80', badge: 'HOT', sizes: ['S','M','L','XL'] },
  { id: 7, name: 'Navy Blended Kurta', category: 'men', price: 2934, originalPrice: 4890, discount: 40, rating: 4.5, reviews: 77, img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', img2: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', badge: 'SALE', sizes: ['S','M','L','XL','XXL'] },
  { id: 8, name: 'Aqua Embroidered', category: 'ready-to-wear', price: 6990, originalPrice: 9990, discount: 30, rating: 4.6, reviews: 143, img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80', img2: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', badge: 'NEW', sizes: ['S','M','L'] },
  { id: 9, name: 'Beige Poly Crepe 2-Piece', category: 'ready-to-wear', price: 3790, originalPrice: 7580, discount: 50, rating: 4.7, reviews: 189, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', img2: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', badge: 'SALE', sizes: ['S','M','L','XL'] },
  { id: 10, name: 'Maroon Khaddar 3-Piece', category: 'ready-to-wear', price: 9440, originalPrice: 18880, discount: 50, rating: 4.8, reviews: 234, img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80', img2: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', badge: 'SALE', sizes: ['S','M','L'] },
  { id: 11, name: 'Swan V-Neck Sweater', category: 'men', price: 5754, originalPrice: 9590, discount: 40, rating: 4.5, reviews: 67, img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80', img2: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80', badge: 'SALE', sizes: ['S','M','L','XL'] },
  { id: 12, name: 'Lavender Jacquard', category: 'ready-to-wear', price: 1743, originalPrice: 2490, discount: 30, rating: 4.6, reviews: 156, img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80', img2: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80', badge: 'SALE', sizes: ['8','10','12','14','16'] },
  { id: 13, name: 'Oud Noir Parfum', category: 'fragrances', price: 3500, originalPrice: 5000, discount: 30, rating: 4.9, reviews: 445, img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80', img2: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80', badge: 'BESTSELLER', sizes: ['50ml','100ml'] },
  { id: 14, name: 'Rose Blush Attar', category: 'fragrances', price: 2200, originalPrice: 3200, discount: 31, rating: 4.7, reviews: 312, img: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&q=80', img2: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&q=80', badge: 'NEW', sizes: ['30ml','50ml','100ml'] },
  { id: 15, name: 'Musk Royale EDP', category: 'fragrances', price: 4800, originalPrice: 6500, discount: 26, rating: 4.8, reviews: 289, img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80', img2: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80', badge: 'HOT', sizes: ['50ml','100ml'] },
  { id: 16, name: 'Saffron Dreams', category: 'fragrances', price: 3900, originalPrice: 5500, discount: 29, rating: 4.6, reviews: 178, img: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80', img2: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80', badge: 'SALE', sizes: ['50ml','100ml','200ml'] },
  { id: 17, name: 'Kids Festive Set', category: 'kids', price: 2990, originalPrice: 4490, discount: 33, rating: 4.7, reviews: 89, img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80', img2: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80', badge: 'NEW', sizes: ['2-3Y','4-5Y','6-7Y','8-9Y'] },
  { id: 18, name: 'Beauty Glow Kit', category: 'beauty', price: 1850, originalPrice: 2800, discount: 34, rating: 4.5, reviews: 203, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', img2: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', badge: 'HOT', sizes: ['One Size'] },
];

const REVIEWS = [
  { id: 1, name: 'Ayesha Khan', location: 'Lahore', rating: 5, comment: 'The quality is absolutely stunning! The fabric feels so luxurious and the embroidery is exquisite. Will definitely order again.', date: 'May 2025', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
  { id: 2, name: 'Sana Mirza', location: 'Karachi', rating: 5, comment: 'Fast delivery and the dress is even more beautiful in person. The stitching is perfect and the colors are vibrant. Highly recommend!', date: 'April 2025', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80' },
  { id: 3, name: 'Fatima Zia', location: 'Islamabad', rating: 4, comment: 'Beautiful collection. The unstitched fabric quality is top-notch. My tailor was impressed too. Will shop again for Eid!', date: 'May 2025', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80' },
  { id: 4, name: 'Maryam Ali', location: 'Faisalabad', rating: 5, comment: 'Excellent service and amazing quality. The fragrance I ordered is divine. Packaging was also very premium.', date: 'March 2025', avatar: 'https://images.unsplash.com/photo-1557555187-23d685287bc3?w=100&q=80' },
];

const INSTAGRAM_POSTS = [
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80',
  'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=400&q=80',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80',
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80',
];

// ─── Cart & Wishlist (localStorage) ───────────────────────────────────────────
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem('satrangi_cart') || '[]'); } catch { return []; } },
  save(items) { localStorage.setItem('satrangi_cart', JSON.stringify(items)); },
  add(product, size) {
    const items = this.get();
    const key = `${product.id}-${size || 'default'}`;
    const existing = items.find(i => i.key === key);
    if (existing) { existing.qty += 1; } 
    else { items.push({ ...product, qty: 1, selectedSize: size, key }); }
    this.save(items);
    this.updateBadge();
  },
  remove(key) { this.save(this.get().filter(i => i.key !== key)); this.updateBadge(); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  total() { return this.get().reduce((s, i) => s + i.price * i.qty, 0); },
  updateBadge() {
    document.querySelectorAll('.cart-count').forEach(el => {
      const c = this.count(); el.textContent = c; el.style.display = c ? 'flex' : 'none';
    });
  }
};

const Wishlist = {
  get() { try { return JSON.parse(localStorage.getItem('satrangi_wishlist') || '[]'); } catch { return []; } },
  save(items) { localStorage.setItem('satrangi_wishlist', JSON.stringify(items)); },
  toggle(product) {
    let items = this.get();
    if (this.has(product.id)) { items = items.filter(i => i.id !== product.id); }
    else { items.push(product); }
    this.save(items);
    this.updateBadge();
    return this.has(product.id);
  },
  has(id) { return this.get().some(i => i.id === id); },
  count() { return this.get().length; },
  updateBadge() {
    document.querySelectorAll('.wish-count').forEach(el => {
      const c = this.count(); el.textContent = c; el.style.display = c ? 'flex' : 'none';
    });
  }
};

// ─── Toast Notification ────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div'); toast.id = 'toast';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:none;align-items:center;gap:10px;padding:14px 20px;border-radius:4px;font-family:Jost,sans-serif;font-size:14px;font-weight:500;box-shadow:0 4px 20px rgba(0,0,0,.15);transition:all .3s;max-width:320px;';
    document.body.appendChild(toast);
  }
  toast.style.background = type === 'success' ? '#1A1A1A' : '#C9A96E';
  toast.style.color = '#fff';
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '♥'}</span> ${msg}`;
  toast.style.display = 'flex';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2800);
}

// ─── Product Card HTML ─────────────────────────────────────────────────────────
function renderProductCard(product, basePath = '') {
  const disc = product.discount || Math.round((1 - product.price / product.originalPrice) * 100);
  const inWish = Wishlist.has(product.id);
  const stars = [1,2,3,4,5].map(i =>
    `<svg width="10" height="10" viewBox="0 0 24 24" fill="${i <= Math.floor(product.rating) ? '#C9A96E' : '#e5e7eb'}" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`
  ).join('');

  return `
    <div class="product-card" data-id="${product.id}">
      <a href="${basePath}pages/product.html?id=${product.id}" class="product-link">
        <div class="product-img-wrap">
          <img src="${product.img}" alt="${product.name}" loading="lazy" class="product-img"
            onmouseover="this.src='${product.img2 || product.img}'"
            onmouseout="this.src='${product.img}'">
          <div class="product-badges">
            ${product.badge ? `<span class="badge badge-${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
            ${disc > 0 ? `<span class="badge badge-disc">-${disc}%</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="action-btn wish-btn ${inWish ? 'wished' : ''}" onclick="event.preventDefault();toggleWish(this,${product.id})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <button class="add-cart-btn" onclick="event.preventDefault();addToCartBtn(this,${product.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Add to Cart
          </button>
        </div>
        <div class="product-info">
          <p class="product-cat">${product.category.replace(/-/g,' ')}</p>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">${stars} <span>(${product.reviews})</span></div>
          <div class="product-price">
            <span class="price-now">PKR ${product.price.toLocaleString()}</span>
            ${product.originalPrice ? `<span class="price-old">PKR ${product.originalPrice.toLocaleString()}</span>` : ''}
          </div>
        </div>
      </a>
    </div>`;
}

function toggleWish(btn, id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const isNow = Wishlist.toggle(product);
  btn.classList.toggle('wished', isNow);
  btn.querySelector('svg').setAttribute('fill', isNow ? 'currentColor' : 'none');
  showToast(isNow ? `${product.name} added to wishlist` : `Removed from wishlist`, 'wish');
}

function addToCartBtn(btn, id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  Cart.add(product, null);
  btn.textContent = 'Added!';
  btn.style.background = '#16a34a';
  setTimeout(() => {
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg> Add to Cart`;
    btn.style.background = '';
  }, 2000);
  showToast(`${product.name} added to cart`);
}

// ─── Stars helper ──────────────────────────────────────────────────────────────
function starsHTML(rating, size = 14) {
  return [1,2,3,4,5].map(i =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${i <= Math.floor(rating) ? '#C9A96E' : '#e5e7eb'}" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`
  ).join('');
}
