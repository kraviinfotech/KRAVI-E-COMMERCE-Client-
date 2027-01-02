import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Header from './components/Header';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import Management from './pages/Management';
import RoleLogin from './pages/RoleLogin';
import Account from './pages/Account';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Support from './pages/Support';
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
  const [buyNowItems, setBuyNowItems] = useState(null);
  const [pendingView, setPendingView] = useState(null);
  const [prevView, setPrevView] = useState('home');
  const [market, setMarket] = useState(() => readMarketplace());

  useEffect(() => {
    const sync = () => setMarket(readMarketplace());
    window.addEventListener('cartnova-marketplace-updated', sync);
    window.addEventListener('storage', sync);
    let ch;
    try {
      ch = new BroadcastChannel('cartnova-sync');
      ch.onmessage = sync;
    } catch {}
    return () => {
      window.removeEventListener('cartnova-marketplace-updated', sync);
      window.removeEventListener('storage', sync);
      ch?.close();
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
    setPrevView(view);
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

  const catalog = marketProducts;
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

  const handleBuyNow = (p, qty = 1) => {
    setBuyNowItems([{ product: p, qty }]);
    if (!user) {
      setPendingView('checkout');
      route('login');
      return;
    }
    route('checkout');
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
          vendorProducts={items}
          onAdd={(p) => setCart((prev) => [...prev, p])}
          onBuyNow={handleBuyNow}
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
          onBuyNow={handleBuyNow}
          setView={route}
          onOpenProduct={openProduct}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
        />
      )}

      {view === 'wishlist' && (
        <main className="account-page">
          <button
            type="button"
            className="back"
            onClick={() => route(prevView === 'account' ? 'account' : 'home')}
          >
            {prevView === 'account' ? '‹ Back to Account' : '‹ Back to Home'}
          </button>
          <div className="section-header-row" style={{ marginBottom: 18 }}>
            <h1 style={{ margin: 0 }}>My Wishlist ({wishlist.length})</h1>
            {wishlist.length > 0 && (
              <button
                type="button"
                className="view-all-link"
                onClick={() => setWishlist([])}
              >
                Clear Wishlist
              </button>
            )}
          </div>
          {wishlist.length ? (
            <div className="products">
              {wishlist.map((p, idx) => (
                <ProductCard
                  key={p[9] || idx}
                  p={p}
                  wishlisted
                  showRemoveWishlist
                  onToggleWishlist={toggleWishlist}
                  onAdd={() => setCart((prev) => [...prev, p])}
                  onBuyNow={() => handleBuyNow(p, 1)}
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
          wishlisted={wishlist.some(
            (w) => w[0] === activeDetailProduct[0] && w[9] === activeDetailProduct[9]
          )}
          onToggleWishlist={toggleWishlist}
          onAdd={(p) => setCart((prev) => [...prev, p])}
          onBuyNow={handleBuyNow}
          setView={route}
        />
      )}

      {view === 'account' && user && (
        <Account
          setView={route}
          user={user}
          onLogout={handleLogout}
          onUpdateUser={(nextUser) => {
            setUser(nextUser);
            try {
              const curr = JSON.parse(sessionStorage.getItem('cartnova-session') || '{}');
              sessionStorage.setItem(
                'cartnova-session',
                JSON.stringify({ ...curr, user: nextUser })
              );
            } catch {}
          }}
          onBuyAgain={(order) => {
            const match = catalog.find(
              (p) => p[0]?.toLowerCase() === order.name?.toLowerCase()
            );
            if (match) {
              handleBuyNow(match, order.qty || 1);
            } else {
              route('listing');
            }
          }}
          wishlistCount={wishlist.length}
        />
      )}
      {view === 'support' && <Support setView={route} />}
      {view === 'cart' && (
        <Cart
          cart={cart}
          setView={(next) => {
            if (next === 'checkout') setBuyNowItems(null);
            route(next);
          }}
          user={user}
          onRemoveProduct={(prod) =>
            setCart((prev) =>
              prev.filter((item) => (item[9] || `${item[0]}-${item[2]}`) !== (prod[9] || `${prod[0]}-${prod[2]}`))
            )
          }
          onChangeQty={(prod, delta) =>
            setCart((prev) => {
              if (delta > 0) return [...prev, prod];
              const key = prod[9] || `${prod[0]}-${prod[2]}`;
              const idx = prev.findIndex((item) => (item[9] || `${item[0]}-${item[2]}`) === key);
              return idx >= 0 ? prev.filter((_, i) => i !== idx) : prev;
            })
          }
          onClear={() => setCart([])}
        />
      )}
      {view === 'checkout' && (
        <Checkout
          items={buyNowItems || cart}
          isBuyNow={Boolean(buyNowItems)}
          user={user}
          setView={route}
          onOrderPlaced={() => {
            if (buyNowItems) {
              setBuyNowItems(null);
            } else {
              setCart([]);
            }
          }}
        />
      )}
      {(view === 'login' || needsLogin) && (
        <RoleLogin
          setView={route}
          onLogin={(u) => {
            setUser(u);
            if (u.role === 'admin' || u.role === 'vendor') {
              setPendingView(null);
              route(u.role);
            } else if (pendingView) {
              const target = pendingView;
              setPendingView(null);
              route(target);
            } else {
              route('account');
            }
          }}
        />
      )}
      {manage && user && (
        <Management type={view} setView={route} user={user} onLogout={handleLogout} />
      )}
      {!manage && view !== 'login' && !needsLogin && (
        <footer className="cn-footer">
          <div className="cn-footer-grid">
            <div>
              <img src="/logo.png" alt="CartNova" style={{ height: 42, marginBottom: 8 }} />
              <p>Everything You Love, One Place. Quality products from verified sellers across India.</p>
            </div>
            <div>
              <h4>Shop</h4>
              <button type="button" onClick={() => route('home')}>Home</button>
              <button type="button" onClick={() => route('listing')}>All Products</button>
              <button type="button" onClick={() => route('category:Fashion')}>Fashion</button>
              <button type="button" onClick={() => route('category:Electronics')}>Electronics</button>
            </div>
            <div>
              <h4>Customer</h4>
              <button type="button" onClick={() => route(user ? 'account' : 'login')}>My Account &amp; Orders</button>
              <button type="button" onClick={() => route('wishlist')}>My Wishlist</button>
              <button type="button" onClick={() => route('cart')}>My Cart</button>
              <button type="button" onClick={() => route('support')}>Help &amp; Support</button>
            </div>
            <div>
              <h4>Sell &amp; Manage</h4>
              <button type="button" onClick={() => route('login')}>Vendor / Admin Sign In</button>
              <p style={{ marginTop: 8 }}>Support: +91 98765 43210</p>
              <p>Code: CNNEW10 (10% OFF)</p>
            </div>
          </div>
          <div className="cn-footer-bottom">
            © 2026 CartNova Marketplace · All rights reserved.
          </div>
        </footer>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
