const SETTLEMENTS = [
  { id: 'STL-882', vendor: 'Urban Loom', gross: '₹84,200', fee: '₹8,420', net: '₹75,780', status: 'Settled' },
  { id: 'STL-883', vendor: 'Nova Tech', gross: '₹61,800', fee: '₹6,180', net: '₹55,620', status: 'Scheduled' },
];

export default function Settlements() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Vendor settlements</h2>
          <p>Commission deductions and vendor payout batches</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Batch ID</th>
            <th>Vendor</th>
            <th>Gross</th>
            <th>Commission</th>
            <th>Net Payout</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {SETTLEMENTS.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.vendor}</td>
              <td>{s.gross}</td>
              <td>{s.fee}</td>
              <td>
                <b>{s.net}</b>
              </td>
              <td>
                <span className="status">{s.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
