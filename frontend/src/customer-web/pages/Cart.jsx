import React, { useMemo } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Trash2,
  Plus,
  Minus,
  Truck,
} from 'lucide-react';

export default function Cart({ cart, setView, user, onRemoveProduct, onChangeQty, onClear }) {
  const grouped = useMemo(() => {
    const map = new Map();
    cart.forEach((p, idx) => {
      const key = p[9] || `${p[0]}-${p[2]}`;
      if (!map.has(key)) {
        map.set(key, { key, product: p, qty: 0, firstIdx: idx });
      }
      map.get(key).qty += 1;
    });
    return Array.from(map.values());
  }, [cart]);

  const totalMrp = grouped.reduce(
    (n, { product, qty }) => n + (Number(product[3]) || Number(product[2]) || 0) * qty,
    0
  );
  const totalSale = grouped.reduce(
    (n, { product, qty }) => n + (Number(product[2]) || 0) * qty,
    0
  );
  const totalDiscount = Math.max(0, totalMrp - totalSale);
  const deliveryFee = totalSale >= 999 || totalSale === 0 ? 0 : 49;
  const finalAmount = totalSale + deliveryFee;

  return (
    <main className="account-page">
      <div className="section-header-row" style={{ marginBottom: 14 }}>
        <h1 style={{ margin: 0 }}>My Cart ({cart.length} {cart.length === 1 ? 'Item' : 'Items'})</h1>
        {cart.length > 0 && (
          <button type="button" className="view-all-link" onClick={onClear}>
            <Trash2 size={14} /> Clear cart
          </button>
        )}
      </div>

      {cart.length > 0 && (
        <div className="cart-free-banner">
          <Truck size={16} />
          <span>
            {totalSale >= 999
              ? 'Yay! You unlocked FREE Delivery on this order!'
              : `Add ₹${(999 - totalSale).toLocaleString()} more to unlock FREE Delivery on orders above ₹999`}
          </span>
        </div>
      )}

      {!cart.length ? (
        <div className="empty">
          <ShoppingBag size={42} />
          <h2>Your cart is empty</h2>
          <p>Add items from the store to see them here.</p>
          <button type="button" className="primary" onClick={() => setView('listing')}>
            Continue shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {grouped.map(({ key, product: p, qty }) => {
              const price = Number(p[2]) || 0;
              const mrp = Number(p[3]) || price;
              const disc = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
              return (
                <div className="cart-item" key={key}>
                  <img src={p[4]} alt={p[0]} />
                  <div style={{ flex: 1 }}>
                    <div className="cart-item-top">
                      <div>
                        <small>{p[5]} · {p[1]}</small>
                        <h3>{p[0]}</h3>
                      </div>
                      <button
                        type="button"
                        className="cn-addr-del"
                        onClick={() => onRemoveProduct?.(p)}
                        title="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="cn-price-row" style={{ margin: '6px 0 12px' }}>
                      <span className="cn-price">₹{(price * qty).toLocaleString()}</span>
                      {mrp > price && <del>₹{(mrp * qty).toLocaleString()}</del>}
                      {disc > 0 && <span className="green" style={{ fontSize: 12, fontWeight: 700 }}>{disc}% OFF</span>}
                    </div>

                    <div className="cart-qty-row">
                      <button
                        type="button"
                        onClick={() => onChangeQty?.(p, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => onChangeQty?.(p, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="summary">
            <h3>Price Details ({cart.length} Items)</h3>
            <p>
              Total MRP <b>₹{totalMrp.toLocaleString()}</b>
            </p>
            <p>
              Discount on MRP <b className="green">−₹{totalDiscount.toLocaleString()}</b>
            </p>
            <p>
              Delivery Charges{' '}
              <b className={deliveryFee === 0 ? 'green' : ''}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </b>
            </p>
            <hr />
            <h3>
              Total Amount <b>₹{finalAmount.toLocaleString()}</b>
            </h3>
            {totalDiscount > 0 && (
              <p className="green" style={{ fontSize: 12, fontWeight: 700 }}>
                You will save ₹{totalDiscount.toLocaleString()} on this order!
              </p>
            )}
            <button
              type="button"
              className="primary wide"
              onClick={() => setView(user ? 'checkout' : 'login')}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
