const router = require('express').Router();
const { getAllUsers, getUserById, updateProfile, updateUserRole, deleteUser, toggleUserStatus } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/',              protect, authorize('admin','manager'), getAllUsers);
router.get('/:id',           protect, authorize('admin','manager'), getUserById);
router.put('/profile',       protect, upload.single('avatar'), updateProfile);
router.put('/:id/role',      protect, authorize('admin'), updateUserRole);
router.delete('/:id',        protect, authorize('admin'), deleteUser);
router.put('/:id/toggle',    protect, authorize('admin'), toggleUserStatus);

module.exports = router;
