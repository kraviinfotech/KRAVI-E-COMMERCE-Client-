'use client';

import { useState, type FormEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Package,
  Store,
  Plus,
  Truck,
  BarChart3,
  Wallet,
  Settings,
  Search,
  Bell,
  RotateCcw,
  FileBarChart2,
  Receipt,
} from 'lucide-react';
import VendorDashboard from './dashboard';
import VendorProducts, { type VendorProductItem } from './products';
import VendorOrders, { type VendorOrderItem } from './orders';
import VendorInventory from './inventory';
import VendorEarnings from './earnings';
import VendorReports from './reports';
import VendorReturns from './returns';
import VendorSettlements from './settlements';
import VendorShipments from './shipments';
import VendorStoreProfile from './store-profile';

type VendorTab =
  | 'dashboard'
  | 'products'
  | 'add'
  | 'orders'
  | 'shipments'
  | 'returns'
  | 'inventory'
  | 'earnings'
  | 'settlements'
  | 'reports'
  | 'settings';

interface ProductFormState {
  name?: string;
  brand?: string;
  category?: string;
  price?: string;
  mrp?: string;
  stock?: string;
  image?: string;
  description?: string;
}

const cats = [
  'Fashion',
  'Footwear',
  'Electronics',
  'Beauty & Personal Care',
  'Grocery & Essentials',
  'Home & Kitchen',
  'Accessories',
];

const initialOrders: VendorOrderItem[] = [
  {
    id: 'CN-2026-4812',
    product: 'Classic Cotton Shirt',
    customer: 'Aarav Mehta',
    amount: '₹1,299',
    status: 'Received',
    date: '29 Dec 2026',
  },
];

const initialProducts: VendorProductItem[] = [
  {
    name: 'Classic Cotton Shirt',
    category: 'Fashion',
    price: '₹1,299',
    stock: 84,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700',
  },
];

const nav: Array<[VendorTab, string, LucideIcon]> = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['products', 'My products', Store],
  ['add', 'Add product', Plus],
  ['orders', 'Orders received', Package],
  ['shipments', 'Shipments', Truck],
  ['returns', 'Returns', RotateCcw],
  ['inventory', 'Inventory', BarChart3],
  ['earnings', 'Earnings', Wallet],
  ['settlements', 'Settlements', Receipt],
  ['reports', 'Reports', FileBarChart2],
  ['settings', 'Store settings', Settings],
];

export default function Vendor() {
  const [tab, setTab] = useState<VendorTab>('dashboard');
  const [form, setForm] = useState<ProductFormState>({});
  const [list, setList] = useState<VendorProductItem[]>(initialProducts);
  const [orderList, setOrderList] = useState<VendorOrderItem[]>(initialOrders);
  const [msg, setMsg] = useState('');

  const change = (k: keyof ProductFormState, v: string) => setForm({ ...form, [k]: v });

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.description) {
      return setMsg('Complete all required fields');
    }
    setList([
      ...list,
      {
        name: form.name,
        brand: form.brand,
        category: form.category,
        price: `₹${form.price}`,
        mrp: form.mrp,
        stock: Number(form.stock || 0),
        image: form.image || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700',
        description: form.description,
      },
    ]);
    setForm({});
    setMsg('Product published successfully');
    setTab('products');
  };

  const update = (i: number, status: string) =>
    setOrderList(
      orderList.map((o, n) =>
        n === i
          ? {
              ...o,
              status,
              ...(status === 'Shipped'
                ? { started: new Date().toLocaleDateString('en-IN') }
                : {}),
            }
          : o,
      ),
    );

  const currentNavLabel = nav.find((x) => x[0] === tab)?.[1] || 'Vendor Center';

  return (
    <div className="vendor-shell">
      <aside className="vendor-sidebar">
        <div className="vendor-logo">
          cart<span>nova</span>
          <small>VENDOR CENTER</small>
        </div>
        {nav.map(([id, label, Icon]) => (
          <button
            type="button"
            key={id}
            className={tab === id ? 'active' : ''}
            onClick={() => setTab(id)}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
        <div className="vendor-support">
          Need help?
          <b>Contact support</b>
        </div>
      </aside>
      <main className="vendor-content">
        <header className="vendor-topbar">
          <div className="vendor-search">
            <Search size={18} />
            <input placeholder="Search products, orders or customers..." />
          </div>
          <div className="vendor-user">
            <Bell size={19} />
            <span>VL</span>
            <div>
              <b>Vendor Loom</b>
              <small>Verified vendor</small>
            </div>
          </div>
        </header>
        <div className="vendor-heading">
          <div>
            <small>VENDOR CENTER · 29 DECEMBER 2026</small>
            <h1>{tab === 'dashboard' ? 'Good morning, Vendor' : currentNavLabel}</h1>
            <p>Manage your store, products and customer orders from one place.</p>
          </div>
          {tab !== 'add' && (
            <button type="button" className="vendor-primary" onClick={() => setTab('add')}>
              + Add product
            </button>
          )}
        </div>
        {tab === 'dashboard' && <VendorDashboard productCount={list.length} orders={orderList} />}
        {tab === 'add' && (
          <form className="vendor-panel product-form" onSubmit={add}>
            <h2>Add new product</h2>
            <p>Complete product information helps customers buy with confidence.</p>
            <div className="form-grid">
              <input
                placeholder="Product name *"
                value={form.name || ''}
                onChange={(e) => change('name', e.target.value)}
              />
              <input
                placeholder="Brand / store name"
                value={form.brand || ''}
                onChange={(e) => change('brand', e.target.value)}
              />
              <select
                value={form.category || ''}
                onChange={(e) => change('category', e.target.value)}
              >
                <option value="">Select category *</option>
                {cats.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Selling price ₹ *"
                value={form.price || ''}
                onChange={(e) => change('price', e.target.value)}
              />
              <input
                type="number"
                placeholder="MRP ₹"
                value={form.mrp || ''}
                onChange={(e) => change('mrp', e.target.value)}
              />
              <input
                type="number"
                placeholder="Stock quantity"
                value={form.stock || ''}
                onChange={(e) => change('stock', e.target.value)}
              />
            </div>
            <input
              placeholder="Product image URL"
              value={form.image || ''}
              onChange={(e) => change('image', e.target.value)}
            />
            <textarea
              rows={6}
              placeholder="Detailed description, materials, dimensions and care instructions *"
              value={form.description || ''}
              onChange={(e) => change('description', e.target.value)}
            />
            {msg && <p className="form-message">{msg}</p>}
            <button type="submit" className="vendor-primary">
              Publish product
            </button>
          </form>
        )}
        {tab === 'products' && <VendorProducts products={list} />}
        {tab === 'orders' && <VendorOrders orders={orderList} onUpdateStatus={update} />}
        {tab === 'shipments' && <VendorShipments />}
        {tab === 'returns' && <VendorReturns />}
        {tab === 'inventory' && <VendorInventory products={list} />}
        {tab === 'earnings' && <VendorEarnings />}
        {tab === 'settlements' && <VendorSettlements />}
        {tab === 'reports' && <VendorReports />}
        {tab === 'settings' && <VendorStoreProfile />}
      </main>
    </div>
  );
}
