import React, { useState } from 'react';
import {
  Heart,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Plus,
  Minus,
  ChevronLeft,
  MapPin,
  LocateFixed,
  Zap,
  Tag,
} from 'lucide-react';
import { detectCurrentLocation } from '../utils/location';

const DEFAULT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const COLOR_OPTIONS = [
  { name: 'Navy Blue', hex: '#1e3a5f' },
  { name: 'Charcoal Black', hex: '#1f2937' },
  { name: 'Ivory Cream', hex: '#f3ede2' },
  { name: 'Olive Green', hex: '#4b5e40' },
];

export default function ProductDetail({
  p,
  onAdd,
  onBuyNow,
  setView,
  wishlisted = false,
  onToggleWishlist,
}) {
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].name);
  const [detailTab, setDetailTab] = useState('details');
  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [locating, setLocating] = useState(false);

  if (!p) {
    return (
      <main className="detail-page">
        <button type="button" className="back" onClick={() => setView('home')}>
          <ChevronLeft size={16} /> Back to Home
        </button>
        <div className="empty">
          <h2>Product not found</h2>
          <button type="button" className="primary" onClick={() => setView('listing')}>
            Browse Products
          </button>
        </div>
      </main>
    );
  }

  const price = Number(p[2]) || 0;
  const mrp = Number(p[3]) || price;
  const discount = mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  const sizes = Array.isArray(p[8]) && p[8].length ? p[8] : DEFAULT_SIZES;
  const isWearable =
    /fashion|wear|footwear|shoes|shirt|jacket|dress|kurta/i.test(
      `${p[1]} ${p[0]}`
    );

  const checkPin = (pinVal) => {
    const clean = (pinVal || pincode).trim();
    if (!/^\d{6}$/.test(clean)) {
      setDeliveryStatus('Enter a valid 6-digit PIN code to check delivery.');
      return;
    }
    const freeMsg = price * qty >= 999 ? 'FREE Delivery' : '₹49 Delivery (Free above ₹999)';
    setDeliveryStatus(`Available at ${clean} · Est. delivery in 2–4 days (${freeMsg})`);
  };

  const handleDetectPin = async () => {
    setLocating(true);
    try {
      const loc = await detectCurrentLocation();
      if (loc.pin) {
        setPincode(loc.pin);
        checkPin(loc.pin);
      } else if (loc.city) {
        setDeliveryStatus(`Location: ${loc.city} · Est. delivery in 2–4 days`);
      }
    } catch (err) {
      setDeliveryStatus(err.message);
    } finally {
      setLocating(false);
    }
  };

  return (
    <main className="detail-page">
      <div className="breadcrumbs" style={{ marginBottom: 10 }}>
        <span onClick={() => setView('home')} style={{ cursor: 'pointer' }}>
          Home
        </span>{' '}
        /{' '}
        <span onClick={() => setView(`category:${p[1]}`)} style={{ cursor: 'pointer' }}>
          {p[1]}
        </span>{' '}
        / <b>{p[0]}</b>
      </div>

      <button type="button" className="back" onClick={() => setView('home')}>
        <ChevronLeft size={16} /> Back to products
      </button>

      <div className="detail">
        <div className="detail-image">
          <img src={p[4]} alt={p[0]} />
          <button
            type="button"
            className="detail-heart"
            onClick={() => onToggleWishlist?.(p)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              fill={wishlisted ? '#ed735b' : 'none'}
              color={wishlisted ? '#ed735b' : '#18252b'}
            />
          </button>
        </div>

        <div className="detail-info">
          <small>
            {p[5]} · {p[1]}
          </small>
          <h1>{p[0]}</h1>
          <div className="rating">
            <Star size={15} fill="currentColor" /> {p[6] || 4.5}{' '}
            <em>1,248 Ratings · 312 Reviews</em>
          </div>
          <hr />

          <div className="detail-price">
            ₹{price.toLocaleString()}{' '}
            {mrp > price && (
              <>
                <del>₹{mrp.toLocaleString()}</del> <span>{discount}% OFF</span>
              </>
            )}
          </div>
          <p className="muted">Inclusive of all taxes · Free delivery on orders above ₹999</p>

          <div className="detail-offer-pill">
            <Tag size={14} />
            <span>
              Get <b>10% OFF</b> on orders above ₹999 · Use Code: <b>CNNEW10</b>
            </span>
          </div>

          {isWearable && (
            <>
              <div className="detail-option-block">
                <div className="detail-option-head">
                  <b>Size: {selectedSize}</b>
                </div>
                <div className="size-options">
                  {sizes.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className={selectedSize === s ? 'selected' : ''}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="detail-option-block">
                <div className="detail-option-head">
                  <b>Color: {selectedColor}</b>
                </div>
                <div className="color-swatches">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      type="button"
                      key={c.name}
                      className={`color-dot ${selectedColor === c.name ? 'selected' : ''}`}
                      style={{ background: c.hex }}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Delivery Location Check */}
          <div className="detail-location-box">
            <div className="detail-loc-row">
              <MapPin size={15} />
              <input
                placeholder="Enter 6-digit PIN code"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
              />
              <button type="button" onClick={() => checkPin()}>
                Check
              </button>
              <button
                type="button"
                className="loc-gps"
                onClick={handleDetectPin}
                disabled={locating}
                title="Detect current location"
              >
                <LocateFixed size={14} /> {locating ? '...' : 'Locate'}
              </button>
            </div>
            {deliveryStatus && <small className="detail-loc-msg">{deliveryStatus}</small>}
          </div>

          <div className="quantity">
            <b>Quantity</b>
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>
              <Minus size={14} />
            </button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty(qty + 1)}>
              <Plus size={14} />
            </button>
            <span className="stock" style={{ marginLeft: 'auto' }}>
              ✓ In Stock · {p[5] || 'CartNova'}
            </span>
          </div>

          <div className="detail-cta-row">
            <button
              type="button"
              className="primary wide"
              style={{ marginTop: 0 }}
              onClick={() => {
                for (let i = 0; i < qty; i++) onAdd(p);
                setView('cart');
              }}
            >
              Add {qty} to Cart
            </button>
            <button
              type="button"
              className="outline wide"
              style={{
                marginTop: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
              onClick={() => (onBuyNow ? onBuyNow(p, qty) : (onAdd(p), setView('checkout')))}
            >
              <Zap size={15} /> Buy Now · ₹{(price * qty).toLocaleString()}
            </button>
          </div>

          <div className="guarantees">
            <span>
              <Truck /> Free Delivery ₹999+
            </span>
            <span>
              <RotateCcw /> Easy 7-Day Returns
            </span>
            <span>
              <ShieldCheck /> 100% Safe Payment
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Tabs: Details, Specifications, Reviews, Q&A */}
      <section className="detail-tabs-panel">
        <div className="detail-tabs-bar">
          {[
            ['details', 'Product Details'],
            ['specs', 'Specifications'],
            ['reviews', 'Reviews (1,248)'],
            ['qa', 'Q&A (82)'],
          ].map(([key, label]) => (
            <button
              type="button"
              key={key}
              className={detailTab === key ? 'active' : ''}
              onClick={() => setDetailTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="detail-tab-body">
          {detailTab === 'details' && (
            <div>
              <h3>Product Details</h3>
              <p>
                {p[7] ||
                  'Carefully curated CartNova product crafted for everyday reliability, comfort, and value.'}
              </p>
              <ul className="detail-bullets">
                <li>
                  <b>Seller / Brand:</b> {p[5] || 'CartNova Select'}
                </li>
                <li>
                  <b>Category:</b> {p[1]}
                </li>
                {isWearable && (
                  <li>
                    <b>Selected Variant:</b> Size {selectedSize} · Color {selectedColor}
                  </li>
                )}
                <li>
                  <b>Quality Check:</b> 100% Genuine &amp; verified before dispatch
                </li>
              </ul>
            </div>
          )}

          {detailTab === 'specs' && (
            <div className="specs-grid">
              <div>
                <small>SKU</small>
                <b>{p[9] || 'CN-SKU-01'}</b>
              </div>
              <div>
                <small>Brand</small>
                <b>{p[5] || 'CartNova Select'}</b>
              </div>
              <div>
                <small>Category</small>
                <b>{p[1]}</b>
              </div>
              <div>
                <small>Return Policy</small>
                <b>7 Days Easy Return</b>
              </div>
            </div>
          )}

          {detailTab === 'reviews' && (
            <div className="reviews-list">
              <div className="review-row">
                <b>★★★★★ Great quality &amp; fast delivery</b>
                <p>Exactly as described by the seller. Packaging was neat and delivery arrived on time.</p>
                <small className="muted">Verified Buyer · 2 days ago</small>
              </div>
              <div className="review-row">
                <b>★★★★☆ Value for money</b>
                <p>Good build and finish for the price. Used CNNEW10 and got an extra 10% off.</p>
                <small className="muted">Verified Buyer · 5 days ago</small>
              </div>
            </div>
          )}

          {detailTab === 'qa' && (
            <div className="reviews-list">
              <div className="review-row">
                <b>Q: Is Cash on Delivery available?</b>
                <p>A: Yes, both COD and UPI/Cards are available at checkout.</p>
              </div>
              <div className="review-row">
                <b>Q: Can I return or replace if size doesn’t fit?</b>
                <p>A: Yes, 7-day easy return &amp; replacement is included.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
