const KEY = 'cartnova-marketplace';
const CATALOG_VERSION = 3;

const DEFAULT_VENDORS = [
  {
    id: 'v-urban',
    name: 'Urban Loom',
    owner: 'Rohan Sharma',
    mobile: '9876543211',
    category: "Men's Fashion",
    status: 'Active',
    joinedAt: '12 Jan 2026',
  },
  {
    id: 'v-nora',
    name: 'Nora Studio',
    owner: 'Meera Kapoor',
    mobile: '9876543215',
    category: "Women's Fashion",
    status: 'Active',
    joinedAt: '22 Jan 2026',
  },
  {
    id: 'v-kiddo',
    name: 'Kiddo Corner',
    owner: 'Vikram Joshi',
    mobile: '9876543216',
    category: "Kids' Wear",
    status: 'Active',
    joinedAt: '01 Feb 2026',
  },
  {
    id: 'v-stride',
    name: 'Stride Lab',
    owner: 'Priya Patel',
    mobile: '9876543212',
    category: 'Footwear',
    status: 'Active',
    joinedAt: '05 Feb 2026',
  },
  {
    id: 'v-nova',
    name: 'Nova Tech',
    owner: 'Amit Verma',
    mobile: '9876543213',
    category: 'Electronics',
    status: 'Active',
    joinedAt: '18 Mar 2026',
  },
  {
    id: 'v-glow',
    name: 'Glow Theory',
    owner: 'Neha Singh',
    mobile: '9876543214',
    category: 'Beauty & Personal Care',
    status: 'Active',
    joinedAt: '27 Dec 2026',
  },
  {
    id: 'v-home',
    name: 'HomeCraft',
    owner: 'Suresh Nair',
    mobile: '9876543217',
    category: 'Home & Kitchen',
    status: 'Active',
    joinedAt: '10 Apr 2026',
  },
];

