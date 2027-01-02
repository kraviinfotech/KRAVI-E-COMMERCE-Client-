import React from 'react';

export default function Footer({ route, user }) {
  return (
    <footer className="cn-footer">
      <div className="cn-footer-grid">
        <div>
          <img src="/logo.png" alt="CartNova" style={{ height: 42, marginBottom: 8 }} />
          <p>Everything You Love, One Place. Quality products from verified sellers across India.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <button type="button" onClick={() => route('home')}>
            Home
          </button>
          <button type="button" onClick={() => route('listing')}>
            All Products
          </button>
          <button type="button" onClick={() => route('category:Fashion')}>
            Fashion
          </button>
          <button type="button" onClick={() => route('category:Electronics')}>
            Electronics
          </button>
        </div>
        <div>
          <h4>Customer</h4>
          <button type="button" onClick={() => route(user ? 'account' : 'login')}>
            My Account &amp; Orders
          </button>
          <button type="button" onClick={() => route('wishlist')}>
            My Wishlist
          </button>
          <button type="button" onClick={() => route('cart')}>
            My Cart
          </button>
          <button type="button" onClick={() => route('support')}>
            Help &amp; Support
          </button>
        </div>
        <div>
          <h4>Sell &amp; Manage</h4>
          <button type="button" onClick={() => route('login')}>
            Vendor / Admin Sign In
          </button>
          <p style={{ marginTop: 8 }}>Support: +91 98765 43210</p>
          <p>Code: CNNEW10 (10% OFF)</p>
        </div>
      </div>
      <div className="cn-footer-bottom">
        © 2026 CartNova Marketplace · All rights reserved.
      </div>
    </footer>
  );
}
