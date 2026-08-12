const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const generateInvoice = require('../utils/generateInvoice');

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, couponCode } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    let itemsPrice = 0;
    for (const item of items) itemsPrice += Number(item.price) * Number(item.quantity);

    let discountAmount = 0;
    if (couponCode && couponCode.trim()) {
      try {
        const coupon = await Coupon.findOne({
          code: couponCode.toUpperCase().trim(),
          isActive: true,
          expiryDate: { $gt: Date.now() }
        });
        if (coupon && itemsPrice >= coupon.minOrderAmount) {
          discountAmount = coupon.discountType === 'percentage'
            ? Math.min((itemsPrice * coupon.discountValue) / 100, coupon.maxDiscount || 99999)
            : coupon.discountValue;
          coupon.usedCount += 1;
          await coupon.save();
        }
      } catch (couponErr) {
        console.log('Coupon error (non-fatal):', couponErr.message);
      }
    }

    const deliveryCharge = itemsPrice > 500 ? 0 : 40;
    const totalPrice = itemsPrice - discountAmount + deliveryCharge;

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      paymentMethod: paymentMethod || 'COD',
      itemsPrice,
      discountAmount,
      deliveryCharge,
      totalPrice,
      couponCode: couponCode || '',
    });

    // Reduce stock (non-fatal)
    for (const item of items) {
      try {
        if (item.product) {
          await Product.findByIdAndUpdate(item.product, { $inc: { stock: -Number(item.quantity) } });
        }
      } catch (e) { console.log('Stock update error:', e.message); }
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error('Create order error:', err.message, err.stack);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt').populate('items.product', 'name images');
    res.json({ success: true, orders });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.user._id.toString() !== req.user._id.toString() && !['admin','manager'].includes(req.user.role))
      return res.status(403).json({ success: false, message: 'Not authorized' });
    res.json({ success: true, order });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/orders — Admin
exports.getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { orderStatus: status } : {};
    const total  = await Order.countDocuments(query);
    const orders = await Order.find(query).populate('user', 'name email')
      .sort('-createdAt').skip((page - 1) * limit).limit(Number(limit));
    res.json({ success: true, total, orders });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// PUT /api/orders/:id/status — Admin
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    order.orderStatus = req.body.status;
    if (req.body.status === 'Delivered') { order.isDelivered = true; order.deliveredAt = Date.now(); order.paymentStatus = 'paid'; }
    await order.save();
    res.json({ success: true, order });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/orders/:id/invoice
exports.downloadInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    generateInvoice(order, res);
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
