const express = require('express');
const Order = require('../models/order.model');
const { shiprocket } = require('../integrations');

const router = express.Router();

router.post('/create', async (req, res, next) => {
  try {
    const order = req.body.orderId ? await Order.findById(req.body.orderId) : req.body.order;
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found for shipment' });
    }
    const data = await shiprocket.createShipment(order);
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.get('/track/:awb', async (req, res, next) => {
  try {
    const data = await shiprocket.trackShipment(req.params.awb);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
