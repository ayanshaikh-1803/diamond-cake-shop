const Payment = require('../models/Payment');
const Order   = require('../models/Order');

exports.createPayment = async (req, res) => {
  try {
    const { orderId, method, transactionId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const payment = await Payment.create({
      order: orderId, user: req.user._id,
      amount: order.totalPrice, method,
      transactionId: transactionId || '', status: 'success',
    });

    order.paymentStatus = 'paid';
    order.paymentResult = { transactionId, status: 'success', updatedAt: new Date().toISOString() };
    await order.save();

    res.status(201).json({ success: true, payment });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('user', 'name email').populate('order', 'totalPrice orderStatus').sort('-createdAt');
    res.json({ success: true, payments });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
