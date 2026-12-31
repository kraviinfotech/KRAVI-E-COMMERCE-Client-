import React, { useState } from 'react';
import { Check, MapPin, CreditCard, ArrowRight } from 'lucide-react';
import { placeCustomerOrder } from '../store/marketplaceStore';

export default function Checkout({ cart = [], user, setView, onOrderPlaced }) {
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    pin: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('UPI / Cards / Net Banking');
  const [error, setError] = useState('');
  const [placedOrders, setPlacedOrders] = useState(null);

  const subtotal = cart.reduce((sum, p) => sum + (Number(p[2]) || 0), 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!cart.length) {
      setError('Your cart is empty. Add items before placing an order.');
      return;
    }
    if (!address.fullName.trim() || !address.street.trim() || !address.city.trim() || !address.pin.trim()) {
      setError('Please fill in your complete delivery address.');
      return;
    }
    setError('');
    const created = placeCustomerOrder({
      cart,
      customer: user,
      address,
      paymentMethod,
    });
    setPlacedOrders(created);
    onOrderPlaced?.();
  };

  if (placedOrders) {
    return (
      <main className="success">
        <div>
          <Check size={48} />
          <h2>Order placed successfully!</h2>
          <p className="muted">
            {placedOrders.length} item(s) sent to the vendor and visible in your Account orders.
          </p>
          <p>
            <b>Order ID:</b> {placedOrders[0]?.id}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
            <button type="button" className="hero-cta" onClick={() => setView('account')}>
              Track Order <ArrowRight size={15} />
            </button>
            <button type="button" className="outline" style={{ marginTop: 0 }} onClick={() => setView('home')}>
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <p className="eyebrow">SECURE CHECKOUT</p>
      <h1>Complete your order</h1>
      <form className="checkout-grid" onSubmit={handlePlaceOrder}>
        <section>
          <div className="checkout-card">
            <h3>
              <MapPin size={18} /> Delivery address
            </h3>
            <input
              placeholder="Full name"
              value={address.fullName}
              onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
            />
            <input
              placeholder="House / flat / street address"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
            />
            <div className="twins">
              <input
                placeholder="City"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
              />
              <input
                placeholder="PIN code"
                value={address.pin}
                onChange={(e) => setAddress({ ...address, pin: e.target.value })}
              />
            </div>
          </div>

          <div className="checkout-card">
            <h3>
              <CreditCard size={18} /> Payment method
            </h3>
            <label>
              <input
                type="radio"
                name="pay"
                checked={paymentMethod === 'UPI / Cards / Net Banking'}
                onChange={() => setPaymentMethod('UPI / Cards / Net Banking')}
              />{' '}
              UPI / Cards / Net Banking
            </label>
            <label>
              <input
                type="radio"
                name="pay"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={() => setPaymentMethod('Cash on Delivery')}
              />{' '}
              Cash on Delivery
            </label>
          </div>
          {error && <p className="login-error">{error}</p>}
        </section>

        <aside className="summary">
          <h3>Order summary ({cart.length} items)</h3>
          {cart.map((item, idx) => (
            <p key={idx} style={{ gap: 10 }}>
              <span>{item[0]}</span>
              <b>₹{Number(item[2]).toLocaleString()}</b>
            </p>
          ))}
          <p>
            Subtotal <b>₹{subtotal.toLocaleString()}</b>
          </p>
          <p>
            Delivery <b className="green">FREE</b>
          </p>
          <hr />
          <h3>
            Total <b>₹{subtotal.toLocaleString()}</b>
          </h3>
          <button type="submit" className="primary wide">
            Place order <Check size={16} />
          </button>
        </aside>
      </form>
    </main>
  );
}
