import { useState, type FormEvent } from 'react';

export default function Settings() {
  const [storeName, setStoreName] = useState('CartNova Marketplace');
  const [supportEmail, setSupportEmail] = useState('support@cartnova.in');
  const [supportPhone, setSupportPhone] = useState('+91 98765 43210');
  const [freeDeliveryMin, setFreeDeliveryMin] = useState('999');
  const [commissionPct, setCommissionPct] = useState('10');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <section className="admin-panel">
      <div className="panel-head">
        <div>
          <h2>Platform settings</h2>
          <p>Configure store preferences, delivery rules and notifications.</p>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        style={{ display: 'grid', gap: 14, maxWidth: 640 }}
      >
        <label style={{ display: 'grid', gap: 6, fontSize: 13 }}>
          <b>Store name</b>
          <input
            className="table-filter"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13 }}>
            <b>Support email</b>
            <input
              className="table-filter"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
            />
          </label>
          <label style={{ display: 'grid', gap: 6, fontSize: 13 }}>
            <b>Support phone</b>
            <input
              className="table-filter"
              value={supportPhone}
              onChange={(e) => setSupportPhone(e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13 }}>
            <b>Free delivery threshold (₹)</b>
            <input
              type="number"
              className="table-filter"
              value={freeDeliveryMin}
              onChange={(e) => setFreeDeliveryMin(e.target.value)}
            />
          </label>
          <label style={{ display: 'grid', gap: 6, fontSize: 13 }}>
            <b>Vendor commission (%)</b>
            <input
              type="number"
              className="table-filter"
              value={commissionPct}
              onChange={(e) => setCommissionPct(e.target.value)}
            />
          </label>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <input
            type="checkbox"
            checked={notifyEmail}
            onChange={(e) => setNotifyEmail(e.target.checked)}
          />
          Send automated email/SMS notifications on new orders
        </label>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="submit" className="admin-primary">
            Save settings
          </button>
          {saved && <span className="status">Settings saved</span>}
        </div>
      </form>
    </section>
  );
}
