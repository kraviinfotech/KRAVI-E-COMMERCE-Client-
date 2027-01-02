const Category = require('../models/category.model');
const Product = require('../models/product.model');
const Order = require('../models/order.model');
const ReturnRequest = require('../models/return.model');
const User = require('../models/user.model');
const { geoapify } = require('../integrations');
const { createHttpError } = require('../utils/identifier');

exports.getVendorProducts = (vendorName) =>
  Product.find({ vendorName, isActive: true })
    .populate('category', 'name slug')
    .sort({ createdAt: -1 });

exports.createVendorProduct = async (vendorName, payload) => {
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
    vendorName,
    slug: `${String(body.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    sku: body.sku || `VN-${Date.now()}`,
    status: 'approved',
    isActive: true,
  });

  return product.populate('category', 'name slug');
};

exports.updateVendorProduct = async (vendorName, productId, updates) => {
  const product = await Product.findOneAndUpdate(
    { _id: productId, vendorName },
    updates,
    { new: true },
  ).populate('category', 'name slug');

  if (!product) {
    throw createHttpError(404, 'Vendor product not found');
  }
  return product;
};

exports.deleteVendorProduct = async (vendorName, productId) => {
  const product = await Product.findOneAndUpdate(
    { _id: productId, vendorName },
    { isActive: false },
    { new: true },
  );
  if (!product) {
    throw createHttpError(404, 'Vendor product not found');
  }
  return product;
};

exports.getVendorOrders = (vendorId) => Order.find({ vendorId }).sort({ createdAt: -1 });

exports.getVendorInventory = (vendorName) =>
  Product.find({ vendorName, isActive: true })
    .select('name sku stock category status')
    .populate('category', 'name')
    .sort({ stock: 1 });

exports.getVendorEarnings = async (vendorId) => {
  const orders = await Order.find({ vendorId, status: { $ne: 'Cancelled' } });
  const gross = orders.reduce((sum, o) => sum + Number(o.price) * Number(o.qty || 1), 0);
  const commission = Math.round(gross * 0.1);
  return {
    totalOrders: orders.length,
    grossRevenue: gross,
    commission,
    netEarnings: gross - commission,
  };
};

exports.getVendorReturns = (vendorId) =>
  ReturnRequest.find({ vendorId }).sort({ createdAt: -1 });

exports.getVendorShipments = (vendorId) =>
  Order.find({ vendorId, status: { $in: ['Accepted', 'Shipped', 'Delivered'] } }).sort({
    createdAt: -1,
  });

exports.updateVendorProfile = async (
  vendorId,
  { name, mobile, street = '', city = '', state = '', pin = '', serviceRadiusKm = 25 },
) => {
  const update = {
    serviceRadiusKm: Number(serviceRadiusKm || 25),
  };
  if (name?.trim()) update.name = name.trim();
  if (mobile?.trim()) update.mobile = mobile.trim();

  if (street || city || state || pin) {
    update.storeAddress = {
      street: String(street).trim(),
      city: String(city).trim(),
      state: String(state).trim(),
      pin: String(pin).trim(),
    };
    const coords = await geoapify.geocodeAddress(update.storeAddress);
    update.location = {
      type: 'Point',
      coordinates: [coords.lng, coords.lat],
    };
  }

  const user = await User.findOneAndUpdate(
    { role: 'vendor', $or: [{ mobile: vendorId }, { name: vendorId }] },
    update,
    { new: true },
  ).select('-passwordHash');
  if (!user) throw createHttpError(404, 'Vendor not found');
  return user;
};
