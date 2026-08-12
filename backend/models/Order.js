const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     String,
    image:    String,
    weight:   String,
    price:    Number,
    quantity: Number,
  }],
  shippingAddress: {
    fullName: String,
    phone:    String,
    address:  String,
    city:     String,
    state:    String,
    pincode:  String,
  },
  paymentMethod:  { type: String, enum: ['UPI','Card','COD'], default: 'COD' },
  paymentStatus:  { type: String, enum: ['pending','paid','failed'], default: 'pending' },
  paymentResult:  { transactionId: String, status: String, updatedAt: String },
  itemsPrice:     { type: Number, default: 0 },
  discountAmount: { type: Number, default: 0 },
  deliveryCharge: { type: Number, default: 0 },
  totalPrice:     { type: Number, default: 0 },
  couponCode:     { type: String, default: '' },
  orderStatus: {
    type: String,
    enum: ['Order Placed','Preparing','Baking','Out for Delivery','Delivered','Cancelled'],
    default: 'Order Placed',
  },
  isDelivered:  { type: Boolean, default: false },
  deliveredAt:  { type: Date },
  invoiceUrl:   { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
