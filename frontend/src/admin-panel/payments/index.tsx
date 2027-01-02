const PAYMENTS = [
  { id: 'pay_9012', order: '#CN-4812', method: 'UPI (GPay)', amount: '₹1,299', status: 'Captured' },
  { id: 'pay_9008', order: '#CN-4798', method: 'Card', amount: '₹649', status: 'Captured' },
  { id: 'pay_8994', order: '#CN-4755', method: 'COD', amount: '₹2,499', status: 'Pending' },
];

export default function Payments() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Payments &amp; transactions</h2>
          <p>Razorpay, UPI, Card and COD payment ledger</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Order</th>
            <th>Method</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {PAYMENTS.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.order}</td>
              <td>{p.method}</td>
              <td>{p.amount}</td>
              <td>
                <span className="status">{p.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
