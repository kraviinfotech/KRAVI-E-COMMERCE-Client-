const express = require('express');
const adminService = require('../services/admin.service');

const router = express.Router();

router.get('/summary', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getPlatformSummary() });
  } catch (e) {
    next(e);
  }
});

router.get('/analytics', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAnalytics() });
  } catch (e) {
    next(e);
  }
});

router.get('/products', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAllProducts() });
  } catch (e) {
    next(e);
  }
});

router.post('/products', async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: await adminService.createProduct(req.body) });
  } catch (e) {
    next(e);
  }
});

router.put('/products/:productId', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.updateProduct(req.params.productId, req.body) });
  } catch (e) {
    next(e);
  }
});

router.patch('/products/:productId', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await adminService.updateProductStatus(req.params.productId, req.body.status),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/inventory', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getInventory() });
  } catch (e) {
    next(e);
  }
});

router.get('/categories', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAllCategories() });
  } catch (e) {
    next(e);
  }
});

router.post('/categories', async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: await adminService.createCategory(req.body) });
  } catch (e) {
    next(e);
  }
});

router.get('/vendors', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAllVendors() });
  } catch (e) {
    next(e);
  }
});

router.patch('/vendors/:vendorId', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await adminService.updateVendorStatus(req.params.vendorId, req.body.status),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/customers', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAllCustomers() });
  } catch (e) {
    next(e);
  }
});

router.patch('/customers/:customerId', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await adminService.updateCustomerStatus(req.params.customerId, req.body.status),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/orders', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getAllOrders() });
  } catch (e) {
    next(e);
  }
});

router.get('/payments', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getPaymentsLedger() });
  } catch (e) {
    next(e);
  }
});

router.get('/settlements', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getSettlements() });
  } catch (e) {
    next(e);
  }
});

router.get('/coupons', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getCoupons() });
  } catch (e) {
    next(e);
  }
});

router.post('/coupons', async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: await adminService.createCoupon(req.body) });
  } catch (e) {
    next(e);
  }
});

router.patch('/coupons/:couponId/toggle', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.toggleCoupon(req.params.couponId) });
  } catch (e) {
    next(e);
  }
});

router.get('/returns', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getReturns() });
  } catch (e) {
    next(e);
  }
});

router.patch('/returns/:returnId', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await adminService.updateReturnStatus(req.params.returnId, req.body.status),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/reviews', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getReviews() });
  } catch (e) {
    next(e);
  }
});

router.get('/support-tickets', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getSupportTickets() });
  } catch (e) {
    next(e);
  }
});

router.patch('/support-tickets/:ticketId', async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await adminService.resolveSupportTicket(req.params.ticketId, req.body.status),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/settings', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getSettings() });
  } catch (e) {
    next(e);
  }
});

router.put('/settings', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.updateSettings(req.body) });
  } catch (e) {
    next(e);
  }
});

router.get('/notifications', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.getNotifications() });
  } catch (e) {
    next(e);
  }
});

router.patch('/notifications/:id/read', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.markNotificationRead(req.params.id) });
  } catch (e) {
    next(e);
  }
});

router.post('/orders/:orderId/dispatch', async (req, res, next) => {
  try {
    res.json({ success: true, data: await adminService.dispatchOrder(req.params.orderId) });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
