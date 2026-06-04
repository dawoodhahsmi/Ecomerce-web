// ─── Navbar & Footer Injection ────────────────────────────────────────────────

function getBasePath() {
  // If we're inside /pages/, prepend ../
  return window.location.pathname.includes('/pages/') ? '../' : '';
}

function injectNavbar() {
  const base = getBasePath();
  const html = `
  <div class="announce-bar">
    <div class="marquee-track">
      <span>FREE DELIVERY on orders above PKR 3,000 &nbsp;|&nbsp; <b>FLAT 50% OFF</b> on New Arrivals &nbsp;|&nbsp; Use Code: <b>SATRANGI10</b> for 10% off &nbsp;|&nbsp; FREE DELIVERY on orders above PKR 3,000 &nbsp;|&nbsp; <b>FLAT 50% OFF</b> on New Arrivals &nbsp;|&nbsp; Use Code: <b>SATRANGI10</b> for 10% off</span>
    </div>
  </div>

  <nav class="navbar" id="mainNavbar">
    <div class="nav-inner">
      <a href="${base}index.html" class="nav-logo">SATRANGI <small>Luxury Fashion</small></a>

      <div class="nav-links">
        <a href="${base}pages/collection.html?cat=sale" class="sale-link">SALE</a>
        <a href="${base}pages/collection.html?cat=new-arrivals">NEW ARRIVALS</a>
        <div class="has-mega">
          <a href="${base}pages/collection.html?cat=unstitched">UNSTITCHED</a>
          <div class="mega-menu">
            <div class="mega-col">
              <h5>By Fabric</h5>
              <a href="${base}pages/collection.html?cat=unstitched">Lawn</a>
              <a href="${base}pages/collection.html?cat=unstitched">Chiffon</a>
              <a href="${base}pages/collection.html?cat=unstitched">Cotton</a>
              <a href="${base}pages/collection.html?cat=unstitched">Linen</a>
            </div>
            <div class="mega-col">
              <h5>By Pieces</h5>
              <a href="${base}pages/collection.html?cat=unstitched">1 Piece</a>
              <a href="${base}pages/collection.html?cat=unstitched">2 Piece</a>
              <a href="${base}pages/collection.html?cat=unstitched">3 Piece</a>
            </div>
            <div class="mega-featured">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80" alt="Unstitched">
              <p>Summer Lawn</p><small>Fresh Prints</small>
            </div>
          </div>
        </div>
        <div class="has-mega">
          <a href="${base}pages/collection.html?cat=ready-to-wear">READY TO WEAR</a>
          <div class="mega-menu">
            <div class="mega-col">
              <h5>Women RTW</h5>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Kurtas</a>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Dresses</a>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Co-ords</a>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Tops & Bottoms</a>
            </div>
            <div class="mega-col">
              <h5>Shop By</h5>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Formal</a>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Semi-Formal</a>
              <a href="${base}pages/collection.html?cat=ready-to-wear">Casual</a>
            </div>
            <div class="mega-featured">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80" alt="RTW">
              <p>Ready to Wear</p><small>Curated Styles</small>
            </div>
          </div>
        </div>
        <a href="${base}pages/collection.html?cat=men">MEN</a>
        <a href="${base}pages/collection.html?cat=fragrances">FRAGRANCES</a>
        <a href="${base}pages/collection.html?cat=beauty">BEAUTY</a>
        <a href="${base}pages/collection.html?cat=kids">KIDS</a>
        <a href="${base}pages/collection.html?cat=sale" class="gold-link">EID EDIT</a>
      </div>

      <div class="nav-actions">
        <button class="nav-icon-btn" id="searchToggle" title="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </button>
        <a href="${base}pages/account.html" class="nav-icon-btn" title="Account">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a href="${base}pages/wishlist.html" class="nav-icon-btn" title="Wishlist" style="position:relative">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span class="nav-badge wish-count">0</span>
        </a>
        <a href="${base}pages/cart.html" class="nav-icon-btn" title="Cart" style="position:relative">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          <span class="nav-badge cart-count">0</span>
        </a>
        <button class="hamburger" id="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="search-bar" id="searchBar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input type="text" id="searchInput" placeholder="Search for products, categories..." autocomplete="off">
      <button onclick="closeSearch()" style="color:#999">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  </nav>

  <!-- Mobile Menu Overlay -->
  <div class="mobile-overlay" id="mobileOverlay" onclick="closeMobileMenu()"></div>

  <!-- Mobile Menu -->
  <div class="mobile-menu" id="mobileMenu">
    <div class="mobile-menu-header">
      <span class="logo">SATRANGI</span>
      <button onclick="closeMobileMenu()" style="color:#999">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="mobile-nav-links">
      <a href="${base}pages/collection.html?cat=sale" class="sale-link">🔥 SALE — Up to 50% OFF</a>
      <a href="${base}pages/collection.html?cat=new-arrivals">New Arrivals</a>
      <a href="${base}pages/collection.html?cat=unstitched">Unstitched</a>
      <a href="${base}pages/collection.html?cat=ready-to-wear">Ready To Wear</a>
      <a href="${base}pages/collection.html?cat=men">Men</a>
      <a href="${base}pages/collection.html?cat=fragrances">Fragrances</a>
      <a href="${base}pages/collection.html?cat=beauty">Beauty</a>
      <a href="${base}pages/collection.html?cat=kids">Kids</a>
      <a href="${base}pages/collection.html?cat=sale" class="gold-link">✦ Eid Edit</a>
      <a href="${base}pages/wishlist.html">♥ Wishlist</a>
      <a href="${base}pages/cart.html">🛍 Cart</a>
      <a href="${base}pages/account.html">👤 My Account</a>
    </div>
  </div>`;

  const container = document.getElementById('nav-root');
  if (container) container.innerHTML = html;
  initNavbar();
}

