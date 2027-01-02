const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'platform' },
    storeName: { type: String, default: 'CartNova Marketplace' },
    supportEmail: { type: String, default: 'support@cartnova.in' },
    supportPhone: { type: String, default: '+91 98765 43210' },
    freeDeliveryMin: { type: Number, default: 999 },
    commissionPct: { type: Number, default: 10 },
    notifyEmail: { type: Boolean, default: true },
    banners: {
      type: Array,
      default: [
        { id: 'b-1', title: 'Upgrade Your Lifestyle', slot: 'Hero Slide 1', active: true },
        { id: 'b-2', title: 'Tech & Audio Edit', slot: 'Hero Slide 2', active: true },
        { id: 'b-3', title: 'New User 10% OFF (CNNEW10)', slot: 'Top Promo Strip', active: true },
      ],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Setting', settingSchema);
