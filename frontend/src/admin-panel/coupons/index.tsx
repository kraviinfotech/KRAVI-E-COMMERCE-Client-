import { useState } from 'react';

const INITIAL_COUPONS = [
  { code: 'CNNEW10', discount: '10% OFF', minOrder: '₹999', active: true },
  { code: 'FESTIVE15', discount: '15% OFF', minOrder: '₹2,499', active: false },
];

export default function Coupons() {
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);

  const toggle = (code: string) => {
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c)));
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Coupons &amp; discount codes</h2>
          <p>Manage checkout promo codes like CNNEW10</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Discount</th>
            <th>Min Order</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {coupons.map((c) => (
            <tr key={c.code}>
              <td>
                <b>{c.code}</b>
              </td>
              <td>{c.discount}</td>
              <td>{c.minOrder}</td>
              <td>
                <span className="status">{c.active ? 'Active' : 'Paused'}</span>
              </td>
              <td>
                <button type="button" className="table-filter" onClick={() => toggle(c.code)}>
                  {c.active ? 'Pause' : 'Enable'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
