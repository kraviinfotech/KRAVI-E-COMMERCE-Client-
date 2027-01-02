const express = require('express');
const Coupon = require('../models/coupon.model');
const ReturnRequest = require('../models/return.model');
const Review = require('../models/review.model');
const SupportTicket = require('../models/ticket.model');
const adminService = require('../services/admin.service');

const router = express.Router();

router.get('/banners', async (req, res, next) => {
  try {
    const settings = await adminService.getSettings();
    res.json({ success: true, data: settings.banners || [] });
  } catch (e) {
    next(e);
  }
});

router.post('/coupons/validate', async (req, res, next) => {
  try {
    const code = String(req.body?.code || '').trim().toUpperCase();
    const orderTotal = Number(req.body?.orderTotal || 0);
    if (!code) {
      return res.status(400).json({ success: false, message: 'Coupon code is required' });
    }
    const coupon = await Coupon.findOne({ code, isActive: true });
    if (!coupon) {
      if (code === 'CNNEW10') {
        return res.json({ success: true, data: { code: 'CNNEW10', discountPercent: 10 } });
      }
      return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
    }
    if (orderTotal < coupon.minOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order ₹${coupon.minOrderAmount} required for ${coupon.code}`,
      });
    }
    res.json({ success: true, data: coupon });
  } catch (e) {
    next(e);
  }
});

router.post('/returns', async (req, res, next) => {
  try {
    const { orderId, orderNumber, vendorId, customerName, reason, refundAmount } = req.body || {};
    if (!orderNumber || !reason) {
      return res.status(400).json({ success: false, message: 'Order number and reason are required' });
    }
    const data = await ReturnRequest.create({
      returnNumber: `RET-${Date.now().toString().slice(-6)}`,
      orderId,
      orderNumber,
      vendorId: vendorId || '9876543211',
      customerName: customerName || 'Customer',
      reason,
      refundAmount: Number(refundAmount || 0),
    });
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.post('/reviews', async (req, res, next) => {
  try {
    const { productId, productName, customerName, rating, comment } = req.body || {};
    if (!productName || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'Product, rating and comment are required' });
    }
    const data = await Review.create({
      productId,
      productName,
      customerName: customerName || 'Customer',
      rating: Number(rating),
      comment,
    });
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.post('/support-tickets', async (req, res, next) => {
  try {
    const { customerName, customerEmail, subject, message } = req.body || {};
    if (!message?.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }
    const data = await SupportTicket.create({
      ticketNumber: `TKT-${Date.now().toString().slice(-6)}`,
      customerName: customerName || 'Guest',
      customerEmail: customerEmail || '',
      subject: subject || 'Customer Support Inquiry',
      message: message.trim(),
    });
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
