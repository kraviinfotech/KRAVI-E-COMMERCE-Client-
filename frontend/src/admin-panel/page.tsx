'use client';

import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { api } from '../customer-web/lib/api';
import {
  LayoutDashboard,
  Package,
  Users,
  Store,
  BarChart3,
  Settings as SettingsIcon,
  Search,
  Bell,
  Tag,
  CreditCard,
  RotateCcw,
  MessageSquare,
  Layers,
  Image,
  Boxes,
  Megaphone,
  Star,
  Wallet,
  LineChart,
} from 'lucide-react';
import Dashboard from './dashboard';
import Orders from './orders';
import Products from './products';
import Vendors from './vendors';
import Customers from './customers';
import Reports from './reports';
import Settings from './settings';
import Analytics from './analytics';
import Banners from './banners';
import Categories from './categories';
import Coupons from './coupons';
import Inventory from './inventory';
import Payments from './payments';
import Promotions from './promotions';
import Returns from './returns';
import Reviews from './reviews';
import Settlements from './settlements';
import SupportTickets from './support-tickets';

type TabKey =
  | 'Dashboard'
  | 'Orders'
  | 'Products'
  | 'Vendors'
  | 'Customers'
  | 'Categories'
  | 'Inventory'
  | 'Payments'
  | 'Settlements'
  | 'Returns'
  | 'Coupons'
  | 'Promotions'
  | 'Banners'
  | 'Reviews'
  | 'Support'
  | 'Analytics'
  | 'Reports'
  | 'Settings';

const nav: Array<[TabKey, LucideIcon]> = [
  ['Dashboard', LayoutDashboard],
  ['Orders', Package],
  ['Products', Store],
  ['Vendors', Users],
  ['Customers', Users],
  ['Categories', Layers],
  ['Inventory', Boxes],
  ['Payments', CreditCard],
  ['Settlements', Wallet],
  ['Returns', RotateCcw],
  ['Coupons', Tag],
  ['Promotions', Megaphone],
  ['Banners', Image],
  ['Reviews', Star],
  ['Support', MessageSquare],
  ['Analytics', LineChart],
  ['Reports', BarChart3],
  ['Settings', SettingsIcon],
];

export default function Admin() {
  const [tab, setTab] = useState<TabKey>('Dashboard');
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<
    Array<{ _id: string; title: string; message: string; isRead: boolean }>
  >([
    {
      _id: 'demo-n1',
      title: 'Order #CN-4812 accepted',
      message: 'Urban Loom accepted Denim Jacket — Ready for dispatch',
      isRead: false,
    },
  ]);

  useEffect(() => {
    api('/admin/notifications')
      .then((res: any) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setNotifications(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          cart<span>nova</span>
          <small>ADMIN CONSOLE</small>
        </div>
        {nav.map(([x, Icon]) => (
          <button
            type="button"
            key={x}
            className={tab === x ? 'active' : ''}
            onClick={() => setTab(x)}
          >
            <Icon size={18} />
            {x}
          </button>
        ))}
      </aside>
      <main className="admin-content">
        <header className="admin-topbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search orders, products or vendors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="admin-user" style={{ position: 'relative' }}>
            <button
              type="button"
              className="table-filter"
              onClick={() => setNotifOpen((o) => !o)}
              title="Notifications"
            >
              <Bell size={17} /> {unreadCount > 0 ? `(${unreadCount})` : ''}
            </button>
            {notifOpen && (
              <div
                className="admin-panel"
                style={{
                  position: 'absolute',
                  top: 46,
                  right: 0,
                  width: 320,
                  zIndex: 30,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                }}
              >
                <div className="panel-head" style={{ marginBottom: 8 }}>
                  <b>Notifications</b>
                  <button
                    type="button"
                    className="table-filter"
                    onClick={() => setNotifOpen(false)}
                  >
                    Close
                  </button>
                </div>
                {notifications.map((n) => (
                  <div
                    key={n._id}
                    style={{
                      padding: '8px 0',
                      borderTop: '1px solid #edf0f5',
                      fontSize: 12,
                    }}
                  >
                    <b>{n.title}</b>
                    <p style={{ margin: '4px 0 0', color: '#7b8398' }}>{n.message}</p>
                  </div>
                ))}
              </div>
            )}
            <span className="avatar">CA</span>
            <div>
              <b>CartNova Admin</b>
              <small>Administrator</small>
            </div>
          </div>
        </header>
        <div className="admin-heading">
          <div>
            <small className="admin-kicker">TUESDAY, 29 DECEMBER 2026</small>
            <h1>{tab}</h1>
            <p>
              {tab === 'Dashboard'
                ? 'Here is what is happening across CartNova today.'
                : `Manage your ${tab.toLowerCase()} and keep the marketplace running smoothly.`}
            </p>
          </div>
        </div>

        {tab === 'Dashboard' && <Dashboard />}
        {tab === 'Orders' && <Orders query={search} />}
        {tab === 'Products' && <Products query={search} />}
        {tab === 'Vendors' && <Vendors query={search} />}
        {tab === 'Customers' && <Customers query={search} />}
        {tab === 'Categories' && <Categories />}
        {tab === 'Inventory' && <Inventory />}
        {tab === 'Payments' && <Payments />}
        {tab === 'Settlements' && <Settlements />}
        {tab === 'Returns' && <Returns />}
        {tab === 'Coupons' && <Coupons />}
        {tab === 'Promotions' && <Promotions />}
        {tab === 'Banners' && <Banners />}
        {tab === 'Reviews' && <Reviews />}
        {tab === 'Support' && <SupportTickets />}
        {tab === 'Analytics' && <Analytics />}
        {tab === 'Reports' && <Reports />}
        {tab === 'Settings' && <Settings />}
      </main>
    </div>
  );
}
