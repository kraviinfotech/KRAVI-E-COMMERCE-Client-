import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { products } from './data';
import Header from './components/Header';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import Management from './pages/Management';
import RoleLogin from './pages/RoleLogin';
import Account from './pages/Account';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import ProductCard from './components/ProductCard';
import { readMarketplace } from './store/marketplaceStore';

const CATEGORY_GROUPS = {
  Fashion: ["Men's Fashion", "Women's Fashion", "Kids' Wear"],
  Beauty: ['Beauty & Personal Care'],
  Grocery: ['Grocery & Essentials'],
  Accessories: ['Watches & Accessories', 'Bags & Luggage'],
};

function matchesCategory(productCat, target) {
  if (!target || target === 'All') return true;
  if (productCat === target) return true;
  const group = CATEGORY_GROUPS[target];
  return Array.isArray(group) && group.includes(productCat);
}

function App() {
  const saved = JSON.parse(sessionStorage.getItem('cartnova-session') || 'null');
  const [view, setView] = useState(
    decodeURIComponent(location.hash.slice(1)) ||
      (saved?.user?.role === 'vendor'
        ? 'vendor'
        : saved?.user?.role === 'admin'
          ? 'admin'
          : 'home')
  );
  const [q, setQ] = useState('');
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cartnova-cart') || '[]');
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cartnova-wishlist') || '[]');
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState(saved?.user || null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [market, setMarket] = useState(() => readMarketplace());

  useEffect(() => {
    const sync = () => setMarket(readMarketplace());
    window.addEventListener('cartnova-marketplace-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cartnova-marketplace-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cartnova-cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('cartnova-wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const route = (v) => {
    setView(v);
    history.pushState({}, '', `#${v}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const h = () => setView(decodeURIComponent(location.hash.slice(1)) || 'home');
    addEventListener('popstate', h);
    return () => removeEventListener('popstate', h);
  }, []);

  const marketProducts = market.products
    .filter((p) => p.status !== 'Hidden')
    .map((p) => [
      p.name,
      p.category,
      p.price,
      p.mrp,
      p.image,
      p.brand,
      4.5,
      p.description,
      [],
      p.id,
      'All ages',
      p.vendorMobile || '9876543211',
    ]);

  const catalog = [...marketProducts, ...products];
  const active = view.startsWith('category:') ? decodeURIComponent(view.slice(9)) : '';
  const searchLower = q.trim().toLowerCase();
  const searchedCatalog = catalog.filter(
    (p) =>
      !searchLower ||
      p[0].toLowerCase().includes(searchLower) ||
      p[1].toLowerCase().includes(searchLower) ||
      (p[5] || '').toLowerCase().includes(searchLower)
  );
  const items = searchedCatalog.filter((p) => matchesCategory(p[1], active));

  const handleLogout = () => {
    sessionStorage.removeItem('cartnova-session');
    setUser(null);
    setSelectedProduct(null);
    route('home');
  };

  const manage = ['admin', 'vendor'].includes(view);
  const needsLogin = (view === 'account' && !user) || (manage && !user);
  const detail = view.startsWith('product:') ? Number(view.split(':')[1]) : -1;
  const activeDetailProduct =
    selectedProduct || (detail >= 0 ? catalog[detail] : null);

  const toggleWishlist = (p) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w[0] === p[0] && w[9] === p[9]);
      return exists ? prev.filter((w) => !(w[0] === p[0] && w[9] === p[9])) : [...prev, p];
    });
  };

  const openProduct = (p) => {
    setSelectedProduct(p);
    const idx = catalog.indexOf(p);
    route(idx >= 0 ? `product:${idx}` : 'product:featured');
  };

  return (
    <>
      {!manage && view !== 'login' && !needsLogin && (
        <Header
          q={q}
          setQ={setQ}
          cart={cart}
          wishlist={wishlist}
          setView={route}
          user={user}
        />
      )}

      {view === 'home' && (
        <Home
          items={items}
          vendorProducts={marketProducts}
          onAdd={(p) => setCart((prev) => [...prev, p])}
          setView={route}
          onOpenProduct={openProduct}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
        />
      )}

      {(view === 'listing' || view.startsWith('category:')) && (
        <ProductList
          items={searchedCatalog}
          activeCategory={active}
          onAdd={(p) => setCart((prev) => [...prev, p])}
          setView={route}
          onOpenProduct={openProduct}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
        />
      )}

      {view === 'wishlist' && (
        <main className="account-page">
          <div className="section-header-row" style={{ marginBottom: 18 }}>
            <h1 style={{ margin: 0 }}>My Wishlist ({wishlist.length})</h1>
            <button type="button" className="view-all-link" onClick={() => route('home')}>
              Back to Home
            </button>
          </div>
          {wishlist.length ? (
            <div className="products">
              {wishlist.map((p, idx) => (
                <ProductCard
                  key={p[9] || idx}
                  p={p}
                  wishlisted
                  onToggleWishlist={toggleWishlist}
                  onAdd={() => setCart((prev) => [...prev, p])}
                  onOpen={() => openProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>Your wishlist is empty</h2>
              <p>Tap the heart icon on any product to save it here.</p>
              <button type="button" className="primary" onClick={() => route('home')}>
                Explore Products
              </button>
            </div>
          )}
        </main>
      )}

      {(detail >= 0 || view === 'product:featured') && activeDetailProduct && (
        <ProductDetail
          p={activeDetailProduct}
          onAdd={(p) => setCart((prev) => [...prev, p])}
          setView={route}
        />
      )}

      {view === 'account' && user && (
        <Account setView={route} user={user} onLogout={handleLogout} wishlistCount={wishlist.length} />
      )}
      {view === 'cart' && <Cart cart={cart} setView={route} user={user} />}
      {view === 'checkout' && (
        <Checkout
          cart={cart}
          user={user}
          setView={route}
          onOrderPlaced={() => setCart([])}
        />
      )}
      {(view === 'login' || needsLogin) && (
        <RoleLogin
          setView={route}
          onLogin={(u) => {
            setUser(u);
            route(u.role === 'admin' || u.role === 'vendor' ? u.role : 'account');
          }}
        />
      )}
      {manage && user && (
        <Management type={view} setView={route} user={user} onLogout={handleLogout} />
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
