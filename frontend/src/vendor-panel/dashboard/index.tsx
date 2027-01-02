export interface VendorDashboardProps {
  productCount: number;
  orders: Array<{ id: string; product: string; status: string }>;
}

export default function VendorDashboard({ productCount, orders }: VendorDashboardProps) {
  const stats = [
    ['Your sales', '₹2,84,920'],
    ['Orders received', orders.length],
    ['Products', productCount],
    ['Pending orders', orders.filter((o) => o.status === 'Received').length],
  ];

  return (
    <>
      <section className="vendor-stats">
        {stats.map(([label, value]) => (
          <div key={String(label)}>
            <small>{label}</small>
            <h2>{value}</h2>
            <span>Updated just now</span>
          </div>
        ))}
      </section>
      <section className="vendor-grid">
        <div className="vendor-panel sales-panel">
          <h2>Sales overview</h2>
          <p>Store performance over the last 7 months</p>
          <div className="vendor-bars">
            {[45, 62, 48, 76, 58, 88, 70].map((h, idx) => (
              <i key={idx} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="vendor-panel">
          <h2>Recent orders</h2>
          {orders.map((o) => (
            <div className="recent-order" key={o.id}>
              <b>{o.id}</b>
              <span>{o.status}</span>
              <small>{o.product}</small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