const DEFAULT_PRODUCTS = [
  // Men's Fashion (Gents Clothes)
  {
    id: 'vp-men-1',
    vendorMobile: '9876543211',
    brand: 'Urban Loom',
    name: "Men's Classic Denim Jacket",
    category: "Men's Fashion",
    price: 1799,
    mrp: 2999,
    stock: 48,
    image: '/p0.png',
    status: 'Active',
    description: 'Classic indigo denim jacket crafted for everyday comfort and style.',
  },
  {
    id: 'vp-men-2',
    vendorMobile: '9876543211',
    brand: 'Urban Loom',
    name: "Men's Cotton Oxford Shirt",
    category: "Men's Fashion",
    price: 1199,
    mrp: 1999,
    stock: 62,
    image: '/cat0.png',
    status: 'Active',
    description: 'Breathable pure cotton full-sleeve shirt for office and weekend wear.',
  },
  {
    id: 'vp-men-3',
    vendorMobile: '9876543211',
    brand: 'Urban Loom',
    name: "Men's Slim Fit Chinos",
    category: "Men's Fashion",
    price: 1499,
    mrp: 2499,
    stock: 40,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Stretch cotton slim-fit trousers with clean tailored finish.',
  },
  {
    id: 'vp-men-4',
    vendorMobile: '9876543211',
    brand: 'Urban Loom',
    name: "Men's Pique Polo T-Shirt",
    category: "Men's Fashion",
    price: 799,
    mrp: 1399,
    stock: 85,
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Soft breathable cotton polo t-shirt with ribbed collar.',
  },

  // Women's Fashion (Ladies Clothes)
  {
    id: 'vp-women-1',
    vendorMobile: '9876543215',
    brand: 'Nora Studio',
    name: "Women's Printed Summer Dress",
    category: "Women's Fashion",
    price: 1299,
    mrp: 2299,
    stock: 54,
    image: '/cat1.png',
    status: 'Active',
    description: 'Lightweight flattering summer dress ideal for brunch and daily wear.',
  },
  {
    id: 'vp-women-2',
    vendorMobile: '9876543215',
    brand: 'Nora Studio',
    name: "Women's Embroidered Kurta Set",
    category: "Women's Fashion",
    price: 1899,
    mrp: 3499,
    stock: 36,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Festive cotton-silk kurta set paired with matching dupatta and trousers.',
  },
  {
    id: 'vp-women-3',
    vendorMobile: '9876543215',
    brand: 'Nora Studio',
    name: "Women's High-Waist Denim Jeans",
    category: "Women's Fashion",
    price: 1599,
    mrp: 2699,
    stock: 44,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Comfortable stretch denim with modern straight high-rise fit.',
  },
  {
    id: 'vp-women-4',
    vendorMobile: '9876543215',
    brand: 'Nora Studio',
    name: 'Festive Silk Blend Saree',
    category: "Women's Fashion",
    price: 2499,
    mrp: 4999,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Graceful woven silk-blend saree with matching blouse piece.',
  },

  // Kids' Wear
  {
    id: 'vp-kids-1',
    vendorMobile: '9876543216',
    brand: 'Kiddo Corner',
    name: 'Kids Bear Print Hoodie',
    category: "Kids' Wear",
    price: 899,
    mrp: 1599,
    stock: 50,
    image: '/cat2.png',
    status: 'Active',
    description: 'Warm cozy fleece hoodie with cute bear print for everyday play.',
  },
  {
    id: 'vp-kids-2',
    vendorMobile: '9876543216',
    brand: 'Kiddo Corner',
    name: 'Kids Cotton Party Dress',
    category: "Kids' Wear",
    price: 1099,
    mrp: 1999,
    stock: 35,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Soft breathable cotton frock designed for birthdays and celebrations.',
  },
  {
    id: 'vp-kids-3',
    vendorMobile: '9876543216',
    brand: 'Kiddo Corner',
    name: 'Boys Denim Casual Set',
    category: "Kids' Wear",
    price: 1249,
    mrp: 2199,
    stock: 28,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Stylish tee and soft denim joggers combo for active kids.',
  },

  // Footwear (Shoes & Slippers)
  {
    id: 'vp-foot-1',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: 'Sports Running Shoes',
    category: 'Footwear',
    price: 2599,
    mrp: 3999,
    stock: 32,
    image: '/p1.png',
    status: 'Active',
    description: 'Breathable mesh running shoes with cushioned EVA midsole.',
  },
  {
    id: 'vp-foot-2',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: "Men's Everyday Comfort Slippers",
    category: 'Footwear',
    price: 499,
    mrp: 899,
    stock: 110,
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Ultra-soft anti-slip EVA flip-flop slippers for home and casual outings.',
  },
  {
    id: 'vp-foot-3',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: "Women's Strappy Heel Sandals",
    category: 'Footwear',
    price: 1399,
    mrp: 2499,
    stock: 46,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Elegant cushioned strap sandals with steady block heel for parties & work.',
  },
  {
    id: 'vp-foot-4',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: 'Casual White Sneakers',
    category: 'Footwear',
    price: 1699,
    mrp: 2799,
    stock: 55,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Classic lightweight sneakers that pair effortlessly with jeans or dresses.',
  },
  {
    id: 'vp-foot-5',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: 'Soft Cloud House Slippers',
    category: 'Footwear',
    price: 599,
    mrp: 1099,
    stock: 92,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Ergonomic thick-sole slide slippers for all-day indoor comfort.',
  },

  // Beauty & Personal Care (Makeup & Skincare)
  {
    id: 'vp-beauty-1',
    vendorMobile: '9876543214',
    brand: 'Glow Theory',
    name: 'Face Care Combo',
    category: 'Beauty & Personal Care',
    price: 1099,
    mrp: 1999,
    stock: 90,
    image: '/p3.png',
    status: 'Active',
    description: 'Complete 3-step skincare combo for daily cleansing and hydration.',
  },
  {
    id: 'vp-beauty-2',
    vendorMobile: '9876543214',
    brand: 'Glow Theory',
    name: 'Matte Liquid Lipstick Set',
    category: 'Beauty & Personal Care',
    price: 699,
    mrp: 1299,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Long-lasting smudge-proof matte lipstick combo in 4 flattering shades.',
  },
  {
    id: 'vp-beauty-3',
    vendorMobile: '9876543214',
    brand: 'Glow Theory',
    name: 'All-in-One Makeup Kit',
    category: 'Beauty & Personal Care',
    price: 1499,
    mrp: 2999,
    stock: 58,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Eyeshadow palette, compact, blush, mascara and soft brush set.',
  },
  {
    id: 'vp-beauty-4',
    vendorMobile: '9876543214',
    brand: 'Glow Theory',
    name: 'Vitamin C Glow Serum',
    category: 'Beauty & Personal Care',
    price: 549,
    mrp: 999,
    stock: 76,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Brightening Vitamin C & Hyaluronic Acid daily serum for radiant skin.',
  },

  // Electronics
  {
    id: 'vp-elec-1',
    vendorMobile: '9876543213',
    brand: 'Nova Tech',
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2159,
    mrp: 2999,
    stock: 64,
    image: '/p2.png',
    status: 'Active',
    description: 'Deep bass wireless headphones with 40H playtime and soft earcups.',
  },
  {
    id: 'vp-elec-2',
    vendorMobile: '9876543213',
    brand: 'Nova Tech',
    name: 'Smartwatch Pro',
    category: 'Electronics',
    price: 3499,
    mrp: 4999,
    stock: 41,
    image: '/p4.png',
    status: 'Active',
    description: 'AMOLED display smartwatch with Bluetooth calling and health tracking.',
  },
  {
    id: 'vp-elec-3',
    vendorMobile: '9876543213',
    brand: 'Nova Tech',
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 1599,
    mrp: 2499,
    stock: 52,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Compact waterproof speaker with punchy stereo bass.',
  },

  // Grocery & Essentials
  {
    id: 'vp-groc-1',
    vendorMobile: '9876543217',
    brand: 'HomeCraft',
    name: 'Premium Grocery Essentials Combo',
    category: 'Grocery & Essentials',
    price: 899,
    mrp: 1299,
    stock: 130,
    image: '/cat6.png',
    status: 'Active',
    description: 'Everyday pantry staples including rice, cooking oil and fresh spices.',
  },
  {
    id: 'vp-groc-2',
    vendorMobile: '9876543217',
    brand: 'HomeCraft',
    name: 'Organic Green Tea Pack',
    category: 'Grocery & Essentials',
    price: 399,
    mrp: 599,
    stock: 95,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Refreshing antioxidant-rich whole-leaf organic green tea.',
  },

  // Home & Kitchen
  {
    id: 'vp-home-1',
    vendorMobile: '9876543217',
    brand: 'HomeCraft',
    name: 'Digital Air Fryer 4.5L',
    category: 'Home & Kitchen',
    price: 4799,
    mrp: 7999,
    stock: 25,
    image: '/p5.png',
    status: 'Active',
    description: '4.5L digital air fryer for healthy, oil-free crispy meals.',
  },
  {
    id: 'vp-home-2',
    vendorMobile: '9876543217',
    brand: 'HomeCraft',
    name: 'Ceramic Coffee Mug Set (4 Pcs)',
    category: 'Home & Kitchen',
    price: 649,
    mrp: 1199,
    stock: 72,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Minimal handcrafted stoneware mugs for tea and coffee.',
  },

  // Watches & Accessories
  {
    id: 'vp-acc-1',
    vendorMobile: '9876543213',
    brand: 'Nova Tech',
    name: 'Classic Watch & Sunglasses Combo',
    category: 'Watches & Accessories',
    price: 1999,
    mrp: 3999,
    stock: 38,
    image: '/cat8.png',
    status: 'Active',
    description: 'Minimalist analog leather watch paired with UV-400 sunglasses.',
  },
  {
    id: 'vp-bag-1',
    vendorMobile: '9876543215',
    brand: 'Nora Studio',
    name: "Women's Everyday Tote Handbag",
    category: 'Bags & Luggage',
    price: 1299,
    mrp: 2299,
    stock: 42,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80',
    status: 'Active',
    description: 'Spacious faux-leather tote handbag ideal for office and shopping.',
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'CN-2026-4812',
    customerName: 'Babita Verma',
    customerMobile: '9876501122',
    vendorMobile: '9876543211',
    brand: 'Urban Loom',
    name: "Men's Classic Denim Jacket",
    qty: 1,
    price: 1799,
    status: 'Received',
    paymentMethod: 'UPI / Cards',
    address: 'Indirapuram, Ghaziabad - 201014',
    createdAt: '29 Dec 2026',
  },
  {
    id: 'CN-2026-4804',
    customerName: 'Rahul Mehta',
    customerMobile: '9811223344',
    vendorMobile: '9876543213',
    brand: 'Nova Tech',
    name: 'Wireless Headphones',
    qty: 1,
    price: 2159,
    status: 'Accepted',
    paymentMethod: 'Cash on Delivery',
    address: 'Sector 62, Noida - 201309',
    createdAt: '28 Dec 2026',
    acceptedAt: '28 Dec 2026',
  },
  {
    id: 'CN-2026-4798',
    customerName: 'Ananya Gupta',
    customerMobile: '9822334455',
    vendorMobile: '9876543212',
    brand: 'Stride Lab',
    name: 'Sports Running Shoes',
    qty: 1,
    price: 2599,
    status: 'Delivered',
    paymentMethod: 'UPI / Cards',
    address: 'Vasant Kunj, New Delhi - 110070',
    createdAt: '24 Dec 2026',
    deliveredAt: '27 Dec 2026',
  },
];

