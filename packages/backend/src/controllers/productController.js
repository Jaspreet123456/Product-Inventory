const { Op } = require('sequelize');
const Product = require('../models/Product');

// GET /api/products — list all with optional search & category filter
const getProducts = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 50 } = req.query;
    const where = {};

    if (search && search.trim()) {
      where.name = { [Op.like]: `%${search.trim()}%` };
    }
    if (category && category !== 'All') {
      where.category = category;
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Product.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / parseInt(limit)),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching products', error: err.message });
  }
};

// GET /api/products/:id — single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching product', error: err.message });
  }
};

// POST /api/products — create product
const createProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, description } = req.body;
    const product = await Product.create({ name, category, price, quantity, description });
    res.status(201).json({ success: true, message: 'Product created successfully', data: product });
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      const errors = err.errors.map((e) => e.message);
      return res.status(400).json({ success: false, message: 'Validation error', errors });
    }
    res.status(500).json({ success: false, message: 'Error creating product', error: err.message });
  }
};

// PUT /api/products/:id — update product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const { name, category, price, quantity, description } = req.body;
    await product.update({ name, category, price, quantity, description });
    res.json({ success: true, message: 'Product updated successfully', data: product });
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      const errors = err.errors.map((e) => e.message);
      return res.status(400).json({ success: false, message: 'Validation error', errors });
    }
    res.status(500).json({ success: false, message: 'Error updating product', error: err.message });
  }
};

// DELETE /api/products/:id — delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    await product.destroy();
    res.json({ success: true, message: 'Product deleted successfully', data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error deleting product', error: err.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