function injectFooter() {
  const base = getBasePath();
  const html = `
  <footer>
    <div class="footer-features">
      <div class="container">
        <div class="footer-features-grid">
          ${[
            ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>', 'Free Delivery', 'On orders above PKR 3,000'],
            ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.5"/></svg>', 'Easy Returns', '7-day return policy'],
            ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>', 'Secure Payment', '100% secure transactions'],
            ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>', 'Multiple Payment', 'Cash, Cards, EasyPaisa'],
          ].map(([icon,label,sub]) => `
            <div class="footer-feature">
              <div class="footer-feature-icon">${icon}</div>
              <div><p class="footer-feature-label">${label}</p><p class="footer-feature-sub">${sub}</p></div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${base}index.html" class="footer-logo">SATRANGI</a>
            <span class="footer-logo-sub">Luxury Fashion</span>
            <p class="footer-brand-desc">Pakistan's premium fashion destination offering exquisite unstitched, ready-to-wear clothing, fragrances, and beauty products.</p>
            <div class="footer-socials">
              ${['📸','📘','🐦','▶'].map(icon => `<a href="#" class="social-btn">${icon}</a>`).join('')}
            </div>
            <div class="footer-contact">
              <div><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg> Main Boulevard, Gulberg III, Lahore, Pakistan</div>
              <div><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.5 12 19.79 19.79 0 01.44 3.36 2 2 0 012.42 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.37a16 16 0 006.72 6.72l1.74-1.74a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg> +92 311 7267264</div>
              <div><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> support@satrangi.com</div>
            </div>
          </div>

          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="${base}pages/collection.html?cat=new-arrivals">New Arrivals</a></li>
              <li><a href="${base}pages/collection.html?cat=sale">Sale</a></li>
              <li><a href="${base}pages/collection.html?cat=unstitched">Unstitched</a></li>
              <li><a href="${base}pages/collection.html?cat=ready-to-wear">Ready To Wear</a></li>
              <li><a href="${base}pages/collection.html?cat=men">Men</a></li>
              <li><a href="${base}pages/collection.html?cat=kids">Kids</a></li>
              <li><a href="${base}pages/collection.html?cat=fragrances">Fragrances</a></li>
              <li><a href="${base}pages/collection.html?cat=beauty">Beauty</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Customer Care</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Returns & Exchanges</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Shipping Policy</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>About Us</h4>
            <ul>
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Store Locator</a></li>
              <li><a href="#">Press & Media</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="footer-bottom">
        <p>© 2025 Satrangi Fashion. All rights reserved.</p>
        <div class="footer-cards">
          <span class="footer-card">VISA</span>
          <span class="footer-card">MC</span>
          <span class="footer-card">EP</span>
          <span class="footer-card">JCB</span>
        </div>
      </div>
    </div>
  </footer>`;

  const container = document.getElementById('footer-root');
  if (container) container.innerHTML = html;
}

function initNavbar() {
  // Scroll effect
  window.addEventListener('scroll', () => {
    const nb = document.getElementById('mainNavbar');
    if (nb) nb.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.add('open');
    document.getElementById('mobileOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  // Search toggle
  document.getElementById('searchToggle')?.addEventListener('click', () => {
    const sb = document.getElementById('searchBar');
    sb?.classList.toggle('open');
    if (sb?.classList.contains('open')) document.getElementById('searchInput')?.focus();
  });

  document.getElementById('searchInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) {
        const base = getBasePath();
        window.location.href = `${base}pages/collection.html?search=${encodeURIComponent(q)}`;
      }
    }
    if (e.key === 'Escape') closeSearch();
  });

  // Update badges
  Cart.updateBadge();
  Wishlist.updateBadge();

  // Highlight active nav link
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') && path.includes(a.getAttribute('href').split('?')[0].replace('../',''))) {
      a.classList.add('active');
    }
  });
}

function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
  document.getElementById('mobileOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function closeSearch() {
  document.getElementById('searchBar')?.classList.remove('open');
}
