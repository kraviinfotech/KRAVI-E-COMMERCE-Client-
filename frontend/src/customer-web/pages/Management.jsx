import React, { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Store,
  Users,
  BarChart3,
  Plus,
  LogOut,
  CheckCircle,
  XCircle,
  Truck,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  ShoppingBag,
  ShieldCheck,
  Search,
  IndianRupee,
  Clock,
  Box,
  ArrowUpRight,
  Bell,
} from 'lucide-react';
import {
  readMarketplace,
  ensureVendorExists,
  upsertVendorProduct,
  deleteVendorProduct,
  setProductStatus,
  setVendorStatus,
  updateOrderStatus,
} from '../store/marketplaceStore';

const CATEGORIES = [
  "Men's Fashion",
  "Women's Fashion",
  "Kids' Wear",
  'Footwear',
  'Electronics',
  'Beauty & Personal Care',
  'Grocery & Essentials',
  'Home & Kitchen',
  'Watches & Accessories',
  'Bags & Luggage',
];

const FALLBACK_IMG = '/p0.png';

const STATUS_BADGE = {
  Received: 'badge-amber',
  Accepted: 'badge-blue',
  Shipped: 'badge-indigo',
  Delivered: 'badge-green',
  Cancelled: 'badge-red',
  Active: 'badge-green',
  Hidden: 'badge-gray',
  Pending: 'badge-amber',
  Suspended: 'badge-red',
};

const TAB_LABELS = {
  overview: 'Dashboard',
  products: 'Products',
  add: 'Add Product',
  orders: 'Orders',
  vendors: 'Vendors',
  reports: 'Reports & Analytics',
};

