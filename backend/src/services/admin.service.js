const Product = require('../models/product.model');
const Category = require('../models/category.model');
const User = require('../models/user.model');
const Order = require('../models/order.model');
const Coupon = require('../models/coupon.model');
const ReturnRequest = require('../models/return.model');
const Review = require('../models/review.model');
const SupportTicket = require('../models/ticket.model');
const Setting = require('../models/setting.model');
const Notification = require('../models/notification.model');
const { shiprocket } = require('../integrations');
const { createHttpError, todayLabel } = require('../utils/identifier');
const { PRODUCT_STATUSES } = require('../constants/roles');

exports.getPlatformSummary = async () => {
  const [products, pendingProducts, orders, vendors, customers, orderAgg] = await Promise.all([
    Product.countDocuments({ isActive: true }),
    Product.countDocuments({ status: 'pending' }),
    Order.countDocuments(),
    User.countDocuments({ role: 'vendor' }),
    User.countDocuments({ role: 'customer' }),
    Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalSales: { $sum: { $multiply: ['$price', '$qty'] } } } },
    ]),
  ]);

  const totalSales = orderAgg[0]?.totalSales || 0;
  return { products, pendingProducts, orders, vendors, customers, totalSales };
};

exports.getAnalytics = async () => {
  const [summary, deliveredCount, cancelledCount] = await Promise.all([
    exports.getPlatformSummary(),
    Order.countDocuments({ status: 'Delivered' }),
    Order.countDocuments({ status: 'Cancelled' }),
  ]);
  const avgOrderValue = summary.orders > 0 ? Math.round(summary.totalSales / summary.orders) : 0;
  const fulfilmentRate =
    summary.orders > 0 ? Number(((deliveredCount / summary.orders) * 100).toFixed(1)) : 0;
  return {
    ...summary,
    avgOrderValue,
    fulfilmentRate,
    cancelledCount,
  };
};

exports.getAllProducts = () =>
  Product.find({ isActive: true }).populate('category', 'name slug').sort({ createdAt: -1 });

