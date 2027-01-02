import { useState } from 'react';

interface VendorOrderSummary {
  id: string;
  product: string;
  customer: string;
  amount: string;
  date: string;
  status: 'Received' | 'Accepted' | 'Shipped' | 'Delivered';
}

interface VendorRow {
  id: string;
  name: string;
  owner: string;
  mobile: string;
  email: string;
  city: string;
  category: string;
  products: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  sales: string;
  joinedDate: string;
  status: 'Active' | 'Review' | 'Suspended';
  recentOrders: VendorOrderSummary[];
}

const INITIAL_VENDORS: VendorRow[] = [
  {
    id: 'v-urban',
    name: 'Urban Loom',
    owner: 'Rohan Sharma',
    mobile: '9876543211',
    email: 'urbanloom@cartnova.in',
    city: 'Mumbai, MH',
    category: 'Fashion',
    products: 42,
    totalOrders: 318,
    pendingOrders: 14,
    deliveredOrders: 296,
    sales: '₹8,42,900',
    joinedDate: '2026-01-12',
    status: 'Active',
    recentOrders: [
      {
        id: '#CN-4812',
        product: "Men's Classic Denim Jacket",
        customer: 'Aarav Mehta',
        amount: '₹1,799',
        date: '2026-12-29',
        status: 'Received',
      },
      {
        id: '#CN-4790',
        product: "Men's Cotton Oxford Shirt",
        customer: 'Kabir Verma',
        amount: '₹1,199',
        date: '2026-12-27',
        status: 'Delivered',
      },
    ],
  },
  {
    id: 'v-nova',
    name: 'Nova Tech',
    owner: 'Amit Verma',
    mobile: '9876543213',
    email: 'novatech@cartnova.in',
    city: 'Bengaluru, KA',
    category: 'Electronics',
    products: 28,
    totalOrders: 245,
    pendingOrders: 9,
    deliveredOrders: 230,
    sales: '₹6,18,400',
    joinedDate: '2026-03-18',
    status: 'Active',
    recentOrders: [
      {
        id: '#CN-4755',
        product: 'Wireless Headphones',
        customer: 'Rohan Shah',
        amount: '₹2,499',
        date: '2026-12-28',
        status: 'Shipped',
      },
    ],
  },
  {
    id: 'v-mitti',
    name: 'Mitti & Co.',
    owner: 'Suresh Nair',
    mobile: '9876543217',
    email: 'mittico@cartnova.in',
    city: 'Jaipur, RJ',
    category: 'Home & Kitchen',
    products: 19,
    totalOrders: 112,
    pendingOrders: 5,
    deliveredOrders: 104,
    sales: '₹2,84,920',
    joinedDate: '2026-12-27',
    status: 'Review',
    recentOrders: [
      {
        id: '#CN-4798',
        product: 'Ceramic Calm Mug Set',
        customer: 'Isha Kapoor',
        amount: '₹649',
        date: '2026-12-26',
        status: 'Delivered',
      },
    ],
  },
];

