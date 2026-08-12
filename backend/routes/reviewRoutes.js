const router = require('express').Router();
const { addReview, getProductReviews, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/:productId',   protect, addReview);
router.get('/:productId',    getProductReviews);
router.delete('/:id',        protect, deleteReview);

module.exports = router;
