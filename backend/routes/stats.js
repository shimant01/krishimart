const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/farmer', auth, async (req, res) => {
  try {
    const farmerId = req.user.id;
    const products = await Product.find({ farmer: farmerId });
    const productIds = products.map(p => p._id);

    const orders = await Order.find({ 'items.product': { $in: productIds } });
    const totalEarnings = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    res.json({
      totalEarnings,
      totalSales: orders.length,
      activeProducts: products.filter(p => p.status === 'listed').length,
      upcomingPickups: 4,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/admin', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const [totalOrders, totalUsers, totalProducts] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments(),
      Product.countDocuments({ status: 'listed' }),
    ]);
    const revenue = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]);
    res.json({
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue: revenue[0]?.total || 0,
      activeVans: 42,
      pendingCollections: 18,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
