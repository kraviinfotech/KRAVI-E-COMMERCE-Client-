const express = require('express');
const vendorService = require('../services/vendor.service');
const orderService = require('../services/order.service');

const router = express.Router();

router.get('/:vendorId/products', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorProducts(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.post('/:vendorId/products', async (req, res, next) => {
  try {
    const data = await vendorService.createVendorProduct(req.params.vendorId, req.body);
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.patch('/:vendorId/products/:productId', async (req, res, next) => {
  try {
    const data = await vendorService.updateVendorProduct(
      req.params.vendorId,
      req.params.productId,
      req.body,
    );
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.delete('/:vendorId/products/:productId', async (req, res, next) => {
  try {
    await vendorService.deleteVendorProduct(req.params.vendorId, req.params.productId);
    res.json({ success: true, message: 'Product removed' });
  } catch (e) {
    next(e);
  }
});

router.get('/:vendorId/orders', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorOrders(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.patch('/:vendorId/orders/:orderId', async (req, res, next) => {
  try {
    const data = await orderService.updateOrderStatus(req.params.orderId, req.body.status);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.get('/:vendorId/inventory', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorInventory(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.get('/:vendorId/earnings', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorEarnings(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.get('/:vendorId/returns', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorReturns(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.get('/:vendorId/shipments', async (req, res, next) => {
  try {
    res.json({ success: true, data: await vendorService.getVendorShipments(req.params.vendorId) });
  } catch (e) {
    next(e);
  }
});

router.put('/:vendorId/profile', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await vendorService.updateVendorProfile(req.params.vendorId, req.body),
    });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