export default function Vendors({ query = '' }: { query?: string }) {
  const [vendors, setVendors] = useState<VendorRow[]>(INITIAL_VENDORS);
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const [nameFilter, setNameFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const topQuery = query.trim().toLowerCase();
  const localName = nameFilter.trim().toLowerCase();

  const visible = vendors.filter((v) => {
    const matchesTop =
      !topQuery ||
      v.name.toLowerCase().includes(topQuery) ||
      v.owner.toLowerCase().includes(topQuery) ||
      v.category.toLowerCase().includes(topQuery);
    const matchesName =
      !localName ||
      v.name.toLowerCase().includes(localName) ||
      v.owner.toLowerCase().includes(localName);
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    const matchesFrom = !fromDate || v.joinedDate >= fromDate;
    const matchesTo = !toDate || v.joinedDate <= toDate;
    return matchesTop && matchesName && matchesStatus && matchesFrom && matchesTo;
  });

  const hasFilters = Boolean(nameFilter || fromDate || toDate || statusFilter !== 'All');

  const clearFilters = () => {
    setNameFilter('');
    setFromDate('');
    setToDate('');
    setStatusFilter('All');
  };

  const cycleStatus = (id: string) => {
    setVendors((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, status: v.status === 'Active' ? 'Suspended' : 'Active' } : v,
      ),
    );
  };

  const selectedVendor = vendors.find((v) => v.id === selectedVendorId) || null;

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <section className="admin-panel table-panel">
        <div className="panel-head" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2>Vendor directory</h2>
            <p>{visible.length} vendors found</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <input
              type="text"
              className="table-filter"
              placeholder="Search by vendor name..."
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
            />
            <input
              type="date"
              className="table-filter"
              title="From date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
            <input
              type="date"
              className="table-filter"
              title="To date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
            <select
              className="table-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All vendors</option>
              <option value="Active">Active</option>
              <option value="Review">In Review</option>
              <option value="Suspended">Suspended</option>
            </select>
            {hasFilters && (
              <button type="button" className="table-filter" onClick={clearFilters}>
                Clear
              </button>
            )}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Vendor &amp; Owner</th>
              <th>Contact</th>
              <th>Category</th>
              <th>Products</th>
              <th>Orders Received</th>
              <th>Sales</th>
              <th>Joined Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((v) => (
              <tr key={v.id}>
                <td>
                  <b>{v.name}</b>
                  <br />
                  <small style={{ color: '#7b8398' }}>{v.owner} · {v.city}</small>
                </td>
                <td>
                  {v.mobile}
                  <br />
                  <small style={{ color: '#7b8398' }}>{v.email}</small>
                </td>
                <td>{v.category}</td>
                <td>{v.products}</td>
                <td>
                  <b>{v.totalOrders}</b>
                  <br />
                  <small style={{ color: '#7b8398' }}>
                    {v.pendingOrders} pending · {v.deliveredOrders} delivered
                  </small>
                </td>
                <td>{v.sales}</td>
                <td>{v.joinedDate}</td>
                <td>
                  <span className="status">{v.status}</span>
                </td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="table-filter"
                    onClick={() =>
                      setSelectedVendorId((curr) => (curr === v.id ? null : v.id))
                    }
                  >
                    {selectedVendorId === v.id ? 'Hide' : 'Details'}
                  </button>
                  <button
                    type="button"
                    className="table-filter"
                    onClick={() => cycleStatus(v.id)}
                  >
                    {v.status === 'Active' ? 'Suspend' : 'Approve'}
                  </button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', color: '#7b8398' }}>
                  No vendors match the selected name or date filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {selectedVendor && (
        <section className="admin-panel">
          <div className="panel-head">
            <div>
              <h2>{selectedVendor.name} — Full Details</h2>
              <p>
                Owner: {selectedVendor.owner} · Mobile: {selectedVendor.mobile} · Email:{' '}
                {selectedVendor.email} · Location: {selectedVendor.city}
              </p>
            </div>
            <button
              type="button"
              className="table-filter"
              onClick={() => setSelectedVendorId(null)}
            >
              Close
            </button>
          </div>

          <div className="admin-stats" style={{ marginBottom: 18 }}>
            <div className="admin-stat">
              <small>Total Orders Received</small>
              <h2>{selectedVendor.totalOrders}</h2>
              <span>{selectedVendor.pendingOrders} pending</span>
            </div>
            <div className="admin-stat">
              <small>Delivered Orders</small>
              <h2>{selectedVendor.deliveredOrders}</h2>
              <span>Completed</span>
            </div>
            <div className="admin-stat">
              <small>Listed Products</small>
              <h2>{selectedVendor.products}</h2>
              <span>{selectedVendor.category}</span>
            </div>
            <div className="admin-stat">
              <small>Total Sales</small>
              <h2>{selectedVendor.sales}</h2>
              <span>Joined {selectedVendor.joinedDate}</span>
            </div>
          </div>

          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Recent Orders for {selectedVendor.name}</h3>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {selectedVendor.recentOrders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.product}</td>
                  <td>{o.customer}</td>
                  <td>{o.amount}</td>
                  <td>{o.date}</td>
                  <td>
                    <span className="status">{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
