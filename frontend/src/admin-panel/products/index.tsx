import { useState } from 'react';
import AllProducts, { type AdminProductItem } from './all-products';
import AddProduct from './add-product';
import EditProduct from './edit-product';

const INITIAL_PRODUCTS: AdminProductItem[] = [
  {
    name: 'Classic Cotton Shirt',
    vendor: 'Urban Loom',
    category: 'Fashion',
    price: '₹1,299',
    stock: 84,
    status: 'Active',
  },
  {
    name: 'Wireless Headphones',
    vendor: 'Nova Tech',
    category: 'Electronics',
    price: '₹2,499',
    stock: 18,
    status: 'Active',
  },
  {
    name: 'Ceramic Calm Mug Set',
    vendor: 'Mitti & Co.',
    category: 'Home & Kitchen',
    price: '₹649',
    stock: 36,
    status: 'Pending',
  },
];

export default function Products({ query = '' }: { query?: string }) {
  const [products, setProducts] = useState<AdminProductItem[]>(INITIAL_PRODUCTS);
  const [catFilter, setCatFilter] = useState('All');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<AdminProductItem | null>(null);

  const q = query.trim().toLowerCase();
  const visible = products.filter((p) => {
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.vendor.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    const matchesCat = catFilter === 'All' || p.category === catFilter;
    return matchesQuery && matchesCat;
  });

  const toggleStatus = (name: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.name === name
          ? { ...p, status: p.status === 'Active' ? 'Pending' : 'Active' }
          : p,
      ),
    );
  };

  if (adding) {
    return (
      <AddProduct
        onAdd={(item) => {
          setProducts((prev) => [{ ...item, status: 'Active' }, ...prev]);
          setAdding(false);
        }}
        onCancel={() => setAdding(false)}
      />
    );
  }

  if (editing) {
    return (
      <EditProduct
        product={editing}
        onSave={(updated) => {
          setProducts((prev) => prev.map((p) => (p.name === updated.name ? updated : p)));
          setEditing(null);
        }}
        onCancel={() => setEditing(null)}
      />
    );
  }

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Product catalogue</h2>
          <p>{visible.length} products listed</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="table-filter"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
          >
            <option value="All">All categories</option>
            <option value="Fashion">Fashion</option>
            <option value="Electronics">Electronics</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
          </select>
          <button type="button" className="admin-primary" onClick={() => setAdding(true)}>
            + Add product
          </button>
        </div>
      </div>
      <AllProducts products={visible} onToggleStatus={toggleStatus} onEdit={setEditing} />
    </section>
  );
}
