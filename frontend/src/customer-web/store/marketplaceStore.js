const KEY = 'cartnova-marketplace';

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
    status: 'Pending',
    joinedAt: '27 Dec 2026',
  },
];

const DEFAULT_PRODUCTS = [
  {
    id: 'vp-1',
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
    id: 'vp-2',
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
    id: 'vp-3',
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
    id: 'vp-4',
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

export function readMarketplace() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && Array.isArray(raw.products) && Array.isArray(raw.orders)) {
      return {
        vendors: Array.isArray(raw.vendors) && raw.vendors.length ? raw.vendors : DEFAULT_VENDORS,
        products: raw.products.length ? raw.products : DEFAULT_PRODUCTS,
        orders: raw.orders,
      };
    }
  } catch {}
  return {
    vendors: DEFAULT_VENDORS,
    products: DEFAULT_PRODUCTS,
    orders: DEFAULT_ORDERS,
  };
}

export function writeMarketplace(next) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('cartnova-marketplace-updated', { detail: next }));
  return next;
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

export function placeCustomerOrder({ cart, customer, address, paymentMethod }) {
  const state = readMarketplace();
  const createdAt = todayLabel();
  const newOrders = cart.map((item, i) => ({
    id: `CN-2026-${Math.floor(4900 + Math.random() * 5000)}-${i + 1}`,
    customerName: customer?.name || address.fullName || 'CartNova Customer',
    customerMobile: customer?.mobile || '',
    vendorMobile: item[11] || '9876543211',
    brand: item[5] || 'CartNova Select',
    name: item[0],
    image: item[4],
    qty: 1,
    price: Number(item[2]) || 0,
    status: 'Received',
    paymentMethod,
    address: `${address.street}, ${address.city} - ${address.pin}`,
    createdAt,
  }));
  const next = { ...state, orders: [...newOrders, ...state.orders] };
  writeMarketplace(next);
  return newOrders;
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
