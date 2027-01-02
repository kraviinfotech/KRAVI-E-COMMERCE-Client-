const express = require('express');
const { razorpay } = require('../integrations');

const router = express.Router();

router.post('/create-order', async (req, res, next) => {
  try {
    const data = await razorpay.createRazorpayOrder({
      amountInRupees: req.body.amount,
      receipt: req.body.receipt,
      notes: req.body.notes,
    });
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.post('/verify', (req, res) => {
  const valid = razorpay.verifyPaymentSignature(req.body || {});
  if (!valid) {
    return res.status(400).json({ success: false, message: 'Invalid payment signature' });
  }
  res.json({ success: true, verified: true });
});

module.exports = router;
