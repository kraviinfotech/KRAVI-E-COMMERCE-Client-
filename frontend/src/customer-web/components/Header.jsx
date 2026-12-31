import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  MapPin,
  Menu,
  UserRound,
  Headphones,
  Truck,
  Gift,
  Tag,
  ChevronDown,
  Phone,
  Home as HomeIcon,
  X,
  Check,
} from 'lucide-react';

const groups = {
  Fashion: ["Men's Fashion", "Women's Fashion", "Kids' Wear"],
  Footwear: ['Sports Running Shoes', 'Casual Sneakers', 'Leather Loafers'],
  Electronics: ['Wireless Headphones', 'Smartwatch Pro', 'Portable Speakers'],
  'Beauty & Personal Care': ['Face Care Combo', 'Skin Care', 'Hair Care'],
  'Grocery & Essentials': ['Basmati Rice', 'Organic Green Tea', 'Cold Pressed Oil'],
  'Home & Kitchen': ['Digital Air Fryer 4.5L', 'Kitchen Appliances', 'Home Decor'],
  Accessories: ['Watches & Accessories', 'Bags & Luggage', 'Sunglasses'],
};

const categoryRouteMap = {
  Fashion: 'Fashion',
  'Sports Running Shoes': 'Footwear',
  'Casual Sneakers': 'Footwear',
  'Leather Loafers': 'Footwear',
  'Wireless Headphones': 'Electronics',
  'Smartwatch Pro': 'Electronics',
  'Portable Speakers': 'Electronics',
  'Face Care Combo': 'Beauty & Personal Care',
  'Skin Care': 'Beauty & Personal Care',
  'Hair Care': 'Beauty & Personal Care',
  'Beauty & Personal Care': 'Beauty & Personal Care',
  'Basmati Rice': 'Grocery & Essentials',
  'Organic Green Tea': 'Grocery & Essentials',
  'Cold Pressed Oil': 'Grocery & Essentials',
  'Grocery & Essentials': 'Grocery & Essentials',
  'Digital Air Fryer 4.5L': 'Home & Kitchen',
  'Kitchen Appliances': 'Home & Kitchen',
  'Home Decor': 'Home & Kitchen',
  'Home & Kitchen': 'Home & Kitchen',
  'Watches & Accessories': 'Watches & Accessories',
  'Bags & Luggage': 'Bags & Luggage',
  Sunglasses: 'Watches & Accessories',
  Accessories: 'Accessories',
};

export default function Header({ q, setQ, cart, wishlist = [], setView, user }) {
  const [open, setOpen] = useState('');
  const [active, setActive] = useState('Home');
  const [copied, setCopied] = useState(false);

  const go = (label, target) => {
    setActive(label);
    setOpen('');
    setView(target);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setOpen('');
    setView('listing');
  };

  const choose = (item) => {
    const mapped = categoryRouteMap[item] || item;
    go(item, `category:${mapped}`);
  };

  const copyCode = () => {
    navigator.clipboard?.writeText('CNNEW10').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <div className="top top-info">
        <div className="top-left">
          <span>
            <Truck size={15} /> Free Delivery on Orders Above ₹999
          </span>
          <i>|</i>
          <span className="promo-copy" onClick={copyCode} title="Click to copy coupon code">
            <Gift size={15} /> New User Offer: Get 10% OFF – Code:{' '}
            <strong>{copied ? <><Check size={12} /> COPIED!</> : 'CNNEW10'}</strong>
          </span>
        </div>
        <div className="top-right">
          <button type="button" className="top-link" onClick={() => go('Track Order', user ? 'account' : 'login')}>
            <MapPin size={15} /> Track Order
          </button>
          <i>|</i>
          <button type="button" className="top-link" onClick={() => go('Support', user ? 'account' : 'login')}>
            <Headphones size={15} /> Help &amp; Support
          </button>
          <i>|</i>
          <a className="top-link" href="tel:+919876543210">
            <Phone size={14} /> +91 98765 43210
          </a>
        </div>
      </div>

      <header className="main-header">
        <div className="cn-logo-img" onClick={() => go('Home', 'home')} role="button" tabIndex={0}>
          <img src="/logo.png" alt="CartNova - Everything You Love, One Place" />
        </div>

        <form className="search search-wide" onSubmit={handleSearch}>
          <Search size={18} className="search-icon-left" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for clothing, electronics, beauty, groceries and more..."
            aria-label="Search products"
          />
          {q && (
            <button type="button" className="search-clear" onClick={() => setQ('')} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
          <button type="submit" className="search-submit-btn" aria-label="Search">
            <Search size={19} />
          </button>
        </form>

        <div className="header-actions-group">
          <div
            className="header-action"
            onClick={() => go(user ? 'My Account' : 'Sign In', user ? 'account' : 'login')}
            role="button"
            tabIndex={0}
          >
            <UserRound size={24} />
            <span>
              <small>{user ? `Hello, ${user.name}` : 'Hello, Sign In'}</small>
              <strong>My Account</strong>
            </span>
          </div>

          <div className="divider" />

          <button
            type="button"
            className="header-action header-btn-reset"
            onClick={() => go('Wishlist', 'wishlist')}
          >
            <span className="icon-badge-wrap">
              <Heart size={23} />
              {wishlist.length > 0 && <b className="mini-badge">{wishlist.length}</b>}
            </span>
            <span>
              <strong>Wishlist</strong>
            </span>
          </button>

          <div className="divider" />

          <button
            type="button"
            className="cart cart-light"
            onClick={() => go('Cart', 'cart')}
          >
            <span className="icon-badge-wrap">
              <ShoppingCart size={24} />
              <b>{cart.length}</b>
            </span>
            <span>My Cart</span>
          </button>
        </div>
      </header>

      <nav className="category-nav">
        <div className="all-wrap">
          <button
            type="button"
            className="all-categories"
            onClick={() => setOpen(open === 'all' ? '' : 'all')}
          >
            <Menu size={18} />
            <span>All Categories</span>
            <ChevronDown size={15} />
          </button>
        </div>

        <div className="nav-links-scroll">
          <a
            className={active === 'Home' ? 'active-nav' : ''}
            onClick={() => go('Home', 'home')}
          >
            <HomeIcon size={15} /> Home
          </a>

          {Object.keys(groups).map((x) => (
            <div
              className="nav-dropdown"
              key={x}
              onMouseLeave={() => open === x && setOpen('')}
            >
              <a
                className={active === x ? 'active-nav' : ''}
                onClick={() => setOpen(open === x ? '' : x)}
              >
                {x} <ChevronDown size={13} />
              </a>
              {open === x && (
                <div className="nav-menu">
                  {groups[x].map((c) => (
                    <button type="button" key={c} onClick={() => choose(c)}>
                      {c}
                    </button>
                  ))}
                  <button type="button" className="view-all" onClick={() => choose(x)}>
                    View all {x}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button type="button" className="deals" onClick={() => go('Deals', 'listing')}>
          <Tag size={15} /> Deals
        </button>
      </nav>

      {open === 'all' && (
        <div className="mega-menu all-menu">
          <div className="mega-head">
            <b>Shop by category</b>
            <button type="button" onClick={() => setOpen('')} aria-label="Close categories">
              <X size={17} />
            </button>
          </div>
          {Object.entries(groups).map(([x, items]) => (
            <div className="mega-column" key={x}>
              <h4>{x}</h4>
              {items.map((c) => (
                <a key={c} onClick={() => choose(c)}>
                  {c} <span>›</span>
                </a>
              ))}
              <a className="view-all" onClick={() => choose(x)}>
                View all
              </a>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
