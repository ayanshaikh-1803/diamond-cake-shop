const router = require('express').Router();
const { getCategories, getAllCategories, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/',        getCategories);
router.get('/all',     protect, authorize('admin','manager'), getAllCategories);
router.post('/',       protect, authorize('admin','manager'), upload.single('image'), createCategory);
router.put('/:id',     protect, authorize('admin','manager'), upload.single('image'), updateCategory);
router.delete('/:id',  protect, authorize('admin'), deleteCategory);

module.exports = router;
