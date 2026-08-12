const Order   = require('../models/Order');
const User    = require('../models/User');
const Product = require('../models/Product');

exports.getDashboard = async (req, res) => {
  try {
    const [totalOrders, totalUsers, totalProducts, revenueData, recentOrders, lowStock] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Product.countDocuments({ isActive: true }),
      Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$totalPrice' } } }]),
      Order.find().populate('user', 'name email').sort('-createdAt').limit(5),
      Product.find({ stock: { $lte: 5 }, isActive: true }).limit(5),
    ]);

    const totalRevenue = revenueData[0]?.total || 0;

    // Orders by status
    const statusData = await Order.aggregate([{ $group: { _id: '$orderStatus', count: { $sum: 1 } } }]);

    // Monthly sales (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlySales = await Order.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo }, paymentStatus: 'paid' } },
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$totalPrice' }, orders: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Top products
    const topProducts = await Order.aggregate([
      { $unwind: '$items' },
      { $group: { _id: '$items.product', name: { $first: '$items.name' }, totalSold: { $sum: '$items.quantity' } } },
      { $sort: { totalSold: -1 } }, { $limit: 5 },
    ]);

    res.json({ success: true, stats: { totalOrders, totalUsers, totalProducts, totalRevenue }, statusData, monthlySales, topProducts, recentOrders, lowStock });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
