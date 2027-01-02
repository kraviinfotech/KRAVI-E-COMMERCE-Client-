const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema(
  {
    returnNumber: { type: String, required: true, unique: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    orderNumber: { type: String, required: true },
    vendorId: { type: String, default: '9876543211', index: true },
    customerName: { type: String, default: 'Customer' },
    reason: { type: String, required: true },
    refundAmount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['Requested', 'Approved', 'Rejected', 'Refunded'],
      default: 'Requested',
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('ReturnRequest', returnSchema);
