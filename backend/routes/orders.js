const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// Place order
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount, deliveryAddress, district, paymentMethod } = req.body;
    const order = await Order.create({
      customer: req.user.id,
      customerName: req.body.customerName,
      items,
      totalAmount,
      deliveryAddress,
      district,
      paymentMethod,
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      statusHistory: [{ status: 'placed', note: 'Order confirmed and farmer notified for harvesting.' }]
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get customer orders
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('customer', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: get all orders
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const { status, district, search } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (district) filter.district = district;
    if (search) filter.orderId = { $regex: search, $options: 'i' };
    const orders = await Order.find(filter).populate('customer', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status (admin)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    order.statusHistory.push({ status, note });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
