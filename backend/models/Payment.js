const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  order:         { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User',  required: true },
  amount:        { type: Number, required: true },
  method:        { type: String, enum: ['UPI','Card','COD'] },
  status:        { type: String, enum: ['pending','success','failed'], default: 'pending' },
  transactionId: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
