const Category = require('../models/category.model');
const Product = require('../models/product.model');

exports.getCategories = () => Category.find({ isActive: true }).sort('name');

exports.getCatalog = ({ q = '', category = '' } = {}) => {
  const filter = { isActive: true, status: 'approved' };
  const queryText = String(q).trim();
  if (queryText) {
    filter.$text = { $search: queryText };
  }
  if (category) {
    filter.category = category;
  }
  return Product.find(filter)
    .populate('category', 'name slug')
    .limit(50)
    .sort({ createdAt: -1 });
};

exports.getProductById = (id) =>
  Product.findOne({ _id: id, isActive: true }).populate('category', 'name slug');
