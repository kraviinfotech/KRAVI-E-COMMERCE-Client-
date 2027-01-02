const CATEGORIES = [
  { name: "Men's Fashion", count: 42 },
  { name: "Women's Fashion", count: 38 },
  { name: "Kids' Wear", count: 24 },
  { name: 'Footwear', count: 31 },
  { name: 'Electronics', count: 54 },
  { name: 'Beauty & Personal Care', count: 29 },
  { name: 'Grocery & Essentials', count: 19 },
  { name: 'Home & Kitchen', count: 35 },
];

export default function Categories() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Categories</h2>
          <p>{CATEGORIES.length} active marketplace categories</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Active Products</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {CATEGORIES.map((c) => (
            <tr key={c.name}>
              <td>{c.name}</td>
              <td>{c.count}</td>
              <td>
                <span className="status">Active</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
