import { useState } from 'react';

interface CustomerRow {
  name: string;
  email: string;
  orders: number;
  spent: string;
  status: 'Active' | 'Blocked';
}

const INITIAL_CUSTOMERS: CustomerRow[] = [
  { name: 'Aarav Mehta', email: 'aarav@mail.com', orders: 12, spent: '₹24,900', status: 'Active' },
  { name: 'Isha Kapoor', email: 'isha@mail.com', orders: 8, spent: '₹12,650', status: 'Active' },
  { name: 'Rohan Shah', email: 'rohan@mail.com', orders: 5, spent: '₹8,490', status: 'Active' },
];

export default function Customers({ query = '' }: { query?: string }) {
  const [customers, setCustomers] = useState<CustomerRow[]>(INITIAL_CUSTOMERS);

  const q = query.trim().toLowerCase();
  const visible = customers.filter(
    (c) =>
      !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q),
  );

  const toggleBlock = (email: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.email === email
          ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' }
          : c,
      ),
    );
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Customer directory</h2>
          <p>{visible.length} customers registered</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Email</th>
            <th>Orders</th>
            <th>Spent</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((c) => (
            <tr key={c.email}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.orders}</td>
              <td>{c.spent}</td>
              <td>
                <span className="status">{c.status}</span>
              </td>
              <td>
                <button
                  type="button"
                  className="table-filter"
                  onClick={() => toggleBlock(c.email)}
                >
                  {c.status === 'Active' ? 'Block' : 'Unblock'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
