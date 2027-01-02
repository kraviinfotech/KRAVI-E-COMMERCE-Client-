import React, { useEffect, useState } from 'react';
import {
  Check,
  MapPin,
  CreditCard,
  ArrowRight,
  LocateFixed,
  Plus,
  Trash2,
  Tag,
  ShieldCheck,
  Truck,
  ChevronLeft,
} from 'lucide-react';
import {
  placeCustomerOrder,
  readAddresses,
  saveAddress,
  deleteAddress,
} from '../store/marketplaceStore';
import { detectCurrentLocation } from '../utils/location';
import { api } from '../lib/api';

export default function Checkout({
  items = [],
  isBuyNow = false,
  user,
  setView,
  onOrderPlaced,
}) {
  const userKey = user?.mobile || user?.email || 'guest';
  const [savedList, setSavedList] = useState(() => readAddresses(userKey));
  const [selectedAddrId, setSelectedAddrId] = useState(() => savedList[0]?.id || 'new');
  const [saveForLater, setSaveForLater] = useState(true);

  const [address, setAddress] = useState({
    label: 'Home',
    fullName: user?.name || '',
    phone: user?.mobile || '',
    street: '',
    city: '',
    state: '',
    pin: '',
  });

  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe / Paytm)');
  const [upiId, setUpiId] = useState('');
  const [cardInfo, setCardInfo] = useState({ number: '', expiry: '', cvv: '' });
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState('');
  const [error, setError] = useState('');
  const [placedOrders, setPlacedOrders] = useState(null);

  useEffect(() => {
    const list = readAddresses(userKey);
    setSavedList(list);
    if (list.length > 0) {
      setSelectedAddrId(list[0].id);
    } else {
      setSelectedAddrId('new');
    }
  }, [userKey]);

  const normalizedItems = items.map((entry) =>
    entry.product ? entry : { product: entry, qty: 1 }
  );

  const subtotal = normalizedItems.reduce(
    (sum, { product, qty }) => sum + (Number(product[2]) || 0) * qty,
    0
  );
  const discountRate = couponApplied ? 0.1 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const deliveryFee = subtotal - discountAmount >= 999 || subtotal === 0 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const activeAddress =
    selectedAddrId !== 'new'
      ? savedList.find((a) => a.id === selectedAddrId) || address
      : address;

  const handleUseLocation = async () => {
    setLocating(true);
    setLocMsg('');
    setSelectedAddrId('new');
    try {
      const loc = await detectCurrentLocation();
      setAddress((prev) => ({
        ...prev,
        street: loc.street || prev.street,
        city: loc.city || prev.city,
        state: loc.state || prev.state,
        pin: loc.pin || prev.pin,
      }));
      setLocMsg('Location detected and filled automatically.');
    } catch (err) {
      setLocMsg(err.message);
    } finally {
      setLocating(false);
    }
  };

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === 'CNNEW10') {
      setCouponApplied(true);
      setCouponMsg('10% OFF applied with CNNEW10!');
    } else {
      setCouponApplied(false);
      setCouponMsg('Invalid code. Try CNNEW10 for 10% OFF.');
    }
  };

  const handleRemoveSaved = (id) => {
    const next = deleteAddress(userKey, id);
    setSavedList(next);
    if (selectedAddrId === id) {
      setSelectedAddrId(next[0]?.id || 'new');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!normalizedItems.length) {
      setError('No items to checkout. Add products first.');
      return;
    }

    const addr = activeAddress;
    if (
      !addr.fullName?.trim() ||
      !addr.phone?.trim() ||
      !addr.street?.trim() ||
      !addr.city?.trim() ||
      !/^\d{6}$/.test((addr.pin || '').trim())
    ) {
      setError('Please enter full name, mobile number, street, city, and a valid 6-digit PIN code.');
      return;
    }

    if (paymentMethod.startsWith('UPI') && upiId.trim() && !upiId.includes('@')) {
      setError('Please enter a valid UPI ID (e.g. name@upi) or leave it blank for QR/App pay.');
      return;
    }

    if (paymentMethod === 'Credit / Debit Card') {
      if (cardInfo.number.replace(/\s+/g, '').length < 12 || !cardInfo.expiry.trim() || cardInfo.cvv.trim().length < 3) {
        setError('Please enter valid card details.');
        return;
      }
    }

    setError('');
    if (selectedAddrId === 'new' && saveForLater) {
      const updated = saveAddress(userKey, addr);
      setSavedList(updated);
    }

    const created = placeCustomerOrder({
      cart: normalizedItems,
      customer: user,
      address: addr,
      paymentMethod,
      discountRate,
    });
    api('/orders', {
      method: 'POST',
      body: JSON.stringify({
        items: normalizedItems.map(({ product, qty }) => ({
          name: product[0],
          brand: product[5],
          price: discountRate > 0 ? Math.round(Number(product[2]) * (1 - discountRate)) : Number(product[2]),
          qty,
          image: product[4],
        })),
        customer: user || { name: addr.fullName, mobile: addr.phone },
        address: addr,
        deliveryAddress: addr,
        paymentMethod,
      }),
    }).catch(() => {});
    setPlacedOrders({
      orders: created,
      address: addr,
      paymentMethod,
      total: finalTotal,
    });
    onOrderPlaced?.();
  };

  if (placedOrders) {
    return (
      <main className="success">
        <div className="success-box">
          <div className="success-icon-circle">
            <Check size={34} />
          </div>
          <h2>Order Confirmed!</h2>
          <p className="muted">
            {placedOrders.orders.length} item(s) sent to the vendor and live in your Account orders.
          </p>
          <div className="success-meta">
            <p>
              <span>Order ID</span>
              <b>{placedOrders.orders[0]?.id}</b>
            </p>
            <p>
              <span>Deliver to</span>
              <b>
                {placedOrders.address.fullName} · {placedOrders.address.city} -{' '}
                {placedOrders.address.pin}
              </b>
            </p>
            <p>
              <span>Payment</span>
              <b>{placedOrders.paymentMethod}</b>
            </p>
            <p>
              <span>Amount Paid</span>
              <b>₹{placedOrders.total.toLocaleString()}</b>
            </p>
          </div>
          <div className="success-actions">
            <button
              type="button"
              className="hero-cta"
              onClick={() => setView(user ? 'account' : 'login')}
            >
              Track Order <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="outline"
              style={{ marginTop: 0 }}
              onClick={() => setView('home')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <button type="button" className="back" onClick={() => setView(isBuyNow ? 'home' : 'cart')}>
        <ChevronLeft size={16} /> {isBuyNow ? 'Back to Shopping' : 'Back to Cart'}
      </button>

      <p className="eyebrow">SECURE CHECKOUT · {isBuyNow ? 'EXPRESS BUY NOW' : 'CART CHECKOUT'}</p>
      <h1>Complete your order</h1>

      <div className="checkout-stepper">
        {['1. Address', '2. Delivery', '3. Payment', '4. Confirm'].map((step, i) => (
          <div className={`checkout-step ${i <= 2 ? 'active' : ''}`} key={step}>
            <span>{i + 1}</span>
            <b>{step.slice(3)}</b>
          </div>
        ))}
      </div>

      <form className="checkout-grid" onSubmit={handlePlaceOrder}>
        <section>
          {/* Delivery Location & Saved Addresses */}
          <div className="checkout-card">
            <div className="checkout-card-head">
              <h3>
                <MapPin size={18} /> Delivery Location &amp; Address
              </h3>
              <button
                type="button"
                className="cn-locate-btn"
                onClick={handleUseLocation}
                disabled={locating}
              >
                <LocateFixed size={15} />
                {locating ? 'Detecting...' : 'Use Current Location'}
              </button>
            </div>

            {locMsg && <p className="cn-loc-note">{locMsg}</p>}

            {savedList.length > 0 && (
              <div className="saved-addr-list">
                {savedList.map((a) => (
                  <label
                    key={a.id}
                    className={`saved-addr-card ${selectedAddrId === a.id ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="savedAddr"
                      checked={selectedAddrId === a.id}
                      onChange={() => setSelectedAddrId(a.id)}
                    />
                    <div className="saved-addr-body">
                      <div className="saved-addr-top">
                        <b>{a.fullName}</b>
                        <span className="cn-stock-tag">{a.label || 'Home'}</span>
                        <span className="muted">+91 {a.phone}</span>
                      </div>
                      <p>
                        {a.street}, {a.city}
                        {a.state ? `, ${a.state}` : ''} – <b>{a.pin}</b>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="cn-addr-del"
                      onClick={(ev) => {
                        ev.preventDefault();
                        handleRemoveSaved(a.id);
                      }}
                      title="Delete address"
                    >
                      <Trash2 size={14} />
                    </button>
                  </label>
                ))}

                <button
                  type="button"
                  className={`cn-add-addr-toggle ${selectedAddrId === 'new' ? 'active' : ''}`}
                  onClick={() => setSelectedAddrId('new')}
                >
                  <Plus size={15} /> Add a new delivery address
                </button>
              </div>
            )}

            {selectedAddrId === 'new' && (
              <div className="new-addr-form">
                <div className="addr-type-pills">
                  {['Home', 'Work', 'Other'].map((lbl) => (
                    <button
                      type="button"
                      key={lbl}
                      className={address.label === lbl ? 'active' : ''}
                      onClick={() => setAddress({ ...address, label: lbl })}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                <div className="twins">
                  <input
                    placeholder="Full name *"
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  />
                  <input
                    placeholder="10-digit mobile number *"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  />
                </div>
                <input
                  placeholder="House / Flat / Building / Street / Locality *"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                />
                <div className="triplets">
                  <input
                    placeholder="City *"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  />
                  <input
                    placeholder="State"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  />
                  <input
                    placeholder="6-digit PIN code *"
                    maxLength={6}
                    value={address.pin}
                    onChange={(e) => setAddress({ ...address, pin: e.target.value.replace(/\D/g, '') })}
                  />
                </div>
                <label className="save-addr-check">
                  <input
                    type="checkbox"
                    checked={saveForLater}
                    onChange={(e) => setSaveForLater(e.target.checked)}
                  />
                  Save this address for future orders
                </label>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="checkout-card">
            <h3>
              <CreditCard size={18} /> Payment method
            </h3>
            <label className="pay-option">
              <input
                type="radio"
                name="pay"
                checked={paymentMethod === 'UPI (GPay / PhonePe / Paytm)'}
                onChange={() => setPaymentMethod('UPI (GPay / PhonePe / Paytm)')}
              />
              <span>UPI (GPay / PhonePe / Paytm)</span>
            </label>
            {paymentMethod.startsWith('UPI') && (
              <input
                className="pay-sub-input"
                placeholder="Enter UPI ID (optional, e.g. name@okaxis)"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            )}

            <label className="pay-option">
              <input
                type="radio"
                name="pay"
                checked={paymentMethod === 'Credit / Debit Card'}
                onChange={() => setPaymentMethod('Credit / Debit Card')}
              />
              <span>Credit / Debit Card</span>
            </label>
            {paymentMethod === 'Credit / Debit Card' && (
              <div className="triplets" style={{ marginBottom: 8 }}>
                <input
                  placeholder="Card number"
                  maxLength={19}
                  value={cardInfo.number}
                  onChange={(e) => setCardInfo({ ...cardInfo, number: e.target.value })}
                />
                <input
                  placeholder="MM/YY"
                  maxLength={5}
                  value={cardInfo.expiry}
                  onChange={(e) => setCardInfo({ ...cardInfo, expiry: e.target.value })}
                />
                <input
                  placeholder="CVV"
                  maxLength={4}
                  type="password"
                  value={cardInfo.cvv}
                  onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value })}
                />
              </div>
            )}

            <label className="pay-option">
              <input
                type="radio"
                name="pay"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={() => setPaymentMethod('Cash on Delivery')}
              />
              <span>Cash on Delivery (Pay at doorstep)</span>
            </label>
          </div>

          {error && <p className="login-error">{error}</p>}
        </section>

        {/* Order Summary Sidebar */}
        <aside className="summary">
          <h3>Order summary ({normalizedItems.length} items)</h3>
          <div className="checkout-items-list">
            {normalizedItems.map(({ product, qty }, idx) => (
              <div className="checkout-item-row" key={`${product[9] || product[0]}-${idx}`}>
                <img src={product[4]} alt={product[0]} />
                <div>
                  <b>{product[0]}</b>
                  <small>
                    {product[5]} · Qty {qty}
                  </small>
                </div>
                <strong>₹{(Number(product[2]) * qty).toLocaleString()}</strong>
              </div>
            ))}
          </div>

          <div className="coupon-box">
            <div className="coupon-input-row">
              <Tag size={14} />
              <input
                placeholder="Promo code (e.g. CNNEW10)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
              <button type="button" onClick={handleApplyCoupon}>
                Apply
              </button>
            </div>
            {couponMsg && (
              <small className={couponApplied ? 'green' : 'login-error'} style={{ display: 'block', marginTop: 6 }}>
                {couponMsg}
              </small>
            )}
          </div>

          <p>
            Subtotal <b>₹{subtotal.toLocaleString()}</b>
          </p>
          {discountAmount > 0 && (
            <p>
              Coupon (CNNEW10) <b className="green">−₹{discountAmount.toLocaleString()}</b>
            </p>
          )}
          <p>
            Delivery{' '}
            <b className={deliveryFee === 0 ? 'green' : ''}>
              {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
            </b>
          </p>
          <hr />
          <h3>
            Total <b>₹{finalTotal.toLocaleString()}</b>
          </h3>

          <button type="submit" className="primary wide">
            Place order · ₹{finalTotal.toLocaleString()} <Check size={16} />
          </button>

          <div className="checkout-trust">
            <span>
              <Truck size={14} /> Est. delivery in 2–4 days
            </span>
            <span>
              <ShieldCheck size={14} /> 100% Safe &amp; Encrypted
            </span>
          </div>
        </aside>
      </form>
    </main>
  );
}
