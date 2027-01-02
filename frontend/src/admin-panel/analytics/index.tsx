export default function Analytics() {
  const kpis = [
    ['Daily Active Users', '4,820', '+9.4%'],
    ['Conversion Rate', '3.8%', '+0.6%'],
    ['Cart Abandonment', '24.5%', '-2.1%'],
    ['Repeat Buyers', '41%', '+5.0%'],
  ];

  return (
    <section className="admin-panel">
      <div className="panel-head">
        <div>
          <h2>Marketplace analytics</h2>
          <p>Traffic, conversion funnel and buyer retention metrics</p>
        </div>
      </div>
      <div className="admin-stats">
        {kpis.map(([label, value, delta]) => (
          <div className="admin-stat" key={label}>
            <small>{label}</small>
            <h2>{value}</h2>
            <span>{delta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
