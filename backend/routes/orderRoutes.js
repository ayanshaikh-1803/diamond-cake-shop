const router = require('express').Router();
const { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus, downloadInvoice } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/',          protect, createOrder);
router.get('/my',         protect, getMyOrders);
router.get('/:id',        protect, getOrderById);
router.get('/',           protect, authorize('admin','manager','employee'), getAllOrders);
router.put('/:id/status', protect, authorize('admin','manager','employee'), updateOrderStatus);
router.get('/:id/invoice',protect, downloadInvoice);

module.exports = router;
