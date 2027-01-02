const REVIEWS = [
  { product: "Men's Denim Jacket", customer: 'Aarav M.', rating: '5 ★', comment: 'Great fit and fabric!' },
  { product: 'Wireless Headphones', customer: 'Rohan S.', rating: '4 ★', comment: 'Solid battery life.' },
];

export default function Reviews() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Customer reviews</h2>
          <p>Product ratings and buyer feedback moderation</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Customer</th>
            <th>Rating</th>
            <th>Comment</th>
          </tr>
        </thead>
        <tbody>
          {REVIEWS.map((r) => (
            <tr key={`${r.product}-${r.customer}`}>
              <td>{r.product}</td>
              <td>{r.customer}</td>
              <td>
                <span className="status">{r.rating}</span>
              </td>
              <td>{r.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