exports.createProduct = async (payload) => {
  const { category, ...body } = payload;
  const cat = await Category.findOne({
    $or: [
      { slug: String(category || '').toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      { name: category },
    ],
  });
  if (!cat) {
    throw createHttpError(400, 'Valid category is required');
  }
  const product = await Product.create({
    ...body,
    category: cat._id,
    slug: `${String(body.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    sku: body.sku || `CN-${Date.now()}`,
    status: 'approved',
    isActive: true,
  });
  return product.populate('category', 'name slug');
};

exports.updateProduct = async (productId, updates) => {
  const product = await Product.findByIdAndUpdate(productId, updates, { new: true }).populate(
    'category',
    'name slug',
  );
  if (!product) throw createHttpError(404, 'Product not found');
  return product;
};

exports.updateProductStatus = async (productId, status) => {
  if (!PRODUCT_STATUSES.includes(status)) {
    throw createHttpError(400, 'Invalid product status');
  }
  const product = await Product.findByIdAndUpdate(productId, { status }, { new: true });
  if (!product) throw createHttpError(404, 'Product not found');
  return product;
};

exports.getInventory = () =>
  Product.find({ isActive: true })
    .select('name sku vendorName stock category status')
    .populate('category', 'name')
    .sort({ stock: 1 });

exports.getAllCategories = () => Category.find({ isActive: true }).sort('name');

exports.createCategory = async ({ name }) => {
  if (!name?.trim()) throw createHttpError(400, 'Category name is required');
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return Category.create({ name: name.trim(), slug, isActive: true });
};

exports.getAllVendors = () =>
  User.find({ role: 'vendor' }).select('-passwordHash').sort({ createdAt: -1 });

exports.updateVendorStatus = async (vendorId, status) => {
  if (!['Active', 'Review', 'Suspended'].includes(status)) {
    throw createHttpError(400, 'Invalid vendor status');
  }
  const vendor = await User.findOneAndUpdate(
    { _id: vendorId, role: 'vendor' },
    { status },
    { new: true },
  ).select('-passwordHash');
  if (!vendor) throw createHttpError(404, 'Vendor not found');
  return vendor;
};

exports.getAllCustomers = () =>
  User.find({ role: 'customer' }).select('-passwordHash').sort({ createdAt: -1 });

exports.updateCustomerStatus = async (customerId, status) => {
  if (!['Active', 'Blocked'].includes(status)) {
    throw createHttpError(400, 'Invalid customer status');
  }
  const customer = await User.findOneAndUpdate(
    { _id: customerId, role: 'customer' },
    { status },
    { new: true },
  ).select('-passwordHash');
  if (!customer) throw createHttpError(404, 'Customer not found');
  return customer;
};

exports.getAllOrders = () => Order.find().sort({ createdAt: -1 });

exports.getPaymentsLedger = async () => {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100);
  return orders.map((o) => ({
    orderId: o._id,
    orderNumber: o.orderNumber,
    method: o.paymentMethod,
    amount: Number(o.price) * Number(o.qty || 1),
    status: o.paymentMethod === 'COD' && o.status !== 'Delivered' ? 'Pending' : 'Captured',
    createdAt: o.createdAt,
  }));
};

exports.getSettlements = async () => {
  const settings = await exports.getSettings();
  const commissionRate = Number(settings.commissionPct || 10) / 100;
  const rows = await Order.aggregate([
    { $match: { status: { $ne: 'Cancelled' } } },
    {
      $group: {
        _id: '$vendorId',
        gross: { $sum: { $multiply: ['$price', '$qty'] } },
        orders: { $sum: 1 },
      },
    },
  ]);

  return rows.map((r) => {
    const fee = Math.round(r.gross * commissionRate);
    return {
      vendorId: r._id,
      orders: r.orders,
      gross: r.gross,
      commission: fee,
      netPayout: r.gross - fee,
      status: 'Scheduled',
    };
  });
};

exports.getCoupons = () => Coupon.find().sort({ createdAt: -1 });

exports.createCoupon = async ({ code, discountPercent, minOrderAmount = 0 }) => {
  if (!code?.trim() || !discountPercent) {
    throw createHttpError(400, 'Coupon code and discountPercent are required');
  }
  return Coupon.create({
    code: code.trim().toUpperCase(),
    discountPercent: Number(discountPercent),
    minOrderAmount: Number(minOrderAmount || 0),
    isActive: true,
  });
};

exports.toggleCoupon = async (couponId) => {
  const coupon = await Coupon.findById(couponId);
  if (!coupon) throw createHttpError(404, 'Coupon not found');
  coupon.isActive = !coupon.isActive;
  await coupon.save();
  return coupon;
};

exports.getReturns = () => ReturnRequest.find().sort({ createdAt: -1 });

exports.updateReturnStatus = async (returnId, status) => {
  if (!['Requested', 'Approved', 'Rejected', 'Refunded'].includes(status)) {
    throw createHttpError(400, 'Invalid return status');
  }
  const ret = await ReturnRequest.findByIdAndUpdate(returnId, { status }, { new: true });
  if (!ret) throw createHttpError(404, 'Return request not found');
  return ret;
};

exports.getReviews = () => Review.find().sort({ createdAt: -1 });

exports.getSupportTickets = () => SupportTicket.find().sort({ createdAt: -1 });

exports.resolveSupportTicket = async (ticketId, status = 'Resolved') => {
  const ticket = await SupportTicket.findByIdAndUpdate(ticketId, { status }, { new: true });
  if (!ticket) throw createHttpError(404, 'Support ticket not found');
  return ticket;
};

exports.getSettings = async () => {
  let doc = await Setting.findOne({ key: 'platform' });
  if (!doc) {
    doc = await Setting.create({ key: 'platform' });
  }
  return doc;
};

exports.updateSettings = async (updates) => {
  const doc = await Setting.findOneAndUpdate(
    { key: 'platform' },
    { $set: updates },
    { new: true, upsert: true },
  );
  return doc;
};

exports.getNotifications = () =>
  Notification.find({ recipientRole: 'admin' }).sort({ createdAt: -1 }).limit(30);

exports.markNotificationRead = async (id) => {
  const doc = await Notification.findByIdAndUpdate(id, { isRead: true }, { new: true });
  if (!doc) throw createHttpError(404, 'Notification not found');
  return doc;
};

exports.dispatchOrder = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) throw createHttpError(404, 'Order not found');
  const shipment = await shiprocket.createShipment(order);
  order.status = 'Shipped';
  order.shippedAt = todayLabel();
  order.shipmentId = shipment.shipmentId || shipment.shipment_id || '';
  order.awbCode = shipment.awbCode || shipment.awb_code || '';
  await order.save();
  return { order, shipment };
};
