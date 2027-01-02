const express = require('express');
const orderService = require('../services/order.service');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const data = await orderService.createOrders(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.get('/customer/:customerId', async (req, res, next) => {
  try {
    const data = await orderService.getCustomerOrders(req.params.customerId);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.patch('/:orderId/status', async (req, res, next) => {
  try {
    const data = await orderService.updateOrderStatus(req.params.orderId, req.body.status);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