function todayLabel() {
  return new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function isOldDemoProduct(id) {
  return (
    typeof id === 'string' &&
    (id === 'vp-1' ||
      id === 'vp-2' ||
      id === 'vp-3' ||
      id === 'vp-4' ||
      /^vp-(men|women|kids|foot|beauty|elec|groc|home|acc|bag)-/.test(id))
  );
}

function isOldDemoOrder(id) {
  return id === 'CN-2026-4812' || id === 'CN-2026-4804' || id === 'CN-2026-4798';
}

function normalizeCategory(cat) {
  return typeof cat === 'string' ? cat.replace(/’/g, "'").trim() : cat;
}

function collectLegacyVendorProducts() {
  const legacy = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('cartnova-vendor-')) {
        const vendorMobile = k.replace('cartnova-vendor-', '');
        const parsed = JSON.parse(localStorage.getItem(k) || 'null');
        if (Array.isArray(parsed?.products)) {
          parsed.products.forEach((p) => {
            if (p && p.id && p.id !== 'p1' && p.name) {
              legacy.push({
                ...p,
                vendorMobile: p.vendorMobile || vendorMobile,
                category: normalizeCategory(p.category || "Men's Fashion"),
                status: p.status || 'Active',
              });
            }
          });
        }
      }
    }
  } catch {}
  return legacy;
}

