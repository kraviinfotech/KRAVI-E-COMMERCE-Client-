import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Check, Zap } from 'lucide-react';

export default function ProductCard({
  p,
  onAdd,
  onBuyNow,
  onOpen,
  wishlisted = false,
  onToggleWishlist,
  showRemoveWishlist = false,
  subtitle,
  reviewsLabel,
}) {
  const [added, setAdded] = useState(false);
  const price = Number(p[2]) || 0;
  const mrp = Number(p[3]) || price;
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const rating = p[6] || 4.5;
  const reviews = reviewsLabel || `${(1.1 + ((price % 37) / 10)).toFixed(1)}k`;
  const sub = subtitle || p[7] || p[5] || p[1];

  const handleAdd = (e) => {
    e.stopPropagation();
    onAdd?.();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product cn-product-card">
      <div className="photo cn-photo" onClick={onOpen} role="button" tabIndex={0}>
        {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}
        <button
          type="button"
          className={`wish-btn ${wishlisted ? 'wished' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(p);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={15}
            fill={wishlisted ? '#ed735b' : 'none'}
            color={wishlisted ? '#ed735b' : '#475569'}
          />
        </button>
        <img src={p[4]} alt={p[0]} loading="lazy" />
      </div>

      <div className="cn-product-body">
        <h3 onClick={onOpen} title={p[0]}>
          {p[0]}
        </h3>
        <p className="cn-product-sub" title={sub}>
          {sub}
        </p>

        <div className="cn-price-row">
          <span className="cn-price">₹{price.toLocaleString()}</span>
          {mrp > price && <del>₹{mrp.toLocaleString()}</del>}
        </div>

        <div className="cn-rating-row">
          <Star size={12} fill="#f59e0b" color="#f59e0b" />
          <strong>{rating}</strong>
          <span>({reviews})</span>
        </div>

        <div className="cn-card-btns">
          <button
            type="button"
            className={`cn-add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <ShoppingCart size={14} /> Add
              </>
            )}
          </button>
          {onBuyNow && (
            <button
              type="button"
              className="cn-buy-btn"
              onClick={(e) => {
                e.stopPropagation();
                onBuyNow(p);
              }}
            >
              <Zap size={13} /> Buy
            </button>
          )}
        </div>
        {showRemoveWishlist && onToggleWishlist && (
          <button
            type="button"
            className="cn-action-btn danger"
            style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(p);
            }}
          >
            Remove from Wishlist
          </button>
        )}
      </div>
    </article>
  );
}
