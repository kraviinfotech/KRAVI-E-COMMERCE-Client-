import { useState } from 'react';

const INITIAL_TICKETS = [
  { id: 'TKT-302', user: 'Aarav Mehta', subject: 'Order #CN-4812 delivery ETA', status: 'Open' },
  { id: 'TKT-298', user: 'Isha Kapoor', subject: 'Coupon CNNEW10 inquiry', status: 'Resolved' },
];

export default function SupportTickets() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const resolve = (id: string) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'Resolved' } : t)));
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Support tickets</h2>
          <p>Customer help-center messages and escalations</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Customer</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.user}</td>
              <td>{t.subject}</td>
              <td>
                <span className="status">{t.status}</span>
              </td>
              <td>
                {t.status !== 'Resolved' ? (
                  <button type="button" className="table-filter" onClick={() => resolve(t.id)}>
                    Mark Resolved
                  </button>
                ) : (
                  <small>Closed</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
