import { useState } from 'react';
import { ChevronRight, Truck } from 'lucide-react';
import { api } from '../../customer-web/lib/api';

interface OrderRow {
  id: string;
  product: string;
  customer: string;
  vendor?: string;
  amount: string;
  status: 'Received' | 'Accepted' | 'Shipped' | 'Delivered';
}

const INITIAL_ORDERS: OrderRow[] = [
  {
    id: '#CN-4812',
    product: 'Linen Relaxed Shirt',
    customer: 'Aarav Mehta',
    vendor: 'Urban Loom',
    amount: '₹1,299',
    status: 'Accepted',
  },
  {
    id: '#CN-4798',
    product: 'Ceramic Calm Mug Set',
    customer: 'Isha Kapoor',
    vendor: 'Mitti & Co.',
    amount: '₹649',
    status: 'Delivered',
  },
  {
    id: '#CN-4755',
    product: 'Wireless Headphones',
    customer: 'Rohan Shah',
    vendor: 'Nova Tech',
    amount: '₹2,499',
    status: 'Shipped',
  },
];

const NEXT_STATUS: Record<OrderRow['status'], OrderRow['status']> = {
  Received: 'Accepted',
  Accepted: 'Shipped',
  Shipped: 'Delivered',
  Delivered: 'Delivered',
};

export default function Orders({ query = '' }: { query?: string }) {
  const [orders, setOrders] = useState<OrderRow[]>(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const q = query.trim().toLowerCase();
  const visible = orders.filter((o) => {
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.product.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const advanceStatus = (order: OrderRow) => {
    const nextStatus = NEXT_STATUS[order.status];
    if (order.status === 'Accepted') {
      api(`/admin/orders/${encodeURIComponent(order.id)}/dispatch`, { method: 'POST' }).catch(
        () => {},
      );
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: nextStatus } : o)),
    );
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Orders</h2>
          <p>{visible.length} orders found</p>
        </div>
        <select
          className="table-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Received">Received</option>
          <option value="Accepted">Accepted (Ready to Dispatch)</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product</th>
            <th>Customer</th>
            <th>Vendor</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.product}</td>
              <td>{o.customer}</td>
              <td>{o.vendor || 'CartNova'}</td>
              <td>{o.amount}</td>
              <td>
                <span className="status">{o.status}</span>
              </td>
              <td>
                {o.status === 'Accepted' ? (
                  <button
                    type="button"
                    className="admin-primary"
                    style={{ padding: '6px 12px', fontSize: 12 }}
                    onClick={() => advanceStatus(o)}
                  >
                    <Truck size={14} /> Dispatch
                  </button>
                ) : o.status !== 'Delivered' ? (
                  <button
                    type="button"
                    className="table-filter"
                    onClick={() => advanceStatus(o)}
                  >
                    Mark {NEXT_STATUS[o.status]} <ChevronRight size={14} />
                  </button>
                ) : (
                  <small>Completed</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
