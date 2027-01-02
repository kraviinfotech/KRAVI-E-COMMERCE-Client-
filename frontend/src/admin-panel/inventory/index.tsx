const STOCK_ITEMS = [
  { sku: 'VN-101', name: "Men's Classic Denim Jacket", vendor: 'Urban Loom', stock: 48 },
  { sku: 'VN-204', name: 'Wireless Headphones', vendor: 'Nova Tech', stock: 6 },
  { sku: 'VN-318', name: 'Digital Air Fryer 4.5L', vendor: 'HomeCraft', stock: 4 },
];

export default function Inventory() {
  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Inventory monitor</h2>
          <p>Track stock levels and low-stock alerts across vendors</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Product</th>
            <th>Vendor</th>
            <th>Stock</th>
            <th>Health</th>
          </tr>
        </thead>
        <tbody>
          {STOCK_ITEMS.map((item) => (
            <tr key={item.sku}>
              <td>{item.sku}</td>
              <td>{item.name}</td>
              <td>{item.vendor}</td>
              <td>{item.stock}</td>
              <td>
                <span className="status">{item.stock <= 10 ? 'Low Stock' : 'Healthy'}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