export function readMarketplace() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    const legacyProducts = collectLegacyVendorProducts();
    if (raw && raw.version === CATALOG_VERSION && Array.isArray(raw.products) && Array.isArray(raw.orders)) {
      const existingIds = new Set(raw.products.map((p) => p.id));
      const extraLegacy = legacyProducts.filter((p) => !existingIds.has(p.id));
      const mergedProducts = [...extraLegacy, ...raw.products].map((p) => ({
        ...p,
        category: normalizeCategory(p.category),
      }));
      if (extraLegacy.length > 0) {
        const next = {
          version: CATALOG_VERSION,
          vendors: Array.isArray(raw.vendors) && raw.vendors.length ? raw.vendors : DEFAULT_VENDORS,
          products: mergedProducts,
          orders: raw.orders,
        };
        localStorage.setItem(KEY, JSON.stringify(next));
        return next;
      }
      return {
        version: CATALOG_VERSION,
        vendors: Array.isArray(raw.vendors) && raw.vendors.length ? raw.vendors : DEFAULT_VENDORS,
        products: mergedProducts,
        orders: raw.orders,
      };
    }
    const cleanProducts = Array.isArray(raw?.products)
      ? raw.products.filter((p) => !isOldDemoProduct(p.id))
      : [];
    const cleanIds = new Set(cleanProducts.map((p) => p.id));
    const combinedProducts = [
      ...legacyProducts.filter((p) => !cleanIds.has(p.id)),
      ...cleanProducts,
    ].map((p) => ({
      ...p,
      category: normalizeCategory(p.category),
    }));
    const cleanOrders = Array.isArray(raw?.orders)
      ? raw.orders.filter((o) => !isOldDemoOrder(o.id))
      : [];
    const existingVendors = Array.isArray(raw?.vendors) && raw.vendors.length
      ? raw.vendors
      : DEFAULT_VENDORS;
    const cleaned = {
      version: CATALOG_VERSION,
      vendors: existingVendors,
      products: combinedProducts,
      orders: cleanOrders,
    };
    localStorage.setItem(KEY, JSON.stringify(cleaned));
    return cleaned;
  } catch {}
  return {
    version: CATALOG_VERSION,
    vendors: DEFAULT_VENDORS,
    products: [],
    orders: [],
  };
}

export function writeMarketplace(next) {
  const payload = { version: CATALOG_VERSION, ...next };
  localStorage.setItem(KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent('cartnova-marketplace-updated', { detail: payload }));
  try {
    const ch = new BroadcastChannel('cartnova-sync');
    ch.postMessage(payload);
    ch.close();
  } catch {}
  return payload;
}

export function ensureVendorExists(user) {
  if (!user || user.role !== 'vendor') return;
  const state = readMarketplace();
  const exists = state.vendors.some((v) => v.mobile === user.mobile);
  if (!exists) {
    state.vendors = [
      {
        id: `v-${Date.now()}`,
        name: user.name || 'Vendor Store',
        owner: user.name || 'Vendor',
        mobile: user.mobile,
        category: 'General',
        status: 'Active',
        joinedAt: todayLabel(),
      },
      ...state.vendors,
    ];
    writeMarketplace(state);
  }
}

export function upsertVendorProduct(product) {
  const state = readMarketplace();
  const idx = state.products.findIndex((p) => p.id === product.id);
  const nextProduct = { status: 'Active', ...product };
  const products =
    idx >= 0
      ? state.products.map((p, i) => (i === idx ? nextProduct : p))
      : [nextProduct, ...state.products];
  return writeMarketplace({ ...state, products });
}

