export interface VendorProductItem {
  name: string;
  brand?: string;
  category: string;
  price: string;
  mrp?: string;
  stock: number;
  image: string;
  description?: string;
}

export default function VendorProducts({ products }: { products: VendorProductItem[] }) {
  return (
    <section className="vendor-panel">
      <div className="panel-head">
        <div>
          <h2>My products</h2>
          <p>{products.length} products listed</p>
        </div>
      </div>
      <div className="vendor-product-grid">
        {products.map((p, idx) => (
          <article className="vendor-product" key={`${p.name}-${idx}`}>
            <img src={p.image} alt={p.name} />
            <div>
              <small>
                {p.brand || 'My Store'} · {p.category}
              </small>
              <h3>{p.name}</h3>
              <b>{p.price}</b>
              <p>{p.description || 'Product details and description'}</p>
              <span>{p.stock} in stock</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
