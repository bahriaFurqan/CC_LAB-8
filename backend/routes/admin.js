const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [productCount, orderCount, customerCount, lowStockProducts, recentOrders, revenueData, statusCounts] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Product.find({ stock: { $lte: 5 } }).sort({ stock: 1 }).limit(6),
      Order.find().sort({ createdAt: -1 }).limit(8).populate('user', 'name email').populate('items.product', 'name imageUrl price'),
      Order.aggregate([
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' }
          }
        }
      ]),
      Order.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    const statusMap = statusCounts.reduce((accumulator, item) => {
      accumulator[item._id] = item.count;
      return accumulator;
    }, {});

    res.json({
      metrics: {
        productCount,
        orderCount,
        customerCount,
        revenue: revenueData[0]?.revenue || 0,
        lowStockCount: lowStockProducts.length,
        pendingOrders: statusMap.pending || 0,
        processingOrders: statusMap.processing || 0,
        shippedOrders: statusMap.shipped || 0,
        deliveredOrders: statusMap.delivered || 0
      },
      recentOrders,
      lowStockProducts
    });
  } catch (error) {
    res.status(500).json({ message: 'Error loading admin summary', error: error.message });
  }
});

module.exports = router;