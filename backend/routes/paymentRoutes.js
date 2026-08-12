const router = require('express').Router();
const { createPayment, getPayments } = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

router.post('/',  protect, createPayment);
router.get('/',   protect, authorize('admin','manager'), getPayments);

module.exports = router;
