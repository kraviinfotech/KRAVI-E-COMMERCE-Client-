export interface AdminProductItem {
  name: string;
  vendor: string;
  category: string;
  price: string;
  stock: number;
  status: 'Active' | 'Pending';
}

export default function AllProducts({
  products,
  onToggleStatus,
  onEdit,
}: {
  products: AdminProductItem[];
  onToggleStatus: (name: string) => void;
  onEdit?: (product: AdminProductItem) => void;
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Vendor</th>
          <th>Category</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.name}>
            <td>{p.name}</td>
            <td>{p.vendor}</td>
            <td>{p.category}</td>
            <td>{p.price}</td>
            <td>{p.stock}</td>
            <td>
              <span className="status">{p.status}</span>
            </td>
            <td style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="table-filter" onClick={() => onToggleStatus(p.name)}>
                {p.status === 'Active' ? 'Set Pending' : 'Approve'}
              </button>
              {onEdit && (
                <button type="button" className="table-filter" onClick={() => onEdit(p)}>
                  Edit
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
