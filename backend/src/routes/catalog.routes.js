const express = require('express');
const customerService = require('../services/customer.service');

const router = express.Router();

router.get('/categories', async (req, res, next) => {
  try {
    const data = await customerService.getCategories();
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.get('/products', async (req, res, next) => {
  try {
    const data = await customerService.getCatalog({
      q: req.query.q || '',
      category: req.query.category || '',
    });
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

router.get('/products/:id', async (req, res, next) => {
  try {
    const data = await customerService.getProductById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
