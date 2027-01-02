export default function Dashboard() {
  const stats = [
    ['Total sales', '₹18,49,200', '+12.8%'],
    ['Total orders', '1,284', '+8.4%'],
    ['Customers', '9,420', '+16.2%'],
    ['Active vendors', '86', '+4.6%'],
  ];

  const activities = [
    'New vendor application approved (Urban Loom)',
    'Order #CN-4812 received from Aarav Mehta',
    'Product stock is running low on Wireless Headphones',
    'Payout ₹2,84,920 settled to verified vendors',
  ];

  return (
    <>
      <section className="admin-stats">
        {stats.map(([label, value, delta]) => (
          <div className="admin-stat" key={label}>
            <small>{label}</small>
            <h2>{value}</h2>
            <span>{delta} this month</span>
          </div>
        ))}
      </section>
      <section className="admin-grid">
        <div className="admin-panel sales-panel">
          <h2>Sales overview</h2>
          <p>Revenue performance over the last 7 months</p>
          <div className="sales-bars">
            {[48, 62, 55, 78, 68, 91, 76].map((h, idx) => (
              <div key={idx}>
                <span style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="admin-panel">
          <h2>Recent activity</h2>
          {activities.map((item) => (
            <p className="activity" key={item}>
              ●　{item}
              <small>Today</small>
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
