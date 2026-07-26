const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');

// Get featured products — MUST be before /:id
router.get('/featured', async (req, res) => {
  try {
    const products = await Product.find({ status: 'listed' }).limit(8).sort({ createdAt: -1 }).populate('farmer', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get farmer's own products — MUST be before /:id
router.get('/farmer/mine', auth, async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user.id }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all products (public)
router.get('/', async (req, res) => {
  try {
    const { category, district, minPrice, maxPrice, status = 'listed', search, limit = 20, page = 1 } = req.query;
    const filter = { status };
    if (category) filter.category = category;
    if (district) filter.district = district;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) filter.name = { $regex: search, $options: 'i' };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).populate('farmer', 'name farmName').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Product.countDocuments(filter)
    ]);
    res.json({ products, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('farmer', 'name farmName farmLocation avatar');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create product (farmer only)
router.post('/', auth, async (req, res) => {
  try {
    const user = req.user;
    const product = await Product.create({ ...req.body, farmer: user.id, farmerName: req.body.farmerName });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update product (farmer owns it, or admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const query = req.user.role === 'admin'
      ? { _id: req.params.id }
      : { _id: req.params.id, farmer: req.user.id };
    const product = await Product.findOneAndUpdate(query, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found or unauthorized' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete product
router.delete('/:id', auth, async (req, res) => {
  try {
    await Product.findOneAndDelete({ _id: req.params.id, farmer: req.user.id });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;
