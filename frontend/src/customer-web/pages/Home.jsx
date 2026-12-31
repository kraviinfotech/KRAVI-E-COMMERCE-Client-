import React, { useMemo, useState } from 'react';
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Award,
  Headphones,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

const HERO_SLIDES = [
  {
    eyebrow: 'New Season Collection',
    titleTop: 'Upgrade Your',
    titleBottom: 'Lifestyle',
    subtitle: 'Fashion • Electronics • Beauty • Grocery • Home',
    cta: 'Shop Now',
    target: 'listing',
    image: '/banners/cartnova-hero-v2.png',
  },
  {
    eyebrow: 'Tech & Audio Edit',
    titleTop: 'Sound & Smart',
    titleBottom: 'Essentials',
    subtitle: 'Headphones • Smartwatches • Everyday Tech',
    cta: 'Shop Electronics',
    target: 'category:Electronics',
    image: '/banners/cartnova-hero-v2.png',
  },
  {
    eyebrow: 'Curated Wardrobe',
    titleTop: 'Fresh Styles',
    titleBottom: 'For Every Day',
    subtitle: "Men's • Women's • Kids' • Footwear",
    cta: 'Explore Fashion',
    target: "category:Men's Fashion",
    image: '/banners/cartnova-hero-v2.png',
  },
  {
    eyebrow: 'Glow & Self-Care',
    titleTop: 'Pure Beauty',
    titleBottom: 'Rituals',
    subtitle: 'Skincare • Serums • Wellness Combos',
    cta: 'Shop Beauty',
    target: 'category:Beauty & Personal Care',
    image: '/banners/cartnova-hero-v2.png',
  },
  {
    eyebrow: 'Modern Living',
    titleTop: 'Elevate Your',
    titleBottom: 'Home Space',
    subtitle: 'Air Fryers • Cookware • Cozy Decor',
    cta: 'Shop Home',
    target: 'category:Home & Kitchen',
    image: '/banners/cartnova-hero-v2.png',
  },
];

const SIDEBAR_CATEGORIES = [
  { label: 'Fashion', count: '2,418', match: ["Men's Fashion", "Women's Fashion", "Kids' Wear"] },
  { label: 'Footwear', count: '1,026', match: ['Footwear'] },
  { label: 'Electronics', count: '3,540', match: ['Electronics'] },
  { label: 'Beauty & Personal Care', count: '1,987', match: ['Beauty & Personal Care'] },
  { label: 'Grocery & Essentials', count: '2,203', match: ['Grocery & Essentials'] },
  { label: 'Home & Kitchen', count: '1,740', match: ['Home & Kitchen'] },
  { label: 'Accessories', count: '980', match: ['Watches & Accessories', 'Bags & Luggage'] },
];

const SHOP_CATEGORIES = [
  { label: "Men's Fashion", img: '/cat0.png', target: "Men's Fashion" },
  { label: "Women's Fashion", img: '/cat1.png', target: "Women's Fashion" },
  { label: "Kids' Wear", img: '/cat2.png', target: "Kids' Wear" },
  { label: 'Footwear', img: '/cat3.png', target: 'Footwear' },
  { label: 'Electronics', img: '/cat4.png', target: 'Electronics' },
  { label: 'Beauty & Personal Care', img: '/cat5.png', target: 'Beauty & Personal Care' },
  { label: 'Grocery & Essentials', img: '/cat6.png', target: 'Grocery & Essentials' },
  { label: 'Home & Kitchen', img: '/cat7.png', target: 'Home & Kitchen' },
  { label: 'Accessories', img: '/cat8.png', target: 'Watches & Accessories' },
];

const TRENDING_TABS = [
  'All',
  'Fashion',
  'Footwear',
  'Electronics',
  'Beauty',
  'Grocery',
  'Home & Kitchen',
  'Accessories',
];

const TAB_CATEGORY_MAP = {
  All: null,
  Fashion: ["Men's Fashion", "Women's Fashion", "Kids' Wear"],
  Footwear: ['Footwear'],
  Electronics: ['Electronics'],
  Beauty: ['Beauty & Personal Care'],
  Grocery: ['Grocery & Essentials'],
  'Home & Kitchen': ['Home & Kitchen'],
  Accessories: ['Watches & Accessories', 'Bags & Luggage'],
};

