const Product = require('../models/Product');
const { uploadToCloudinary } = require('../middleware/upload');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');

// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, rating, sort, page = 1, limit = 12 } = req.query;
    const query = { isActive: true };
    if (category) {
      // Support both ObjectId and slug/name
      const mongoose = require('mongoose');
      if (mongoose.Types.ObjectId.isValid(category)) {
        query.category = category;
      } else {
        // Find category by slug or name
        const Category = require('../models/Category');
        const cat = await Category.findOne({
          $or: [{ slug: category }, { name: { $regex: new RegExp('^' + category + '$', 'i') } }]
        });
        if (cat) query.category = cat._id;
        else query.category = null; // no results
      }
    }
    if (search)   query.$or = [{ name: { $regex: search, $options: 'i' } }, { tags: { $regex: search, $options: 'i' } }];
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
    if (rating)   query.rating = { $gte: Number(rating) };

    const sortOpts = {
      'price-asc': { price: 1 }, 'price-desc': { price: -1 },
      'rating': { rating: -1 }, 'newest': { createdAt: -1 },
    };
    const sortBy = sortOpts[sort] || { createdAt: -1 };

    const total    = await Product.countDocuments(query);
    const products = await Product.find(query).populate('category', 'name icon').sort(sortBy)
      .skip((page - 1) * limit).limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), products });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/featured
exports.getFeatured = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isFeatured: true }).populate('category', 'name icon').limit(8);
    res.json({ success: true, products });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/bestsellers
exports.getBestSellers = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isBestSeller: true }).populate('category', 'name icon').limit(8);
    res.json({ success: true, products });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/newarrivals
exports.getNewArrivals = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isNewArrival: true }).populate('category', 'name icon').limit(8);
    res.json({ success: true, products });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/low-stock — Admin
exports.getLowStock = async (req, res) => {
  try {
    const products = await Product.find({ stock: { $lte: 5 }, isActive: true }).populate('category', 'name');
    res.json({ success: true, products });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name icon');
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// POST /api/products — Admin
exports.createProduct = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.weights === 'string') data.weights = JSON.parse(data.weights);
    if (typeof data.tags    === 'string') data.tags    = JSON.parse(data.tags);

    const images = [];
    if (req.files && req.files.length) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, 'bakemart/products');
        images.push(result.secure_url);
      }
    }
    data.images  = images;
    data.barcode = uuidv4().slice(0, 13).replace(/-/g, '').toUpperCase();
    const product = await Product.create(data);

    // Generate QR code
    const qr = await QRCode.toDataURL(`${process.env.CLIENT_URL}/products/${product._id}`);
    product.qrCode = qr;
    await product.save();

    res.status(201).json({ success: true, product });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// PUT /api/products/:id — Admin
exports.updateProduct = async (req, res) => {
  try {
    const update = { ...req.body };
    if (typeof update.weights === 'string') update.weights = JSON.parse(update.weights);
    if (typeof update.tags    === 'string') update.tags    = JSON.parse(update.tags);
    if (req.files && req.files.length) {
      const images = [];
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, 'bakemart/products');
        images.push(result.secure_url);
      }
      update.images = images;
    }
    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json({ success: true, product });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// DELETE /api/products/:id — Admin
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/products/:id/recommend
exports.getRecommendations = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    const recommendations = await Product.find({
      category: product.category, _id: { $ne: product._id }, isActive: true
    }).limit(4).populate('category', 'name icon');
    res.json({ success: true, recommendations });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
