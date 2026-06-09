import express from 'express';
import {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getUserProfile,
  updateUserProfile,
  getUserAddresses,
  addUserAddress,
  updateUserAddress,
  deleteUserAddress,
  getWishlist,
  toggleWishlist,
  getAllUsers,
  deleteUser
} from '../controllers/authController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Public auth endpoints
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// User profile endpoints (protected)
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

// Address endpoints (protected)
router.route('/addresses')
  .get(protect, getUserAddresses)
  .post(protect, addUserAddress);
router.route('/addresses/:id')
  .put(protect, updateUserAddress)
  .delete(protect, deleteUserAddress);

// Wishlist endpoints (protected)
router.route('/wishlist')
  .get(protect, getWishlist)
  .post(protect, toggleWishlist);

// Admin-only user management endpoints
router.route('/users')
  .get(protect, admin, getAllUsers);
router.route('/users/:id')
  .delete(protect, admin, deleteUser);

export default router;