export default function Management({ type, setView, onLogout, user }) {
  const admin = type === 'admin';
  const sessionUser =
    user || JSON.parse(sessionStorage.getItem('cartnova-session') || '{}')?.user || {};
  const vendorMobile = sessionUser?.mobile || '9876543211';
  const vendorName = sessionUser?.name || (admin ? 'Admin' : 'Vendor Store');
  const initials = vendorName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const [market, setMarket] = useState(() => readMarketplace());
  const [tab, setTab] = useState('overview');
  const [orderFilter, setOrderFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [bellOpen, setBellOpen] = useState(false);
  const [newOrderAlert, setNewOrderAlert] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    brand: vendorName,
    category: CATEGORIES[0],
    price: '',
    mrp: '',
    stock: '25',
    image: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!admin && sessionUser?.role === 'vendor') {
      ensureVendorExists(sessionUser);
      setMarket(readMarketplace());
    }
    let lastCount = readMarketplace().orders.length;

    const playChime = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } catch {}
    };

    const sync = () => {
      const latest = readMarketplace();
      if (latest.orders.length > lastCount) {
        const newest = latest.orders[0];
        if (
          admin ||
          newest?.vendorMobile === vendorMobile ||
          newest?.brand?.toLowerCase() === vendorName.toLowerCase()
        ) {
          setNewOrderAlert(newest);
          playChime();
        }
      }
      lastCount = latest.orders.length;
      setMarket(latest);
    };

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
  }, [admin, vendorMobile, vendorName]);

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2600);
  };

  const myProducts = useMemo(
    () =>
      admin
        ? market.products
        : market.products.filter((p) => p.vendorMobile === vendorMobile),
    [admin, market.products, vendorMobile]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return myProducts.filter((p) => {
      const matchCat = catFilter === 'All' || p.category === catFilter;
      const matchQ =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [myProducts, catFilter, searchQuery]);

  const myOrders = useMemo(
    () =>
      admin
        ? market.orders
        : market.orders.filter(
            (o) =>
              o.vendorMobile === vendorMobile ||
              o.brand?.toLowerCase() === vendorName.toLowerCase()
          ),
    [admin, market.orders, vendorMobile, vendorName]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return myOrders.filter((o) => {
      const matchStatus = orderFilter === 'All' || o.status === orderFilter;
      const matchQ =
        !q ||
        o.id?.toLowerCase().includes(q) ||
        o.name?.toLowerCase().includes(q) ||
        o.customerName?.toLowerCase().includes(q) ||
        o.brand?.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [myOrders, orderFilter, searchQuery]);

  const totalSales = useMemo(
    () =>
      myOrders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + (Number(o.price) || 0) * (Number(o.qty) || 1), 0),
    [myOrders]
  );

  const pendingOrdersCount = useMemo(
    () => myOrders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status)).length,
    [myOrders]
  );

  const receivedCount = useMemo(
    () => myOrders.filter((o) => o.status === 'Received').length,
    [myOrders]
  );

  const handleSignOut = () => {
    if (onLogout) {
      onLogout();
    } else {
      sessionStorage.removeItem('cartnova-session');
      setView('home');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      brand: vendorName,
      category: CATEGORIES[0],
      price: '',
      mrp: '',
      stock: '25',
      image: '',
      description: '',
    });
    setError('');
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || '',
      brand: p.brand || vendorName,
      category: p.category || CATEGORIES[0],
      price: String(p.price || ''),
      mrp: String(p.mrp || ''),
      stock: String(p.stock ?? 0),
      image: p.image || '',
      description: p.description || '',
    });
    setError('');
    setTab('add');
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category || !form.price || !form.description.trim()) {
      setError('Please complete product name, category, selling price and description.');
      return;
    }
    const price = Number(form.price);
    const mrp = Number(form.mrp || price);
    if (Number.isNaN(price) || price <= 0) {
      setError('Selling price must be greater than 0.');
      return;
    }

    const next = upsertVendorProduct({
      id: editingId || `vp-${Date.now()}`,
      vendorMobile,
      brand: form.brand.trim() || vendorName,
      name: form.name.trim(),
      category: form.category,
      price,
      mrp: mrp >= price ? mrp : price,
      stock: Math.max(0, Number(form.stock || 0)),
      image: form.image.trim() || FALLBACK_IMG,
      description: form.description.trim(),
      status: 'Active',
    });

    setMarket(next);
    flash(
      editingId
        ? 'Product updated and synced to storefront.'
        : 'Product published live to storefront.'
    );
    resetForm();
    setTab('products');
  };

  const handleDeleteProduct = (id) => {
    const next = deleteVendorProduct(id);
    setMarket(next);
    flash('Product removed from marketplace.');
  };

  const handleToggleProductStatus = (p) => {
    const nextStatus = p.status === 'Hidden' ? 'Active' : 'Hidden';
    const next = setProductStatus(p.id, nextStatus);
    setMarket(next);
    flash(`Product marked as ${nextStatus}.`);
  };

  const handleOrderStatus = (orderId, status) => {
    const next = updateOrderStatus(orderId, status);
    setMarket(next);
    flash(`Order ${orderId} updated to ${status}.`);
  };

  const handleVendorStatus = (vendorId, status) => {
    const next = setVendorStatus(vendorId, status);
    setMarket(next);
    flash(`Vendor status updated to ${status}.`);
  };

  const menuGroups = admin
    ? [
        {
          heading: 'MAIN',
          items: [['overview', 'Overview', LayoutDashboard, null]],
        },
        {
          heading: 'MARKETPLACE',
          items: [
            ['orders', 'All Orders', Package, pendingOrdersCount || null],
            ['products', 'Products', Store, market.products.length],
            ['vendors', 'Vendors', Users, market.vendors.length],
          ],
        },
        {
          heading: 'INSIGHTS',
          items: [['reports', 'Reports', BarChart3, null]],
        },
      ]
    : [
        {
          heading: 'MAIN',
          items: [['overview', 'Dashboard', LayoutDashboard, null]],
        },
        {
          heading: 'CATALOG',
          items: [
            ['products', 'My Products', Store, myProducts.length],
            ['add', editingId ? 'Edit Product' : 'Add Product', Plus, null],
          ],
        },
        {
          heading: 'SALES',
          items: [
            ['orders', 'Orders Received', Package, receivedCount || null],
            ['reports', 'Reports', BarChart3, null],
          ],
        },
      ];

  const categoryTotals = useMemo(() => {
    const map = {};
    myProducts.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [myProducts]);

  const statusBreakdown = useMemo(() => {
    const stages = ['Received', 'Accepted', 'Shipped', 'Delivered', 'Cancelled'];
    return stages.map((st) => ({
      stage: st,
      count: myOrders.filter((o) => o.status === st).length,
      value: myOrders
        .filter((o) => o.status === st)
        .reduce((s, o) => s + (Number(o.price) || 0) * (Number(o.qty) || 1), 0),
    }));
  }, [myOrders]);

  const maxStatusValue = Math.max(
    1,
    ...statusBreakdown.map((s) => s.value)
  );

  const previewDiscount =
    Number(form.mrp) > Number(form.price) && Number(form.price) > 0
      ? Math.round(((Number(form.mrp) - Number(form.price)) / Number(form.mrp)) * 100)
      : 0;

  return (
    <div className="cn-shell">
      {/* FIXED DARK NAVY SIDEBAR (no legacy .admin override!) */}
      <aside className="cn-sidebar">
        <div className="cn-sidebar-brand" onClick={() => setView('home')} role="button" tabIndex={0}>
          <img src="/logo.png" alt="CartNova" />
          <span className="cn-brand-tag">{admin ? 'ADMIN CONSOLE' : 'VENDOR CENTER'}</span>
        </div>

        <nav className="cn-sidebar-menu">
          {menuGroups.map((group) => (
            <div className="cn-menu-group" key={group.heading}>
              <p className="cn-menu-label">{group.heading}</p>
              {group.items.map(([key, label, Icon, badge]) => (
                <button
                  type="button"
                  key={key}
                  className={`cn-menu-item ${tab === key ? 'active' : ''}`}
                  onClick={() => {
                    if (key === 'add' && tab !== 'add') resetForm();
                    setTab(key);
                  }}
                >
                  <Icon size={17} />
                  <span className="cn-menu-text">{label}</span>
                  {badge !== null && badge > 0 && (
                    <b className={`cn-menu-count ${key === 'orders' ? 'coral' : ''}`}>{badge}</b>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="cn-sidebar-bottom">
          <div className="cn-profile-card">
            <div className="cn-avatar">{initials || 'CN'}</div>
            <div className="cn-profile-info">
              <b>{vendorName}</b>
              <small>{admin ? 'Administrator' : `+91 ${vendorMobile}`}</small>
            </div>
          </div>

          <button type="button" className="cn-side-btn ghost" onClick={() => setView('home')}>
            <ExternalLink size={15} /> View Storefront
          </button>
          <button type="button" className="cn-side-btn danger" onClick={handleSignOut}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="cn-main">
        {/* TOP HEADER BAR */}
        <header className="cn-topbar">
          <div className="cn-topbar-left">
            <span className="cn-crumb">
              {admin ? 'Admin Console' : 'Vendor Center'} /{' '}
              <b>{tab === 'add' && editingId ? 'Edit Product' : TAB_LABELS[tab]}</b>
            </span>
          </div>

          <div className="cn-topbar-right">
            <div className="cn-topbar-search">
              <Search size={15} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders or products..."
              />
            </div>

            {!admin && tab !== 'add' && (
              <button
                type="button"
                className="cn-primary-btn"
                onClick={() => {
                  resetForm();
                  setTab('add');
                }}
              >
                <Plus size={15} /> Add Product
              </button>
            )}

            <div className="cn-bell-wrap">
              <button
                type="button"
                className="cn-icon-circle"
                title="Incoming order notifications"
                onClick={() => setBellOpen((b) => !b)}
              >
                <Bell size={16} />
                {receivedCount > 0 && <b className="cn-dot">{receivedCount}</b>}
              </button>

              {bellOpen && (
                <div className="cn-bell-dropdown">
                  <div className="cn-bell-head">
                    <b>Order Notifications ({receivedCount} new)</b>
                    <button
                      type="button"
                      className="cn-link-btn"
                      onClick={() => {
                        setBellOpen(false);
                        setOrderFilter('Received');
                        setTab('orders');
                      }}
                    >
                      View all
                    </button>
                  </div>
                  {myOrders.filter((o) => o.status === 'Received').length > 0 ? (
                    myOrders
                      .filter((o) => o.status === 'Received')
                      .slice(0, 5)
                      .map((o) => (
                        <div
                          key={o.id}
                          className="cn-bell-item"
                          onClick={() => {
                            setBellOpen(false);
                            setOrderFilter('Received');
                            setTab('orders');
                          }}
                        >
                          <img src={o.image || FALLBACK_IMG} alt={o.name} />
                          <div>
                            <b>New Order: {o.name}</b>
                            <small>
                              {o.customerName} · ₹{(Number(o.price) * (Number(o.qty) || 1)).toLocaleString()}
                            </small>
                          </div>
                        </div>
                      ))
                  ) : (
                    <p className="cn-empty-text" style={{ padding: '14px 10px' }}>
                      No pending new orders right now.
                    </p>
                  )}
                </div>
              )}
            </div>

            <span className="cn-role-pill">
              {admin ? <ShieldCheck size={14} /> : <ShoppingBag size={14} />}
              {admin ? 'Admin' : 'Vendor'}
            </span>
          </div>
        </header>

        <div className="cn-content">
          {newOrderAlert && (
            <div className="cn-live-order-banner">
              <div>
                <b>🔔 New Order Received!</b>
                <span>
                  {newOrderAlert.name} (Qty {newOrderAlert.qty || 1}) from{' '}
                  <b>{newOrderAlert.customerName}</b> · ₹
                  {(Number(newOrderAlert.price) * (Number(newOrderAlert.qty) || 1)).toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="cn-primary-btn"
                  onClick={() => {
                    setNewOrderAlert(null);
                    setOrderFilter('Received');
                    setTab('orders');
                  }}
                >
                  Review &amp; Accept
                </button>
                <button
                  type="button"
                  className="cn-action-btn"
                  onClick={() => setNewOrderAlert(null)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {!newOrderAlert && receivedCount > 0 && tab !== 'orders' && (
            <div className="cn-action-alert-bar">
              <span>
                <b>Action Required:</b> You have <b>{receivedCount}</b> new order
                {receivedCount > 1 ? 's' : ''} waiting for confirmation.
              </span>
              <button
                type="button"
                className="cn-primary-btn"
                onClick={() => {
                  setOrderFilter('Received');
                  setTab('orders');
                }}
              >
                Accept Orders Now →
              </button>
            </div>
          )}

          {notice && (
            <div className="cn-toast">
              <CheckCircle size={16} /> {notice}
            </div>
          )}

          {/* PAGE TITLE */}
          <div className="cn-page-head">
            <div>
              <h1>
                {tab === 'overview'
                  ? admin
                    ? 'Operations Overview'
                    : `Welcome back, ${vendorName}`
                  : tab === 'add' && editingId
                    ? 'Edit Product'
                    : TAB_LABELS[tab]}
              </h1>
              <p>
                {tab === 'overview'
                  ? admin
                    ? 'Monitor live marketplace revenue, orders, products and vendors.'
                    : 'Manage your live store catalog, orders and sales performance.'
                  : tab === 'products'
                    ? 'All active products are synced live with the CartNova customer storefront.'
                    : tab === 'orders'
                      ? 'Order status updates instantly reflect in Customer Account and Admin Console.'
                      : tab === 'add'
                        ? 'Fill in product details below — your preview updates live on the right.'
                        : tab === 'vendors'
                          ? 'Approve, monitor and manage registered CartNova marketplace sellers.'
                          : 'Track revenue distribution and catalog performance across categories.'}
              </p>
            </div>
          </div>

          {/* ================= OVERVIEW ================= */}
          {tab === 'overview' && (
            <>
              <section className="cn-kpi-grid">
                <div className="cn-kpi-card">
                  <div className="cn-kpi-icon teal">
                    <IndianRupee size={20} />
                  </div>
                  <div>
                    <small>{admin ? 'Total Marketplace GMV' : 'Your Total Sales'}</small>
                    <h2>₹{totalSales.toLocaleString()}</h2>
                    <span className="cn-kpi-meta green">
                      <ArrowUpRight size={13} /> {myOrders.filter((o) => o.status !== 'Cancelled').length} paid orders
                    </span>
                  </div>
                </div>

                <div className="cn-kpi-card">
                  <div className="cn-kpi-icon amber">
                    <Clock size={20} />
                  </div>
                  <div>
                    <small>{admin ? 'Active Orders' : 'Pending Fulfillment'}</small>
                    <h2>{pendingOrdersCount}</h2>
                    <span className="cn-kpi-meta">
                      {receivedCount} waiting acceptance
                    </span>
                  </div>
                </div>

                <div className="cn-kpi-card">
                  <div className="cn-kpi-icon coral">
                    <Box size={20} />
                  </div>
                  <div>
                    <small>{admin ? 'Marketplace Products' : 'Your Live Products'}</small>
                    <h2>{myProducts.length}</h2>
                    <span className="cn-kpi-meta">
                      {myProducts.filter((p) => p.status !== 'Hidden').length} visible on storefront
                    </span>
                  </div>
                </div>

                <div className="cn-kpi-card">
                  <div className="cn-kpi-icon indigo">
                    {admin ? <Users size={20} /> : <CheckCircle size={20} />}
                  </div>
                  <div>
                    <small>{admin ? 'Registered Vendors' : 'Delivered Orders'}</small>
                    <h2>
                      {admin
                        ? market.vendors.length
                        : myOrders.filter((o) => o.status === 'Delivered').length}
                    </h2>
                    <span className="cn-kpi-meta">
                      {admin
                        ? `${market.vendors.filter((v) => v.status === 'Pending').length} pending approval`
                        : 'Completed successfully'}
                    </span>
                  </div>
                </div>
              </section>

              <div className="cn-grid-wide-narrow">
                {/* Recent Orders Card */}
                <section className="cn-card">
                  <div className="cn-card-head">
                    <h3>{admin ? 'Recent Marketplace Orders' : 'Recent Orders Received'}</h3>
                    <button type="button" className="cn-link-btn" onClick={() => setTab('orders')}>
                      View all →
                    </button>
                  </div>
                  <div className="cn-table-wrap">
                    <table className="cn-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Product</th>
                          <th>Customer</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myOrders.slice(0, 5).map((o) => (
                          <tr key={o.id}>
                            <td>
                              <b>{o.id}</b>
                            </td>
                            <td>
                              <span>{o.name}</span>
                              <small className="cn-cell-sub">{o.brand}</small>
                            </td>
                            <td>{o.customerName}</td>
                            <td>
                              <b>₹{(Number(o.price) * (Number(o.qty) || 1)).toLocaleString()}</b>
                            </td>
                            <td>
                              <span className={`cn-badge ${STATUS_BADGE[o.status] || 'badge-gray'}`}>
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {!myOrders.length && <p className="cn-empty-text">No orders received yet.</p>}
                  </div>
                </section>

                {/* Sales Funnel Bars */}
                <section className="cn-card">
                  <div className="cn-card-head">
                    <h3>Order Breakdown</h3>
                    <button type="button" className="cn-link-btn" onClick={() => setTab('reports')}>
                      Analytics →
                    </button>
                  </div>
                  <div className="cn-bar-list">
                    {statusBreakdown.map((s) => (
                      <div className="cn-bar-item" key={s.stage}>
                        <div className="cn-bar-top">
                          <span>
                            <b>{s.stage}</b> ({s.count})
                          </span>
                          <strong>₹{s.value.toLocaleString()}</strong>
                        </div>
                        <div className="cn-bar-track">
                          <div
                            className={`cn-bar-fill ${s.stage.toLowerCase()}`}
                            style={{ width: `${Math.max(4, (s.value / maxStatusValue) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Bottom Quick Section */}
              <section className="cn-card" style={{ marginTop: 18 }}>
                <div className="cn-card-head">
                  <h3>{admin ? 'Vendor Approvals & Status' : 'Your Active Products'}</h3>
                  <button
                    type="button"
                    className="cn-link-btn"
                    onClick={() => setTab(admin ? 'vendors' : 'products')}
                  >
                    Manage all →
                  </button>
                </div>

                {admin ? (
                  <div className="cn-table-wrap">
                    <table className="cn-table">
                      <thead>
                        <tr>
                          <th>Store</th>
                          <th>Owner</th>
                          <th>Category</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {market.vendors.slice(0, 5).map((v) => (
                          <tr key={v.id}>
                            <td>
                              <b>{v.name}</b>
                            </td>
                            <td>{v.owner}</td>
                            <td>{v.category}</td>
                            <td>
                              <span className={`cn-badge ${STATUS_BADGE[v.status] || 'badge-gray'}`}>
                                {v.status}
                              </span>
                            </td>
                            <td>
                              {v.status !== 'Active' ? (
                                <button
                                  type="button"
                                  className="cn-action-btn accept"
                                  onClick={() => handleVendorStatus(v.id, 'Active')}
                                >
                                  Approve
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="cn-action-btn danger"
                                  onClick={() => handleVendorStatus(v.id, 'Suspended')}
                                >
                                  Suspend
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="cn-prod-mini-grid">
                    {myProducts.slice(0, 4).map((p) => (
                      <div className="cn-prod-mini" key={p.id}>
                        <img src={p.image || FALLBACK_IMG} alt={p.name} />
                        <div>
                          <b>{p.name}</b>
                          <small>{p.category}</small>
                          <div className="cn-prod-mini-bottom">
                            <strong>₹{Number(p.price).toLocaleString()}</strong>
                            <span className="cn-stock-tag">{p.stock} left</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {/* ================= PRODUCTS ================= */}
          {tab === 'products' && (
            <section className="cn-card">
              <div className="cn-toolbar">
                <div className="cn-pill-row">
                  {['All', ...Array.from(new Set(myProducts.map((p) => p.category)))].map((c) => (
                    <button
                      type="button"
                      key={c}
                      className={catFilter === c ? 'active' : ''}
                      onClick={() => setCatFilter(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                {!admin && (
                  <button
                    type="button"
                    className="cn-primary-btn"
                    onClick={() => {
                      resetForm();
                      setTab('add');
                    }}
                  >
                    <Plus size={15} /> Add Product
                  </button>
                )}
              </div>

              <div className="cn-table-wrap">
                <table className="cn-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="cn-prod-cell">
                            <img src={p.image || FALLBACK_IMG} alt={p.name} />
                            <div>
                              <b>{p.name}</b>
                              <small className="cn-cell-sub">{p.brand}</small>
                            </div>
                          </div>
                        </td>
                        <td>{p.category}</td>
                        <td>
                          <b>₹{Number(p.price).toLocaleString()}</b>
                          {p.mrp > p.price && (
                            <del className="cn-mrp">₹{Number(p.mrp).toLocaleString()}</del>
                          )}
                        </td>
                        <td>
                          <span className={`cn-stock-tag ${p.stock < 10 ? 'low' : ''}`}>
                            {p.stock} in stock
                          </span>
                        </td>
                        <td>
                          <span className={`cn-badge ${STATUS_BADGE[p.status || 'Active']}`}>
                            {p.status || 'Active'}
                          </span>
                        </td>
                        <td>
                          <div className="cn-row-actions">
                            {!admin && (
                              <button
                                type="button"
                                className="cn-action-btn"
                                onClick={() => startEdit(p)}
                              >
                                <Pencil size={13} /> Edit
                              </button>
                            )}
                            <button
                              type="button"
                              className="cn-action-btn"
                              onClick={() => handleToggleProductStatus(p)}
                            >
                              {p.status === 'Hidden' ? (
                                <>
                                  <Eye size={13} /> Show
                                </>
                              ) : (
                                <>
                                  <EyeOff size={13} /> Hide
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              className="cn-action-btn danger"
                              onClick={() => handleDeleteProduct(p.id)}
                              title="Delete product"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!filteredProducts.length && (
                  <p className="cn-empty-text">No products match your search/filter.</p>
                )}
              </div>
            </section>
          )}

          {/* ================= ADD / EDIT PRODUCT ================= */}
          {tab === 'add' && !admin && (
            <div className="cn-grid-wide-narrow">
              <form className="cn-card cn-form" onSubmit={handleSaveProduct}>
                <div className="cn-card-head">
                  <h3>{editingId ? 'Update Product Details' : 'Product Information'}</h3>
                  <button type="button" className="cn-link-btn" onClick={() => setTab('products')}>
                    ← Back to Products
                  </button>
                </div>

                <div className="cn-form-grid">
                  <label>
                    Product Name *
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Men's Linen Summer Shirt"
                    />
                  </label>
                  <label>
                    Brand / Store Name
                    <input
                      value={form.brand}
                      onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      placeholder="Your store name"
                    />
                  </label>
                  <label>
                    Category *
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Stock Quantity
                    <input
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    />
                  </label>
                  <label>
                    Selling Price (₹) *
                    <input
                      type="number"
                      min="1"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="1499"
                    />
                  </label>
                  <label>
                    MRP (₹)
                    <input
                      type="number"
                      min="1"
                      value={form.mrp}
                      onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                      placeholder="2499"
                    />
                  </label>
                  <label className="span-2">
                    Product Image URL
                    <input
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/p0.png or https://..."
                    />
                  </label>
                  <label className="span-2">
                    Detailed Description *
                    <textarea
                      rows="4"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Materials, fit, dimensions, warranty & care instructions..."
                    />
                  </label>
                </div>

                {error && <p className="login-error">{error}</p>}

                <div className="cn-form-actions">
                  <button type="submit" className="cn-primary-btn">
                    <Plus size={15} /> {editingId ? 'Save Changes' : 'Publish Live Product'}
                  </button>
                  <button
                    type="button"
                    className="cn-action-btn"
                    onClick={() => {
                      resetForm();
                      setTab('products');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>

              {/* Live Storefront Preview Card */}
              <aside className="cn-card cn-preview-panel">
                <h3>Live Storefront Preview</h3>
                <p className="cn-cell-sub" style={{ marginBottom: 14 }}>
                  How customers will see this product
                </p>
                <div className="cn-preview-card">
                  <div className="cn-preview-img">
                    {previewDiscount > 0 && (
                      <span className="discount-badge">{previewDiscount}% OFF</span>
                    )}
                    <img src={form.image.trim() || FALLBACK_IMG} alt="Preview" />
                  </div>
                  <div className="cn-preview-body">
                    <small>{form.brand || vendorName}</small>
                    <h4>{form.name || 'Product Name Preview'}</h4>
                    <p>{form.description || 'Product description will appear here.'}</p>
                    <div className="cn-price-row">
                      <span className="cn-price">
                        ₹{Number(form.price || 0).toLocaleString()}
                      </span>
                      {Number(form.mrp) > Number(form.price) && (
                        <del>₹{Number(form.mrp).toLocaleString()}</del>
                      )}
                    </div>
                    <span className="cn-stock-tag">{form.stock || 0} in stock</span>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* ================= ORDERS ================= */}
          {tab === 'orders' && (
            <section className="cn-card">
              <div className="cn-toolbar">
                <div className="cn-pill-row">
                  {['All', 'Received', 'Accepted', 'Shipped', 'Delivered', 'Cancelled'].map((f) => {
                    const count =
                      f === 'All' ? myOrders.length : myOrders.filter((o) => o.status === f).length;
                    return (
                      <button
                        type="button"
                        key={f}
                        className={orderFilter === f ? 'active' : ''}
                        onClick={() => setOrderFilter(f)}
                      >
                        {f} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="amz-orders-list">
                {filteredOrders.map((o) => (
                  <article className="amz-order-card" key={o.id}>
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
                        <small>CUSTOMER</small>
                        <b>{o.customerName}</b>
                      </div>
                      <div>
                        <small>PAYMENT</small>
                        <b>{o.paymentMethod || 'UPI / Cards'}</b>
                      </div>
                      <div className="amz-order-id">
                        <small>ORDER # {o.id}</small>
                        <span className={`cn-badge ${STATUS_BADGE[o.status] || 'badge-gray'}`}>
                          {o.status}
                        </span>
                      </div>
                    </div>

                    <div className="amz-order-body">
                      <div className="amz-order-item">
                        <img src={o.image || FALLBACK_IMG} alt={o.name} />
                        <div className="amz-order-info">
                          <h3>{o.name}</h3>
                          <p className="muted" style={{ margin: '2px 0 6px' }}>
                            Seller: <b>{o.brand}</b> · Qty: <b>{o.qty || 1}</b>
                          </p>
                          {o.address && (
                            <p className="amz-ship-addr">
                              <b>Ship to:</b> {o.address}
                            </p>
                          )}
                          <div className="amz-mini-timeline">
                            <span className="done">1. Received ({o.createdAt})</span>
                            <span className={['Accepted', 'Shipped', 'Delivered'].includes(o.status) ? 'done' : ''}>
                              2. Accepted {o.acceptedAt ? `(${o.acceptedAt})` : ''}
                            </span>
                            <span className={['Shipped', 'Delivered'].includes(o.status) ? 'done' : ''}>
                              3. Shipped {o.shippedAt ? `(${o.shippedAt})` : ''}
                            </span>
                            <span className={o.status === 'Delivered' ? 'done' : ''}>
                              4. Delivered {o.deliveredAt ? `(${o.deliveredAt})` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="cn-row-actions">
                          {o.status === 'Received' && (
                            <>
                              <button
                                type="button"
                                className="cn-primary-btn"
                                onClick={() => handleOrderStatus(o.id, 'Accepted')}
                              >
                                <CheckCircle size={14} /> Accept Order
                              </button>
                              <button
                                type="button"
                                className="cn-action-btn danger"
                                onClick={() => handleOrderStatus(o.id, 'Cancelled')}
                              >
                                <XCircle size={14} /> Cancel
                              </button>
                            </>
                          )}
                          {o.status === 'Accepted' && (
                            <button
                              type="button"
                              className="cn-primary-btn"
                              onClick={() => handleOrderStatus(o.id, 'Shipped')}
                            >
                              <Truck size={14} /> Dispatch / Ship
                            </button>
                          )}
                          {o.status === 'Shipped' && (
                            <button
                              type="button"
                              className="cn-action-btn accept"
                              onClick={() => handleOrderStatus(o.id, 'Delivered')}
                            >
                              <CheckCircle size={14} /> Mark Delivered
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
                {!filteredOrders.length && (
                  <p className="cn-empty-text">No orders match this filter.</p>
                )}
              </div>
            </section>
          )}

          {/* ================= VENDORS (Admin) ================= */}
          {tab === 'vendors' && admin && (
            <section className="cn-card">
              <div className="cn-table-wrap">
                <table className="cn-table">
                  <thead>
                    <tr>
                      <th>Store</th>
                      <th>Owner</th>
                      <th>Category</th>
                      <th>Products</th>
                      <th>Orders</th>
                      <th>Revenue</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {market.vendors.map((v) => {
                      const vProducts = market.products.filter((p) => p.vendorMobile === v.mobile);
                      const vOrders = market.orders.filter((o) => o.vendorMobile === v.mobile);
                      const vRev = vOrders
                        .filter((o) => o.status !== 'Cancelled')
                        .reduce((s, o) => s + (Number(o.price) || 0) * (Number(o.qty) || 1), 0);
                      return (
                        <tr key={v.id}>
                          <td>
                            <b>{v.name}</b>
                            <small className="cn-cell-sub">+91 {v.mobile}</small>
                          </td>
                          <td>{v.owner}</td>
                          <td>{v.category}</td>
                          <td>{vProducts.length}</td>
                          <td>{vOrders.length}</td>
                          <td>
                            <b>₹{vRev.toLocaleString()}</b>
                          </td>
                          <td>
                            <span className={`cn-badge ${STATUS_BADGE[v.status] || 'badge-gray'}`}>
                              {v.status}
                            </span>
                          </td>
                          <td>
                            <div className="cn-row-actions">
                              {v.status !== 'Active' ? (
                                <button
                                  type="button"
                                  className="cn-action-btn accept"
                                  onClick={() => handleVendorStatus(v.id, 'Active')}
                                >
                                  Approve
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="cn-action-btn danger"
                                  onClick={() => handleVendorStatus(v.id, 'Suspended')}
                                >
                                  Suspend
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* ================= REPORTS ================= */}
          {tab === 'reports' && (
            <div className="cn-grid-2">
              <section className="cn-card">
                <div className="cn-card-head">
                  <h3>Order Fulfillment Funnel</h3>
                </div>
                <div className="cn-bar-list">
                  {statusBreakdown.map((s) => (
                    <div className="cn-bar-item" key={s.stage}>
                      <div className="cn-bar-top">
                        <span>
                          <b>{s.stage}</b> ({s.count} orders)
                        </span>
                        <strong>₹{s.value.toLocaleString()}</strong>
                      </div>
                      <div className="cn-bar-track">
                        <div
                          className={`cn-bar-fill ${s.stage.toLowerCase()}`}
                          style={{ width: `${Math.max(4, (s.value / maxStatusValue) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="cn-card">
                <div className="cn-card-head">
                  <h3>Catalog by Category</h3>
                </div>
                <div className="cn-bar-list">
                  {categoryTotals.map(([cat, count]) => (
                    <div className="cn-bar-item" key={cat}>
                      <div className="cn-bar-top">
                        <b>{cat}</b>
                        <span className="cn-stock-tag">{count} products</span>
                      </div>
                    </div>
                  ))}
                  {!categoryTotals.length && (
                    <p className="cn-empty-text">No products available.</p>
                  )}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
