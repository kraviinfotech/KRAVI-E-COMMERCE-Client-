const PROMOTIONS = [
  { name: 'New User Welcome Offer', channel: 'Header Banner + Checkout', rule: '10% OFF via CNNEW10', status: 'Live' },
  { name: 'Free Delivery Tier', channel: 'Cart & Checkout', rule: 'Free delivery above ₹999', status: 'Live' },
];

export default function Promotions() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Promotions</h2>
          <p>Active storefront offers and delivery rules</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Campaign</th>
            <th>Channel</th>
            <th>Rule</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {PROMOTIONS.map((p) => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td>{p.channel}</td>
              <td>{p.rule}</td>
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
