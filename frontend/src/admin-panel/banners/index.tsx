import { useState } from 'react';

const INITIAL_BANNERS = [
  { id: 'b-1', title: 'Upgrade Your Lifestyle', slot: 'Hero Slide 1', active: true },
  { id: 'b-2', title: 'Tech & Audio Edit', slot: 'Hero Slide 2', active: true },
  { id: 'b-3', title: 'New User 10% OFF (CNNEW10)', slot: 'Top Promo Strip', active: true },
];

export default function Banners() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);

  const toggle = (id: string) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));
  };

  return (
    <section className="admin-panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Storefront banners</h2>
          <p>Manage hero slides and promotional strips</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Placement</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {banners.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.slot}</td>
              <td>
                <span className="status">{b.active ? 'Active' : 'Hidden'}</span>
              </td>
              <td>
                <button type="button" className="table-filter" onClick={() => toggle(b.id)}>
                  {b.active ? 'Hide' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