const FEATURED_TRENDING = [
  {
    product: [
      "Men's Denim Jacket",
      "Men's Fashion",
      1799,
      2999,
      '/p0.png',
      'Urban Loom',
      4.5,
      'Classic indigo denim jacket crafted for everyday layering, comfort, and timeless street style.',
      ['S', 'M', 'L', 'XL'],
      'CN-FEAT-01',
      'Adult',
    ],
    subtitle: 'Stylish & Comfortable',
    reviews: '1.2k',
  },
  {
    product: [
      'Sports Running Shoes',
      'Footwear',
      2599,
      3999,
      '/p1.png',
      'Stride Lab',
      4.6,
      'Breathable mesh upper with cushioned EVA midsole designed for daily runs and all-day comfort.',
      ['7', '8', '9', '10'],
      'CN-FEAT-02',
      'Adult',
    ],
    subtitle: 'Lightweight & Durable',
    reviews: '2.3k',
  },
  {
    product: [
      'Wireless Headphones',
      'Electronics',
      2159,
      2999,
      '/p2.png',
      'Nova Tech',
      4.4,
      'Over-ear wireless headphones with deep bass drivers, soft memory-foam earcups, and 40H playtime.',
      ['One Size'],
      'CN-FEAT-03',
      'All ages',
    ],
    subtitle: 'Deep Bass | 40H Playtime',
    reviews: '3.1k',
  },
  {
    product: [
      'Face Care Combo',
      'Beauty & Personal Care',
      1099,
      1999,
      '/p3.png',
      'Glow Theory',
      4.7,
      'Complete 3-step daily skincare ritual with gentle cleanser, hydrating cream, and vitamin serum.',
      ['Combo Pack'],
      'CN-FEAT-04',
      'All ages',
    ],
    subtitle: 'Cleanse | Hydrate | Protect',
    reviews: '4.8k',
  },
  {
    product: [
      'Smartwatch Pro',
      'Electronics',
      3499,
      4999,
      '/p4.png',
      'Nova Tech',
      4.5,
      'AMOLED fitness smartwatch with Bluetooth calling, heart-rate & SpO2 tracking, and 7-day battery.',
      ['44mm'],
      'CN-FEAT-05',
      'All ages',
    ],
    subtitle: 'Fitness | Calls | Health',
    reviews: '2.1k',
  },
  {
    product: [
      'Digital Air Fryer 4.5L',
      'Home & Kitchen',
      4799,
      7999,
      '/p5.png',
      'HomeCraft',
      4.5,
      '4.5L digital air fryer with rapid 360° air circulation for crispy, oil-free everyday cooking.',
      ['4.5L'],
      'CN-FEAT-06',
      'All ages',
    ],
    subtitle: 'Healthy & Oil-Free Cooking',
    reviews: '1.9k',
  },
];

