const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  slug:        { type: String, unique: true },
  category:    { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  description: { type: String, default: '' },
  ingredients: { type: String, default: '' },
  images:      [{ type: String }],
  weights: [{
    label: { type: String }, // e.g. "500g"
    price: { type: Number },
    stock: { type: Number, default: 0 },
  }],
  price:            { type: Number, required: true },
  stock:            { type: Number, default: 0 },
  manufacturingDate:{ type: Date },
  expiryDays:       { type: Number, default: 3 },
  rating:           { type: Number, default: 0 },
  numReviews:       { type: Number, default: 0 },
  isFeatured:       { type: Boolean, default: false },
  isBestSeller:     { type: Boolean, default: false },
  isNewArrival:     { type: Boolean, default: false },
  discount:         { type: Number, default: 0 },
  barcode:          { type: String, default: '' },
  qrCode:           { type: String, default: '' },
  isActive:         { type: Boolean, default: true },
  tags:             [{ type: String }],
}, { timestamps: true });

productSchema.pre('save', function (next) {
  this.slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  next();
});

module.exports = mongoose.model('Product', productSchema);
