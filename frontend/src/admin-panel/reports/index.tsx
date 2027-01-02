export default function Reports() {
  const metrics = [
    ['Gross Merchandise Value', '₹18,49,200', '+12.8% vs last month'],
    ['Average Order Value', '₹1,440', '+4.2% vs last month'],
    ['Order Fulfilment Rate', '96.4%', '+1.5% vs last month'],
    ['Return Rate', '2.1%', '-0.4% vs last month'],
  ];

  const categoryShares = [
    { name: 'Fashion', share: '38%', height: 82 },
    { name: 'Electronics', share: '29%', height: 68 },
    { name: 'Beauty', share: '16%', height: 48 },
    { name: 'Home', share: '11%', height: 36 },
    { name: 'Grocery', share: '6%', height: 24 },
  ];

  return (
    <>
      <section className="admin-stats">
        {metrics.map(([label, value, note]) => (
          <div className="admin-stat" key={label}>
            <small>{label}</small>
            <h2>{value}</h2>
            <span>{note}</span>
          </div>
        ))}
      </section>
      <section className="admin-grid">
        <div className="admin-panel sales-panel">
          <h2>Category revenue share</h2>
          <p>Top performing marketplace categories this month</p>
          <div className="sales-bars">
            {categoryShares.map((c) => (
              <div key={c.name} title={`${c.name}: ${c.share}`}>
                <span style={{ height: `${c.height}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="admin-panel">
          <h2>Category breakdown</h2>
          {categoryShares.map((c) => (
            <p className="activity" key={c.name}>
              ●　{c.name}
              <small>{c.share} of total revenue</small>
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
