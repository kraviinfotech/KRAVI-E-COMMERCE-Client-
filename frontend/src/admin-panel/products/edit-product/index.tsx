import { useState, type FormEvent } from 'react';
import type { AdminProductItem } from '../all-products';

export default function EditProduct({
  product,
  onSave,
  onCancel,
}: {
  product: AdminProductItem;
  onSave: (updated: AdminProductItem) => void;
  onCancel: () => void;
}) {
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(String(product.stock));
  const [status, setStatus] = useState<'Active' | 'Pending'>(product.status);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      ...product,
      price,
      stock: Number(stock || 0),
      status,
    });
  };

  return (
    <form className="admin-panel" onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
      <div className="panel-head">
        <div>
          <h2>Edit: {product.name}</h2>
          <p>{product.vendor} · {product.category}</p>
        </div>
      </div>
      <input className="table-filter" value={price} onChange={(e) => setPrice(e.target.value)} />
      <input
        type="number"
        className="table-filter"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />
      <select
        className="table-filter"
        value={status}
        onChange={(e) => setStatus(e.target.value as 'Active' | 'Pending')}
      >
        <option value="Active">Active</option>
        <option value="Pending">Pending</option>
      </select>
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="admin-primary">
          Update product
        </button>
        <button type="button" className="table-filter" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
