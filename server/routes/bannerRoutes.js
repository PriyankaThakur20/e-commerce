import express from 'express';
import {
  getActiveBanners,
  getAllBannersAdmin,
  createBanner,
  deleteBanner
} from '../controllers/bannerController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getActiveBanners)
  .post(protect, admin, createBanner);

router.route('/admin')
  .get(protect, admin, getAllBannersAdmin);

router.route('/:id')
  .delete(protect, admin, deleteBanner);

export default router;
