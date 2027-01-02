import type { VendorProductItem } from '../products';

export default function VendorInventory({ products }: { products: VendorProductItem[] }) {
  return (
    <section className="vendor-panel">
      <div className="panel-head">
        <div>
          <h2>Inventory</h2>
          <p>Stock levels across your store catalog</p>
        </div>
      </div>
      {products.map((p, idx) => (
        <div className="recent-order" key={`${p.name}-${idx}`}>
          <b>{p.name}</b>
          <span>{p.stock <= 10 ? 'Low stock' : `${p.stock} in stock`}</span>
          <small>{p.category}</small>
        </div>
      ))}
    </section>
  );
}
