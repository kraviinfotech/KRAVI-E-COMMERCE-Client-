import { useState, type FormEvent } from 'react';

export interface AdminProductPayload {
  name: string;
  vendor: string;
  category: string;
  price: string;
  stock: number;
}

export default function AddProduct({
  onAdd,
  onCancel,
}: {
  onAdd?: (product: AdminProductPayload) => void;
  onCancel?: () => void;
}) {
  const [name, setName] = useState('');
  const [vendor, setVendor] = useState('Urban Loom');
  const [category, setCategory] = useState('Fashion');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('25');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) {
      setError('Product name and price are required.');
      return;
    }
    setError('');
    onAdd?.({
      name: name.trim(),
      vendor: vendor.trim() || 'CartNova Select',
      category,
      price: `₹${Number(price).toLocaleString('en-IN')}`,
      stock: Number(stock || 0),
    });
    setName('');
    setPrice('');
  };

  return (
    <form className="admin-panel" onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 620 }}>
      <div className="panel-head">
        <div>
          <h2>Add new product</h2>
          <p>Create a product listing for the marketplace</p>
        </div>
      </div>
      <input
        className="table-filter"
        placeholder="Product name *"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <input
          className="table-filter"
          placeholder="Vendor name"
          value={vendor}
          onChange={(e) => setVendor(e.target.value)}
        />
        <select className="table-filter" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Fashion">Fashion</option>
          <option value="Electronics">Electronics</option>
          <option value="Home & Kitchen">Home & Kitchen</option>
          <option value="Beauty & Personal Care">Beauty & Personal Care</option>
        </select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <input
          type="number"
          className="table-filter"
          placeholder="Selling price (₹) *"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          className="table-filter"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
      </div>
      {error && <small style={{ color: '#b91c1c' }}>{error}</small>}
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="admin-primary">
          Save product
        </button>
        {onCancel && (
          <button type="button" className="table-filter" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
