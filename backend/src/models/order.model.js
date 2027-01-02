const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    customerName: { type: String, required: true, trim: true },
    customerMobile: { type: String, trim: true, default: '', index: true },
    vendorId: { type: String, required: true, index: true },
    brand: { type: String, default: 'CartNova Select' },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String, required: true },
    image: { type: String, default: '' },
    qty: { type: Number, required: true, min: 1, default: 1 },
    price: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, default: 'UPI / Cards' },
    address: { type: String, required: true },
    deliveryCity: { type: String, default: '' },
    deliveryPin: { type: String, default: '', index: true },
    assignedVendorName: { type: String, default: '' },
    distanceKm: { type: Number, default: null },
    shipmentId: { type: String, default: '' },
    awbCode: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Received', 'Accepted', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Received',
      index: true,
    },
    acceptedAt: String,
    shippedAt: String,
    deliveredAt: String,
    cancelledAt: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Order', orderSchema);
