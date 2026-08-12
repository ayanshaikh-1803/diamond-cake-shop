const Category = require('../models/Category');
const { uploadToCloudinary } = require('../middleware/upload');

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true });
    res.json({ success: true, categories });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort('-createdAt');
    res.json({ success: true, categories });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createCategory = async (req, res) => {
  try {
    const { name, icon, description } = req.body;
    let image = '';
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'bakemart/categories');
      image = result.secure_url;
    }
    const category = await Category.create({ name, icon, description, image });
    res.status(201).json({ success: true, category });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.updateCategory = async (req, res) => {
  try {
    const update = { ...req.body };
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'bakemart/categories');
      update.image = result.secure_url;
    }
    const category = await Category.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json({ success: true, category });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
