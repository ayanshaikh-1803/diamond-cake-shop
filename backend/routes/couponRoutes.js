const router = require('express').Router();
const { createCoupon, getCoupons, validateCoupon, updateCoupon, deleteCoupon } = require('../controllers/couponController');
const { protect, authorize } = require('../middleware/auth');

router.get('/',         protect, authorize('admin','manager'), getCoupons);
router.post('/',        protect, authorize('admin','manager'), createCoupon);
router.post('/validate',protect, validateCoupon);
router.put('/:id',      protect, authorize('admin','manager'), updateCoupon);
router.delete('/:id',   protect, authorize('admin'), deleteCoupon);

module.exports = router;
