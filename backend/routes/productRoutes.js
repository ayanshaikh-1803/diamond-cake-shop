const router = require('express').Router();
const {
  getProducts, getFeatured, getBestSellers, getNewArrivals,
  getLowStock, getProductById, createProduct, updateProduct,
  deleteProduct, getRecommendations,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/',             getProducts);
router.get('/featured',     getFeatured);
router.get('/bestsellers',  getBestSellers);
router.get('/newarrivals',  getNewArrivals);
router.get('/low-stock',    protect, authorize('admin','manager'), getLowStock);
router.get('/:id',          getProductById);
router.get('/:id/recommend',getRecommendations);
router.post('/',            protect, authorize('admin','manager'), upload.array('images', 5), createProduct);
router.put('/:id',          protect, authorize('admin','manager'), upload.array('images', 5), updateProduct);
router.delete('/:id',       protect, authorize('admin'), deleteProduct);

module.exports = router;
