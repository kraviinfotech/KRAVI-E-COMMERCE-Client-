import { useState } from 'react';

const INITIAL_RETURNS = [
  { id: 'RET-104', order: '#CN-4721', reason: 'Size mismatch', amount: '₹1,199', status: 'Requested' },
  { id: 'RET-101', order: '#CN-4690', reason: 'Damaged box', amount: '₹649', status: 'Approved' },
];

export default function Returns() {
  const [returns, setReturns] = useState(INITIAL_RETURNS);

  const approve = (id: string) => {
    setReturns((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'Approved' } : r)));
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Returns &amp; refunds</h2>
          <p>7-day return window approvals and refund tracking</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Return ID</th>
            <th>Order</th>
            <th>Reason</th>
            <th>Refund</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {returns.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.order}</td>
              <td>{r.reason}</td>
              <td>{r.amount}</td>
              <td>
                <span className="status">{r.status}</span>
              </td>
              <td>
                {r.status !== 'Approved' ? (
                  <button type="button" className="table-filter" onClick={() => approve(r.id)}>
                    Approve
                  </button>
                ) : (
                  <small>Processed</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
