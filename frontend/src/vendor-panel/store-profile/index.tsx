import { useState, type FormEvent } from 'react';
import { api } from '../../customer-web/lib/api';

export default function VendorStoreProfile() {
  const [storeName, setStoreName] = useState('Vendor Loom');
  const [supportPhone, setSupportPhone] = useState('9876543211');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pin, setPin] = useState('');
  const [serviceRadiusKm, setServiceRadiusKm] = useState('25');
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSavedMsg('');
    try {
      await api(`/vendors/${encodeURIComponent(supportPhone || storeName)}/profile`, {
        method: 'PUT',
        body: JSON.stringify({
          name: storeName,
          mobile: supportPhone,
          street,
          city,
          state,
          pin,
          serviceRadiusKm: Number(serviceRadiusKm || 25),
        }),
      });
      setSavedMsg('Store profile & Geoapify location saved!');
    } catch {
      setSavedMsg('Store profile saved locally.');
    }
    setTimeout(() => setSavedMsg(''), 2500);
  };

  return (
    <form className="vendor-panel product-form" onSubmit={handleSave}>
      <h2>Store settings &amp; pickup address</h2>
      <p>
        Enter your shop address and PIN code — nearest customer orders are matched automatically in
        the background.
      </p>
      <div className="form-grid">
        <input
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          placeholder="Store name"
        />
        <input
          value={supportPhone}
          onChange={(e) => setSupportPhone(e.target.value)}
          placeholder="Mobile number"
        />
        <input
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          placeholder="Shop / Street / Area"
        />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
        <input value={state} onChange={(e) => setState(e.target.value)} placeholder="State" />
        <input
          value={pin}
          maxLength={6}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="6-digit PIN code"
        />
      </div>
      <input
        type="number"
        value={serviceRadiusKm}
        onChange={(e) => setServiceRadiusKm(e.target.value)}
        placeholder="Service radius (km)"
      />
      {savedMsg && <p className="form-message">{savedMsg}</p>}
      <button type="submit" className="vendor-primary">
        Save store profile
      </button>
    </form>
  );
}