export default function Home({
  items,
  vendorProducts = [],
  onAdd,
  setView,
  onOpenProduct,
  wishlist = [],
  onToggleWishlist,
}) {
  const [slide, setSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedCats, setSelectedCats] = useState([]);
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minRating, setMinRating] = useState(0);
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    rating: true,
  });

  const currentSlide = HERO_SLIDES[slide];

  const toggleCat = (label) => {
    setSelectedCats((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasActiveFilters =
    selectedCats.length > 0 || maxPrice < 50000 || minRating > 0 || activeTab !== 'All';

  const resetFilters = () => {
    setSelectedCats([]);
    setMaxPrice(50000);
    setMinRating(0);
    setActiveTab('All');
  };

  const displayedProducts = useMemo(() => {
    const allowedByTab = TAB_CATEGORY_MAP[activeTab];
    const allowedBySidebar =
      selectedCats.length > 0
        ? SIDEBAR_CATEGORIES.filter((c) => selectedCats.includes(c.label)).flatMap((c) => c.match)
        : null;

    if (!hasActiveFilters) {
      return FEATURED_TRENDING;
    }

    const pool = [
      ...FEATURED_TRENDING,
      ...items.map((p) => ({
        product: p,
        subtitle: p[5] || p[1],
        reviews: `${(1.1 + ((Number(p[2]) || 0) % 37) / 10).toFixed(1)}k`,
      })),
    ];

    const filtered = pool.filter(({ product }) => {
      const cat = product[1];
      const price = Number(product[2]) || 0;
      const rating = Number(product[6]) || 0;

      if (allowedByTab && !allowedByTab.includes(cat)) return false;
      if (allowedBySidebar && !allowedBySidebar.includes(cat)) return false;
      if (price > maxPrice) return false;
      if (rating < minRating) return false;
      return true;
    });

    return filtered.slice(0, 6);
  }, [items, activeTab, selectedCats, maxPrice, minRating, hasActiveFilters]);

  const filteredVendorProducts = useMemo(() => {
    const allowedByTab = TAB_CATEGORY_MAP[activeTab];
    const allowedBySidebar =
      selectedCats.length > 0
        ? SIDEBAR_CATEGORIES.filter((c) => selectedCats.includes(c.label)).flatMap((c) => c.match)
        : null;

    const shownNames = new Set(
      displayedProducts.map((d) => d.product[0]?.toLowerCase().trim())
    );
    const shownImages = new Set(
      displayedProducts.map((d) => d.product[4])
    );

    return vendorProducts.filter((product) => {
      const cat = product[1];
      const price = Number(product[2]) || 0;
      const rating = Number(product[6]) || 0;
      const normName = product[0]?.toLowerCase().trim();

      if (shownNames.has(normName) || shownImages.has(product[4])) return false;
      if (allowedByTab && !allowedByTab.includes(cat)) return false;
      if (allowedBySidebar && !allowedBySidebar.includes(cat)) return false;
      if (price > maxPrice) return false;
      if (rating < minRating) return false;
      return true;
    });
  }, [vendorProducts, displayedProducts, activeTab, selectedCats, maxPrice, minRating]);

  const isWishlisted = (p) => wishlist.some((w) => w[0] === p[0] && w[9] === p[9]);

  return (
    <main className="home-page">
      {/* Hero + Mega Deal Row */}
      <section className="hero-grid">
        <div className="hero-banner">
          <img
            src={currentSlide.image}
            alt={currentSlide.titleBottom}
            className="hero-bg-img"
          />
          <div className="hero-scrim" />
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span />
              {currentSlide.eyebrow}
              <span />
            </p>
            <h1>
              {currentSlide.titleTop}
              <br />
              <span>{currentSlide.titleBottom}</span>
            </h1>
            <p className="hero-sub">{currentSlide.subtitle}</p>
            <button
              type="button"
              className="hero-cta"
              onClick={() => setView(currentSlide.target)}
            >
              {currentSlide.cta} <ArrowRight size={16} />
            </button>
          </div>

          <button
            type="button"
            className="hero-arrow hero-prev"
            onClick={() => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="hero-arrow hero-next"
            onClick={() => setSlide((s) => (s + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>

          <div className="hero-dots">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.eyebrow}
                type="button"
                className={idx === slide ? 'active' : ''}
                onClick={() => setSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <aside className="mega-deal-card" onClick={() => setView('listing')}>
          <img src="/deal.png" alt="Mega Deal Days" className="mega-deal-bg" />
          <div className="mega-deal-content">
            <h2>Mega Deal Days</h2>
            <p className="mega-upto">Up to</p>
            <strong>60% OFF</strong>
            <p className="mega-brands">On Top Brands</p>
            <button
              type="button"
              className="mega-cta"
              onClick={(e) => {
                e.stopPropagation();
                setView('listing');
              }}
            >
              Explore Deals <ArrowRight size={14} />
            </button>
          </div>
        </aside>
      </section>

      {/* Benefits Strip */}
      <section className="benefits-strip">
        {[
          [Truck, 'Fast & Reliable Delivery', 'Across India'],
          [ShieldCheck, 'Secure Payments', '100% Safe & Encrypted'],
          [RotateCcw, 'Easy Returns', 'Within 7 Days'],
          [Award, 'Genuine Products', 'Trusted Brands'],
          [Headphones, 'Dedicated Support', "We're Here to Help"],
        ].map(([Icon, title, sub]) => (
          <div className="benefit-item" key={title}>
            <div className="benefit-icon">
              <Icon size={26} strokeWidth={1.75} />
            </div>
            <div>
              <b>{title}</b>
              <small>{sub}</small>
            </div>
          </div>
        ))}
      </section>

      {/* Main Catalog Layout: Sidebar Filters + Categories & Trending */}
      <div className="home-catalog-layout">
        <aside className="home-filter-panel">
          <div className="filter-panel-head">
            <h3>
              <SlidersHorizontal size={16} /> Filters
            </h3>
            {hasActiveFilters && (
              <button type="button" className="filter-reset-btn" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>

          <div className="filter-group">
            <button
              type="button"
              className="filter-group-toggle"
              onClick={() => toggleSection('category')}
            >
              <span>Category</span>
              {openSections.category ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openSections.category && (
              <div className="filter-options">
                {SIDEBAR_CATEGORIES.map((c) => (
                  <label key={c.label}>
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(c.label)}
                      onChange={() => toggleCat(c.label)}
                    />
                    <span>
                      {c.label} <em>({c.count})</em>
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="filter-group">
            <button
              type="button"
              className="filter-group-toggle"
              onClick={() => toggleSection('price')}
            >
              <span>Price Range</span>
              {openSections.price ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openSections.price && (
              <div className="price-filter-box">
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="coral-range"
                  aria-label="Maximum price"
                />
                <div className="price-range-labels">
                  <span>₹0</span>
                  <span>{maxPrice >= 50000 ? '₹50,000+' : `₹${maxPrice.toLocaleString()}`}</span>
                </div>
              </div>
            )}
          </div>

          <div className="filter-group">
            <button
              type="button"
              className="filter-group-toggle"
              onClick={() => toggleSection('rating')}
            >
              <span>Customer Rating</span>
              {openSections.rating ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openSections.rating && (
              <div className="filter-options">
                <label>
                  <input
                    type="checkbox"
                    checked={minRating === 4}
                    onChange={(e) => setMinRating(e.target.checked ? 4 : 0)}
                  />
                  <span>4★ &amp; above</span>
                </label>
              </div>
            )}
          </div>
        </aside>

        <div className="home-main-col">
          {/* Shop by Category */}
          <section className="shop-by-category">
            <div className="section-header-row">
              <h2 className="bar-title">
                <span className="coral-bar" />
                Shop by Category
              </h2>
              <button
                type="button"
                className="view-all-link"
                onClick={() => setView('listing')}
              >
                View All Categories <ArrowRight size={14} />
              </button>
            </div>

            <div className="cat-grid-9">
              {SHOP_CATEGORIES.map((cat) => (
                <div
                  key={cat.label}
                  className="cat-card-item"
                  onClick={() => setView(`category:${cat.target}`)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="cat-img-box">
                    <img src={cat.img} alt={cat.label} loading="lazy" />
                  </div>
                  <b>{cat.label}</b>
                </div>
              ))}
            </div>
          </section>

          {/* Trending Products */}
          <section className="trending-section">
            <div className="trending-header-row">
              <h2 className="bar-title">
                <span className="coral-bar" />
                Trending Products
              </h2>

              <div className="trending-tabs">
                {TRENDING_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={activeTab === tab ? 'tab-active' : ''}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="view-all-link"
                onClick={() => setView('listing')}
              >
                View All <ArrowRight size={14} />
              </button>
            </div>

            <div className="trending-grid-7">
              {displayedProducts.length > 0 ? (
                displayedProducts.map(({ product, subtitle, reviews }, idx) => (
                  <ProductCard
                    key={product[9] || `${product[0]}-${idx}`}
                    p={product}
                    subtitle={subtitle}
                    reviewsLabel={reviews}
                    wishlisted={isWishlisted(product)}
                    onToggleWishlist={onToggleWishlist}
                    onAdd={() => onAdd(product)}
                    onOpen={() => onOpenProduct?.(product)}
                  />
                ))
              ) : (
                <div className="trending-empty">
                  <p>No products match the selected filters.</p>
                  <button type="button" className="hero-cta" onClick={resetFilters}>
                    Reset Filters
                  </button>
                </div>
              )}

              {/* Right Promo Card: Home & Kitchen Essentials */}
              <div
                className="home-promo-card"
                onClick={() => setView('category:Home & Kitchen')}
                role="button"
                tabIndex={0}
              >
                <img src="/home.png" alt="Home & Kitchen Essentials Up to 50% OFF" />
              </div>
            </div>
          </section>

          {/* Live Vendor-Added Products Section */}
          {vendorProducts.length > 0 && (
            <section className="trending-section vendor-live-section">
              <div className="section-header-row">
                <h2 className="bar-title">
                  <span className="coral-bar" />
                  New from Our Vendors ({filteredVendorProducts.length})
                </h2>
                <button
                  type="button"
                  className="view-all-link"
                  onClick={() => setView('listing')}
                >
                  View All Products <ArrowRight size={14} />
                </button>
              </div>
              {filteredVendorProducts.length > 0 ? (
                <div className="vendor-live-grid">
                  {filteredVendorProducts.slice(0, 30).map((product, idx) => (
                    <ProductCard
                      key={product[9] || `vendor-${idx}`}
                      p={product}
                      subtitle={product[5] || product[1]}
                      reviewsLabel="New"
                      wishlisted={isWishlisted(product)}
                      onToggleWishlist={onToggleWishlist}
                      onAdd={() => onAdd(product)}
                      onOpen={() => onOpenProduct?.(product)}
                    />
                  ))}
                </div>
              ) : (
                <div className="trending-empty">
                  <p>No vendor products match the selected filters.</p>
                  <button type="button" className="hero-cta" onClick={resetFilters}>
                    Reset Filters
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
