import React, { useEffect, useState } from 'react';
import {
  UserRound,
  Package,
  Heart,
  MapPin,
  RotateCcw,
  Ticket,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { readMarketplace } from '../store/marketplaceStore';

export default function Account({ setView, user, onLogout, wishlistCount = 0 }) {
  const [orders, setOrders] = useState(() => readMarketplace().orders);
  const displayName = user?.name || 'Customer';
  const displayMobile = user?.mobile ? `+91 ${user.mobile}` : '';

  useEffect(() => {
    const sync = () => setOrders(readMarketplace().orders);
    window.addEventListener('cartnova-marketplace-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cartnova-marketplace-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const myOrders = user?.mobile
    ? orders.filter(
        (o) =>
          !o.customerMobile ||
          o.customerMobile === user.mobile ||
          o.customerName?.toLowerCase() === displayName.toLowerCase()
      )
    : orders;

  const activeCount = myOrders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status)).length;

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      sessionStorage.removeItem('cartnova-session');
      setView('home');
    }
  };

  return (
    <main className="account-page">
      <div className="account-head">
        <div>
          <p className="eyebrow">MY CARTNOVA</p>
          <h1>Welcome back, {displayName}</h1>
          <p className="muted">Manage your account, live orders and preferences.</p>
        </div>
        <button type="button" className="outline" onClick={handleLogout}>
          <LogOut size={15} /> Logout
        </button>
      </div>

      <div className="account-layout">
        <aside className="account-nav">
          <div className="account-user">
            <UserRound />
            <div>
              <b>{displayName}</b>
              {displayMobile && <small>{displayMobile}</small>}
            </div>
          </div>
          {[
            ['Orders', Package, null],
            ['Wishlist', Heart, () => setView('wishlist')],
            ['Addresses', MapPin, null],
            ['Returns & Refunds', RotateCcw, null],
            ['Coupons', Ticket, null],
            ['Profile settings', UserRound, null],
          ].map(([label, Icon, action], i) => (
            <button
              type="button"
              key={label}
              className={i === 0 ? 'active-account' : ''}
              onClick={action || undefined}
            >
              <Icon size={18} /> {label}
              <ChevronRight size={15} />
            </button>
          ))}
        </aside>

        <section className="account-content">
          <div className="account-cards">
            {[
              ['Orders', `${activeCount} active orders`, 'Live status from vendors', Package, null],
              ['Wishlist', `${wishlistCount} saved items`, 'View your favourites', Heart, () => setView('wishlist')],
              ['Addresses', '2 saved addresses', 'Manage locations', MapPin, null],
            ].map(([title, value, sub, Icon, action]) => (
              <div
                key={title}
                onClick={action || undefined}
                style={action ? { cursor: 'pointer' } : undefined}
              >
                <Icon />
                <small>{title}</small>
                <h3>{value}</h3>
                <p>{sub}</p>
                <ChevronRight size={16} />
              </div>
            ))}
          </div>

          <div className="order-panel">
            <div className="panel-title">
              <h2>Recent orders ({myOrders.length})</h2>
              <a onClick={() => setView('listing')} style={{ cursor: 'pointer' }}>
                Shop more →
              </a>
            </div>
            {myOrders.map((x) => (
              <div className="order-row" key={x.id}>
                <div className="order-icon">
                  <Package size={18} />
                </div>
                <div>
                  <b>{x.id}</b>
                  <small>
                    {x.name} · {x.brand} · {x.createdAt}
                  </small>
                </div>
                <strong>₹{(Number(x.price) * (Number(x.qty) || 1)).toLocaleString()}</strong>
                <span
                  className={
                    x.status === 'Delivered'
                      ? 'delivered'
                      : x.status === 'Cancelled'
                        ? 'cancelled'
                        : 'processing'
                  }
                >
                  {x.status}
                </span>
                <ChevronRight size={17} />
              </div>
            ))}
            {!myOrders.length && <p className="muted">You haven’t placed any orders yet.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
