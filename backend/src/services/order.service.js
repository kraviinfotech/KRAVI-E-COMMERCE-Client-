const Order = require('../models/order.model');
const Product = require('../models/product.model');
const User = require('../models/user.model');
const Notification = require('../models/notification.model');
const taskQueue = require('../queues/task.queue');
const { emitOrderUpdate } = require('../sockets/order.socket');
const { geoapify } = require('../integrations');
const { todayLabel } = require('../utils/identifier');
const { ORDER_STATUSES } = require('../constants/roles');

async function findNearestVendor({ deliveryAddress = {}, fallbackVendorId = '9876543211' }) {
  const vendors = await User.find({ role: 'vendor', status: 'Active' }).select(
    'name mobile storeAddress serviceRadiusKm location',
  );
  if (!vendors.length) {
    return {
      vendorId: fallbackVendorId,
      vendorName: 'CartNova Partner Store',
      distanceKm: null,
    };
  }

  const cleanPin = String(deliveryAddress.pin || '').trim();
  const cleanCity = String(deliveryAddress.city || '').trim().toLowerCase();

  // Layer 1: Exact PIN match, then exact City match
  if (cleanPin) {
    const pinMatch = vendors.find((v) => v.storeAddress?.pin === cleanPin);
    if (pinMatch) {
      return {
        vendorId: pinMatch.mobile || String(pinMatch._id),
        vendorName: pinMatch.name,
        distanceKm: 0,
      };
    }
  }

  if (cleanCity) {
    const cityMatch = vendors.find(
      (v) => v.storeAddress?.city && v.storeAddress.city.toLowerCase() === cleanCity,
    );
    if (cityMatch) {
      return {
        vendorId: cityMatch.mobile || String(cityMatch._id),
        vendorName: cityMatch.name,
        distanceKm: 1,
      };
    }
  }

  // Layer 2: Background Geoapify geocoding -> nearest vendor within serviceRadiusKm
  const customerCoords = await geoapify.geocodeAddress(deliveryAddress);
  const targetPoint = [customerCoords.lng, customerCoords.lat];

  let best = null;
  for (const v of vendors) {
    const coords = v.location?.coordinates;
    if (!Array.isArray(coords) || coords.length < 2 || (coords[0] === 0 && coords[1] === 0)) {
      continue;
    }
    const dist = geoapify.haversineKm(targetPoint, coords);
    const radius = Number(v.serviceRadiusKm || 25);
    if (dist <= radius && (!best || dist < best.distanceKm)) {
      best = {
        vendorId: v.mobile || String(v._id),
        vendorName: v.name,
        distanceKm: dist,
      };
    }
  }

  if (best) return best;

  const first = vendors[0];
  return {
    vendorId: first.mobile || fallbackVendorId,
    vendorName: first.name,
    distanceKm: null,
  };
}

async function createOrders({
  items = [],
  customer = {},
  address = '',
  deliveryAddress = null,
  paymentMethod = 'UPI / Cards',
}) {
  const addrString =
    typeof address === 'string'
      ? address
      : `${address.street || ''}, ${address.city || ''}${address.state ? `, ${address.state}` : ''} - ${address.pin || ''}`.trim();

  if (!Array.isArray(items) || items.length === 0 || !addrString) {
    const err = new Error('Order items and delivery address are required');
    err.status = 400;
    throw err;
  }

  const parsedDelivery =
    deliveryAddress ||
    (typeof address === 'object' && address !== null
      ? address
      : { street: addrString, city: '', state: '', pin: '' });

  const nearest = await findNearestVendor({
    deliveryAddress: parsedDelivery,
    fallbackVendorId: items[0]?.vendorId || items[0]?.vendorMobile || '9876543211',
  });

  const created = [];
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const qty = Math.max(1, Number(item.qty || 1));
    const order = await Order.create({
      orderNumber: `CN-${Date.now().toString().slice(-6)}-${i + 1}`,
      customerId: customer.id || undefined,
      customerName: customer.name || parsedDelivery.fullName || 'CartNova Customer',
      customerMobile: customer.mobile || parsedDelivery.phone || '',
      vendorId: nearest.vendorId,
      assignedVendorName: nearest.vendorName,
      distanceKm: nearest.distanceKm,
      brand: item.brand || nearest.vendorName || 'CartNova Select',
      productId: item.productId || undefined,
      productName: item.name,
      image: item.image || '',
      qty,
      price: Number(item.price || 0),
      paymentMethod,
      address: addrString,
      deliveryCity: parsedDelivery.city || '',
      deliveryPin: parsedDelivery.pin || '',
      status: 'Received',
    });

    if (item.productId) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -qty } }).catch(() => {});
    }
    taskQueue.enqueue('order.created', { customerEmail: customer.email, order });
    emitOrderUpdate(order);
    created.push(order);
  }

  return created;
}

async function getCustomerOrders(customerIdentifier) {
  const clean = String(customerIdentifier || '').trim();
  if (!clean) return [];
  return Order.find({
    $or: [{ customerMobile: clean }, { customerId: clean.match(/^[0-9a-fA-F]{24}$/) ? clean : null }],
  }).sort({ createdAt: -1 });
}

async function updateOrderStatus(orderId, status) {
  if (!ORDER_STATUSES.includes(status)) {
    const err = new Error('Invalid order status');
    err.status = 400;
    throw err;
  }
  const stamp = todayLabel();
  const update = { status };
  if (status === 'Accepted') update.acceptedAt = stamp;
  if (status === 'Shipped') update.shippedAt = stamp;
  if (status === 'Delivered') update.deliveredAt = stamp;
  if (status === 'Cancelled') update.cancelledAt = stamp;

  const order = await Order.findByIdAndUpdate(orderId, update, { new: true });
  if (!order) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }

  if (status === 'Accepted') {
    await Notification.create({
      recipientRole: 'admin',
      type: 'order_accepted',
      title: `Order ${order.orderNumber} accepted`,
      message: `${order.assignedVendorName || order.brand} accepted ${order.productName} — Ready for dispatch`,
      orderId: order._id,
      orderNumber: order.orderNumber,
      vendorId: order.vendorId,
    }).catch(() => {});
  }

  taskQueue.enqueue('order.statusChanged', { order });
  emitOrderUpdate(order);
  return order;
}

module.exports = {
  findNearestVendor,
  createOrders,
  getCustomerOrders,
  updateOrderStatus,
};
