import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, ChevronDown, X, Sparkles, Tag, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const FILTER_CATEGORIES = [
  'All',
  'Fashion',
  "Men's Fashion",
  "Women's Fashion",
  "Kids' Wear",
  'Footwear',
  'Electronics',
  'Beauty & Personal Care',
  'Grocery & Essentials',
  'Home & Kitchen',
  'Watches & Accessories',
  'Bags & Luggage',
];

const CATEGORY_GROUPS = {
  Fashion: ["Men's Fashion", "Women's Fashion", "Kids' Wear"],
  Beauty: ['Beauty & Personal Care'],
  Grocery: ['Grocery & Essentials'],
  Accessories: ['Watches & Accessories', 'Bags & Luggage'],
};

function matchesCat(productCat, target) {
  if (!target || target === 'All') return true;
  if (productCat === target) return true;
  const group = CATEGORY_GROUPS[target];
  return Array.isArray(group) && group.includes(productCat);
}

const BANNER_PREVIEW_IMGS = [
  { src: '/p0.png', label: 'Fashion' },
  { src: '/p1.png', label: 'Footwear' },
  { src: '/p2.png', label: 'Audio' },
  { src: '/p3.png', label: 'Beauty' },
  { src: '/p4.png', label: 'Watches' },
  { src: '/p5.png', label: 'Kitchen' },
];

export default function ProductList({
  items,
  activeCategory = '',
  onAdd,
  onBuyNow,
  setView,
  onOpenProduct,
  wishlist = [],
  onToggleWishlist,
}) {
  const [category, setCategory] = useState(activeCategory || 'All');
  const [maxPrice, setMaxPrice] = useState(50000);
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState('featured');
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    setCategory(activeCategory || 'All');
  }, [activeCategory]);

  const filtered = useMemo(() => {
    let out = items.filter(
      (p) => matchesCat(p[1], category) && Number(p[2]) <= maxPrice && Number(p[6]) >= rating
    );
    if (sort === 'price-low') out = [...out].sort((a, b) => a[2] - b[2]);
    if (sort === 'price-high') out = [...out].sort((a, b) => b[2] - a[2]);
    if (sort === 'rating') out = [...out].sort((a, b) => b[6] - a[6]);
    return out;
  }, [items, category, maxPrice, rating, sort]);

  const clear = () => {
    setCategory('All');
    setMaxPrice(50000);
    setRating(0);
    setSort('featured');
    if (activeCategory) setView('listing');
  };

  const headingTitle = category !== 'All' ? category : 'All Products';
  const isWishlisted = (p) => wishlist.some((w) => w[0] === p[0] && w[9] === p[9]);

  return (
    <main className="listing-page">
      <div className="breadcrumbs">
        <span onClick={() => setView('home')} style={{ cursor: 'pointer' }}>
          Home
        </span>{' '}
        / <b>{headingTitle}</b>
      </div>

      {/* Rich Full-Width Listing Hero Banner */}
      <section className="listing-hero-banner">
        <div className="listing-hero-left">
          <p className="eyebrow">
            <Sparkles size={13} /> CURATED FOR YOU
          </p>
          <h1>{headingTitle}</h1>
          <p className="listing-hero-count">{filtered.length} products found</p>
          <div className="listing-hero-pills">
            <span>
              <Tag size={13} /> Up to 60% OFF
            </span>
            <span>
              <Truck size={13} /> Free Delivery ₹999+
            </span>
          </div>
        </div>

        <div className="listing-hero-gallery">
          {BANNER_PREVIEW_IMGS.map((img) => (
            <div className="listing-thumb-card" key={img.label}>
              <img src={img.src} alt={img.label} loading="lazy" />
              <span>{img.label}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mobile-filter-btn"
          onClick={() => setMobileFilters(true)}
        >
          <SlidersHorizontal size={17} /> Filters
        </button>
      </section>

      <div className="filter-chips">
        {category !== 'All' && (
          <span>
            {category} <X size={14} onClick={() => setCategory('All')} />
          </span>
        )}
        {rating > 0 && (
          <span>
            {rating}★ &amp; above <X size={14} onClick={() => setRating(0)} />
          </span>
        )}
        {maxPrice < 50000 && (
          <span>
            Under ₹{maxPrice.toLocaleString()} <X size={14} onClick={() => setMaxPrice(50000)} />
          </span>
        )}
        {(category !== 'All' || rating > 0 || maxPrice < 50000) && (
          <button type="button" onClick={clear}>
            Clear all
          </button>
        )}
      </div>

      <div className="listing-layout">
        <aside className={'filter-panel advanced-filters ' + (mobileFilters ? 'open' : '')}>
          <div className="filter-head">
            <h3>
              <SlidersHorizontal size={17} /> Filters
            </h3>
            <button type="button" onClick={() => setMobileFilters(false)}>
              ×
            </button>
          </div>
          <FilterSection title="Category">
            <label className={category === 'All' ? 'filter-selected' : ''}>
              <input
                type="radio"
                checked={category === 'All'}
                onChange={() => setCategory('All')}
              />{' '}
              All categories
            </label>
            {FILTER_CATEGORIES.slice(1).map((c) => (
              <label key={c} className={category === c ? 'filter-selected' : ''}>
                <input
                  type="radio"
                  checked={category === c}
                  onChange={() => setCategory(c)}
                />{' '}
                {c}
              </label>
            ))}
          </FilterSection>
          <FilterSection title="Price range">
            <div className="price-label">
              <span>₹0</span>
              <b>₹{maxPrice.toLocaleString()}</b>
            </div>
            <input
              className="range"
              type="range"
              min="500"
              max="50000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </FilterSection>
          <FilterSection title="Customer rating">
            {[4, 3, 2].map((r) => (
              <label key={r}>
                <input type="radio" checked={rating === r} onChange={() => setRating(r)} />{' '}
                <span className="stars">
                  {'★'.repeat(r)}
                  {'☆'.repeat(5 - r)}
                </span>{' '}
                &amp; above
              </label>
            ))}
          </FilterSection>
          <FilterSection title="Availability">
            <label>
              <input type="checkbox" defaultChecked /> Include in-stock only
            </label>
          </FilterSection>
          <button
            type="button"
            className="apply-filter"
            onClick={() => setMobileFilters(false)}
          >
            Apply filters
          </button>
        </aside>

        <section className="results">
          <div className="sortbar">
            <span>
              <b>{filtered.length}</b> results
            </span>
            <label>
              Sort by{' '}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </label>
          </div>
          {filtered.length ? (
            <div className="products">
              {filtered.map((p, i) => (
                <ProductCard
                  key={p[9] || i}
                  p={p}
                  wishlisted={isWishlisted(p)}
                  onToggleWishlist={onToggleWishlist}
                  onAdd={() => onAdd(p)}
                  onBuyNow={() => onBuyNow?.(p, 1)}
                  onOpen={() => onOpenProduct?.(p)}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>No products found</h2>
              <p>Try clearing some filters.</p>
              <button type="button" className="primary" onClick={clear}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function FilterSection({ title, children }) {
  return (
    <section className="filter-section">
      <h4>
        {title}
        <ChevronDown size={15} />
      </h4>
      {children}
    </section>
  );
}
