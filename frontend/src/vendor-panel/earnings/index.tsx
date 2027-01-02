export default function VendorEarnings() {
  return (
    <section className="vendor-panel">
      <div className="panel-head">
        <div>
          <h2>Earnings</h2>
          <p>Monthly revenue and payout overview</p>
        </div>
      </div>
      <div className="vendor-stats">
        <div>
          <small>Earned this month</small>
          <h2>₹2,84,920</h2>
          <span>+14.2% vs last month</span>
        </div>
        <div>
          <small>Pending payout</small>
          <h2>₹42,180</h2>
          <span>Next settlement Friday</span>
        </div>
      </div>
    </section>
  );
}