export function deleteVendorProduct(productId) {
  const state = readMarketplace();
  return writeMarketplace({
    ...state,
    products: state.products.filter((p) => p.id !== productId),
  });
}

export function setProductStatus(productId, status) {
  const state = readMarketplace();
  return writeMarketplace({
    ...state,
    products: state.products.map((p) => (p.id === productId ? { ...p, status } : p)),
  });
}

export function setVendorStatus(vendorId, status) {
  const state = readMarketplace();
  return writeMarketplace({
    ...state,
    vendors: state.vendors.map((v) => (v.id === vendorId ? { ...v, status } : v)),
  });
}

export function placeCustomerOrder({ cart, customer, address, paymentMethod, discountRate = 0 }) {
  const state = readMarketplace();
  const createdAt = todayLabel();
  const newOrders = cart.map((entry, i) => {
    const item = entry.product || entry;
    const qty = Number(entry.qty || 1);
    const unitPrice = Number(item[2]) || 0;
    const finalUnitPrice =
      discountRate > 0 ? Math.round(unitPrice * (1 - discountRate)) : unitPrice;
    return {
      id: `CN-2026-${Math.floor(4900 + Math.random() * 5000)}-${i + 1}`,
      customerName: customer?.name || address.fullName || 'CartNova Customer',
      customerMobile: customer?.mobile || address.phone || '',
      vendorMobile: item[11] || '9876543211',
      brand: item[5] || 'CartNova Select',
      name: item[0],
      image: item[4],
      qty,
      price: finalUnitPrice,
      status: 'Received',
      paymentMethod,
      address: `${address.street}, ${address.city}${address.state ? `, ${address.state}` : ''} - ${address.pin}`,
      createdAt,
    };
  });

  // Decrement stock on matching vendor products
  const products = state.products.map((p) => {
    const orderedQty = cart.reduce((sum, entry) => {
      const item = entry.product || entry;
      const qty = Number(entry.qty || 1);
      return item[9] === p.id ? sum + qty : sum;
    }, 0);
    return orderedQty > 0 ? { ...p, stock: Math.max(0, Number(p.stock || 0) - orderedQty) } : p;
  });

  const next = { ...state, products, orders: [...newOrders, ...state.orders] };
  writeMarketplace(next);
  return newOrders;
}

const ADDR_KEY = 'cartnova-addresses';

export function readAddresses(mobile = 'guest') {
  try {
    const all = JSON.parse(localStorage.getItem(ADDR_KEY) || '{}');
    return Array.isArray(all[mobile]) ? all[mobile] : [];
  } catch {
    return [];
  }
}

export function saveAddress(mobile = 'guest', addr) {
  try {
    const all = JSON.parse(localStorage.getItem(ADDR_KEY) || '{}');
    const list = Array.isArray(all[mobile]) ? all[mobile] : [];
    const entry = {
      id: addr.id || `addr-${Date.now()}`,
      label: addr.label || 'Home',
      fullName: addr.fullName,
      phone: addr.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state || '',
      pin: addr.pin,
    };
    const nextList = addr.id
      ? list.map((a) => (a.id === addr.id ? entry : a))
      : [entry, ...list];
    all[mobile] = nextList;
    localStorage.setItem(ADDR_KEY, JSON.stringify(all));
    return nextList;
  } catch {
    return [];
  }
}

export function deleteAddress(mobile = 'guest', id) {
  try {
    const all = JSON.parse(localStorage.getItem(ADDR_KEY) || '{}');
    const list = Array.isArray(all[mobile]) ? all[mobile] : [];
    all[mobile] = list.filter((a) => a.id !== id);
    localStorage.setItem(ADDR_KEY, JSON.stringify(all));
    return all[mobile];
  } catch {
    return [];
  }
}

export function updateOrderStatus(orderId, status) {
  const state = readMarketplace();
  const stamp = todayLabel();
  const orders = state.orders.map((o) => {
    if (o.id !== orderId) return o;
    const extra = {};
    if (status === 'Accepted') extra.acceptedAt = stamp;
    if (status === 'Shipped') extra.shippedAt = stamp;
    if (status === 'Delivered') extra.deliveredAt = stamp;
    if (status === 'Cancelled') extra.cancelledAt = stamp;
    return { ...o, status, ...extra };
  });
  return writeMarketplace({ ...state, orders });
}

export function updateMarketplace(change) {
  const current = readMarketplace();
  const next = { ...current, ...change };
  return writeMarketplace(next);
}
