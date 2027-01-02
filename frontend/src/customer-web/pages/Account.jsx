import React, { useEffect, useState } from 'react';
import {
  UserRound,
  Package,
  Heart,
  MapPin,
  ChevronRight,
  LogOut,
  LocateFixed,
  Plus,
  Trash2,
  CheckCircle2,
  Truck,
  Clock,
  XCircle,
  ShoppingBag,
} from 'lucide-react';
import {
  readMarketplace,
  readAddresses,
  saveAddress,
  deleteAddress,
} from '../store/marketplaceStore';
import { detectCurrentLocation } from '../utils/location';

const STEPS = [
  { key: 'Received', label: 'Order Placed' },
  { key: 'Accepted', label: 'Packed & Confirmed' },
  { key: 'Shipped', label: 'Shipped' },
  { key: 'Delivered', label: 'Delivered' },
];

function getStepIndex(status) {
  const idx = STEPS.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}

export default function Account({
  setView,
  user,
  onLogout,
  onUpdateUser,
  onBuyAgain,
  wishlistCount = 0,
}) {
  const [section, setSection] = useState('orders');
  const [orderTab, setOrderTab] = useState('All');
  const [orders, setOrders] = useState(() => readMarketplace().orders);
  const userKey = user?.mobile || 'guest';
  const [addresses, setAddresses] = useState(() => readAddresses(userKey));
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState('');
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profileSaved, setProfileSaved] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    fullName: user?.name || '',
    phone: user?.mobile || '',
    street: '',
    city: '',
    state: '',
    pin: '',
  });

  const displayName = user?.name || 'Customer';
  const displayMobile = user?.mobile ? `+91 ${user.mobile}` : '';

  useEffect(() => {
    setAddresses(readAddresses(userKey));
  }, [userKey]);

  useEffect(() => {
    const sync = () => setOrders(readMarketplace().orders);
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

  const handleDetectLocation = async () => {
    setLocating(true);
    setLocMsg('');
    try {
      const loc = await detectCurrentLocation();
      setNewAddr((prev) => ({
        ...prev,
        street: loc.street || prev.street,
        city: loc.city || prev.city,
        state: loc.state || prev.state,
        pin: loc.pin || prev.pin,
      }));
      setLocMsg('Location detected and filled.');
    } catch (err) {
      setLocMsg(err.message);
    } finally {
      setLocating(false);
    }
  };

  const handleSaveAddr = (e) => {
    e.preventDefault();
    if (!newAddr.fullName.trim() || !newAddr.street.trim() || !newAddr.city.trim() || !/^\d{6}$/.test(newAddr.pin.trim())) {
      setLocMsg('Enter name, street, city, and a 6-digit PIN code.');
      return;
    }
    const next = saveAddress(userKey, newAddr);
    setAddresses(next);
    setShowAddrForm(false);
    setLocMsg('');
    setNewAddr({
      label: 'Home',
      fullName: user?.name || '',
      phone: user?.mobile || '',
      street: '',
      city: '',
      state: '',
      pin: '',
    });
  };

  return (
    <main className="account-page">
      <div className="account-head">
        <div>
          <p className="eyebrow">MY CARTNOVA</p>
          <h1>Welcome back, {displayName}</h1>
          <p className="muted">Track your live orders, manage saved delivery locations and preferences.</p>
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
            ['orders', 'My Orders', Package],
            ['wishlist', 'My Wishlist', Heart],
            ['addresses', 'Saved Addresses', MapPin],
            ['support', 'Help & Support', ChevronRight],
            ['profile', 'Profile Settings', UserRound],
          ].map(([key, label, Icon]) => (
            <button
              type="button"
              key={key}
              className={section === key ? 'active-account' : ''}
              onClick={() => {
                if (key === 'wishlist') setView('wishlist');
                else if (key === 'support') setView('support');
                else setSection(key);
              }}
            >
              <Icon size={18} /> {label}
              <ChevronRight size={15} />
            </button>
          ))}
        </aside>

        <section className="account-content">
          <div className="account-cards">
            <div onClick={() => setSection('orders')} style={{ cursor: 'pointer' }}>
              <Package />
              <small>Your Orders</small>
              <h3>{activeCount} active orders</h3>
              <p>Live status from sellers</p>
              <ChevronRight size={16} />
            </div>
            <div onClick={() => setView('wishlist')} style={{ cursor: 'pointer' }}>
              <Heart />
              <small>Wishlist</small>
              <h3>{wishlistCount} saved items</h3>
              <p>View your favourites</p>
              <ChevronRight size={16} />
            </div>
            <div onClick={() => setSection('addresses')} style={{ cursor: 'pointer' }}>
              <MapPin />
              <small>Addresses</small>
              <h3>{addresses.length} saved addresses</h3>
              <p>Manage delivery locations</p>
              <ChevronRight size={16} />
            </div>
          </div>

          {section === 'orders' && (
            <div className="order-panel">
              <div className="panel-title" style={{ marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
                <h2>My Orders ({myOrders.length})</h2>
                <div className="trending-tabs">
                  {[
                    ['All', 'All Orders'],
                    ['Processing', 'Processing'],
                    ['Shipped', 'Shipped'],
                    ['Delivered', 'Delivered'],
                  ].map(([k, lbl]) => (
                    <button
                      type="button"
                      key={k}
                      className={orderTab === k ? 'tab-active' : ''}
                      onClick={() => setOrderTab(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="amz-orders-list">
                {myOrders
                  .filter((o) => {
                    if (orderTab === 'All') return true;
                    if (orderTab === 'Processing') return o.status === 'Received' || o.status === 'Accepted';
                    return o.status === orderTab;
                  })
                  .map((o) => {
                  const stepIdx = getStepIndex(o.status);
                  const isCancelled = o.status === 'Cancelled';
                  return (
                    <article className="amz-order-card" key={o.id}>
                      {/* Amazon-style Order Header */}
                      <div className="amz-order-header">
                        <div>
                          <small>ORDER PLACED</small>
                          <b>{o.createdAt}</b>
                        </div>
                        <div>
                          <small>TOTAL</small>
                          <b>₹{(Number(o.price) * (Number(o.qty) || 1)).toLocaleString()}</b>
                        </div>
                        <div>
                          <small>SHIP TO</small>
                          <b title={o.address}>{o.customerName}</b>
                        </div>
                        <div className="amz-order-id">
                          <small>ORDER # {o.id}</small>
                          <span>{o.paymentMethod || 'UPI / Cards'}</span>
                        </div>
                      </div>

                      {/* Order Body */}
                      <div className="amz-order-body">
                        <div className="amz-order-item">
                          <img src={o.image || '/p0.png'} alt={o.name} />
                          <div className="amz-order-info">
                            <div className="amz-status-headline">
                              {isCancelled ? (
                                <span className="amz-headline-cancelled">
                                  <XCircle size={16} /> Order Cancelled {o.cancelledAt ? `on ${o.cancelledAt}` : ''}
                                </span>
                              ) : o.status === 'Delivered' ? (
                                <span className="amz-headline-delivered">
                                  <CheckCircle2 size={16} /> Delivered {o.deliveredAt ? `on ${o.deliveredAt}` : ''}
                                </span>
                              ) : o.status === 'Shipped' ? (
                                <span className="amz-headline-active">
                                  <Truck size={16} /> On the way · Shipped {o.shippedAt || ''}
                                </span>
                              ) : o.status === 'Accepted' ? (
                                <span className="amz-headline-active">
                                  <Clock size={16} /> Seller confirmed &amp; packing your item
                                </span>
                              ) : (
                                <span className="amz-headline-pending">
                                  <Clock size={16} /> Order sent to seller ({o.brand}) · Awaiting confirmation
                                </span>
                              )}
                            </div>

                            <h3>{o.name}</h3>
                            <p className="muted" style={{ margin: '2px 0 6px' }}>
                              Sold by: <b>{o.brand}</b> · Qty: {o.qty || 1}
                            </p>
                            {o.address && (
                              <p className="amz-ship-addr">
                                <MapPin size={12} /> {o.address}
                              </p>
                            )}
                          </div>

                          <div className="amz-order-cta">
                            <button
                              type="button"
                              className="cn-primary-btn"
                              onClick={() =>
                                onBuyAgain ? onBuyAgain(o) : setView('listing')
                              }
                            >
                              <ShoppingBag size={14} /> Buy it again
                            </button>
                          </div>
                        </div>

                        {/* 4-Step Amazon Tracking Progress Bar */}
                        {!isCancelled && (
                          <div className="amz-tracker">
                            {STEPS.map((st, idx) => {
                              const done = idx <= stepIdx;
                              const stamp =
                                idx === 0
                                  ? o.createdAt
                                  : idx === 1
                                    ? o.acceptedAt
                                    : idx === 2
                                      ? o.shippedAt
                                      : o.deliveredAt;
                              return (
                                <div className={`amz-step ${done ? 'done' : ''}`} key={st.key}>
                                  <div className="amz-step-dot">
                                    {done ? '✓' : idx + 1}
                                  </div>
                                  <b>{st.label}</b>
                                  {stamp && <small>{stamp}</small>}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
                {!myOrders.length && (
                  <p className="muted">You haven’t placed any orders yet.</p>
                )}
              </div>
            </div>
          )}

          {section === 'addresses' && (
            <div className="order-panel">
              <div className="panel-title" style={{ marginBottom: 14 }}>
                <h2>Saved Delivery Addresses ({addresses.length})</h2>
                <button
                  type="button"
                  className="cn-locate-btn"
                  onClick={() => setShowAddrForm(!showAddrForm)}
                >
                  <Plus size={14} /> {showAddrForm ? 'Close' : 'Add New Address'}
                </button>
              </div>

              {showAddrForm && (
                <form className="new-addr-form" onSubmit={handleSaveAddr} style={{ marginBottom: 18 }}>
                  <div className="checkout-card-head">
                    <b>New Address</b>
                    <button
                      type="button"
                      className="cn-locate-btn"
                      onClick={handleDetectLocation}
                      disabled={locating}
                    >
                      <LocateFixed size={14} /> {locating ? 'Detecting...' : 'Use Current Location'}
                    </button>
                  </div>
                  {locMsg && <p className="cn-loc-note">{locMsg}</p>}
                  <div className="twins">
                    <input
                      placeholder="Full name *"
                      value={newAddr.fullName}
                      onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    />
                    <input
                      placeholder="Phone number"
                      value={newAddr.phone}
                      onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    />
                  </div>
                  <input
                    placeholder="House / Flat / Street / Locality *"
                    value={newAddr.street}
                    onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                  />
                  <div className="triplets">
                    <input
                      placeholder="City *"
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    />
                    <input
                      placeholder="State"
                      value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    />
                    <input
                      placeholder="6-digit PIN *"
                      maxLength={6}
                      value={newAddr.pin}
                      onChange={(e) => setNewAddr({ ...newAddr, pin: e.target.value.replace(/\D/g, '') })}
                    />
                  </div>
                  <button type="submit" className="primary" style={{ marginTop: 10 }}>
                    Save Address
                  </button>
                </form>
              )}

              {addresses.map((a) => (
                <div className="saved-addr-card" key={a.id} style={{ marginBottom: 10 }}>
                  <div className="saved-addr-body">
                    <div className="saved-addr-top">
                      <b>{a.fullName}</b>
                      <span className="cn-stock-tag">{a.label || 'Home'}</span>
                      {a.phone && <span className="muted">+91 {a.phone}</span>}
                    </div>
                    <p>
                      {a.street}, {a.city}
                      {a.state ? `, ${a.state}` : ''} – <b>{a.pin}</b>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cn-addr-del"
                    onClick={() => setAddresses(deleteAddress(userKey, a.id))}
                    title="Delete address"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {!addresses.length && !showAddrForm && (
                <p className="muted">No saved addresses yet. Add one above or during checkout.</p>
              )}
            </div>
          )}

          {section === 'profile' && (
            <div className="order-panel">
              <div className="panel-title">
                <h2>Profile Settings</h2>
              </div>
              <form
                className="new-addr-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!profileName.trim()) return;
                  onUpdateUser?.({
                    ...user,
                    name: profileName.trim(),
                    email: profileEmail.trim(),
                  });
                  setProfileSaved(true);
                  setTimeout(() => setProfileSaved(false), 2200);
                }}
              >
                <div className="twins">
                  <input
                    placeholder="Full name"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                  />
                  <input
                    placeholder="Email address (optional)"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                  />
                </div>
                <p className="muted" style={{ margin: '6px 0 12px' }}>
                  Mobile: <b>{displayMobile || 'Not provided'}</b> · Role: <b>{user?.role || 'customer'}</b>
                </p>
                <button type="submit" className="cn-primary-btn">
                  Save Profile
                </button>
                {profileSaved && (
                  <p className="cn-loc-note" style={{ marginTop: 10 }}>
                    Profile updated!
                  </p>
                )}
              </form>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
