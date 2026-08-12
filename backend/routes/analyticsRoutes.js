const router = require('express').Router();
const { getDashboard } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/dashboard', protect, authorize('admin','manager'), getDashboard);

module.exports = router;
