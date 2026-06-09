import Coupon from '../models/Coupon.js';
import * as mockCtrl from './mockController.js';

// @desc    Apply / Verify coupon code
// @route   POST /api/coupons/apply
// @access  Private
export const applyCoupon = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockApplyCoupon(req, res);
  const { code } = req.body;
  try {
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon) {
      return res.status(404).json({ message: 'Invalid or inactive coupon code' });
    }

    if (coupon.expiryDate < new Date()) {
      coupon.isActive = false;
      await coupon.save();
      return res.status(400).json({ message: 'Coupon code has expired' });
    }

    res.json({
      code: coupon.code,
      discount: coupon.discount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all coupons (Admin only)
// @route   GET /api/coupons
// @access  Private/Admin
export const getCoupons = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetCoupons(req, res);
  try {
    const coupons = await Coupon.find({}).sort({ expiryDate: 1 });
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a coupon (Admin only)
// @route   POST /api/coupons
// @access  Private/Admin
export const createCoupon = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockCreateCoupon(req, res);
  const { code, discount, expiryDate } = req.body;
  try {
    const couponExists = await Coupon.findOne({ code: code.toUpperCase() });
    if (couponExists) {
      return res.status(400).json({ message: 'Coupon with this code already exists' });
    }

    const coupon = new Coupon({
      code: code.toUpperCase(),
      discount,
      expiryDate: new Date(expiryDate)
    });

    const createdCoupon = await coupon.save();
    res.status(201).json(createdCoupon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a coupon (Admin only)
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
export const deleteCoupon = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockDeleteCoupon(req, res);
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({ message: 'Coupon not found' });
    }
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ message: 'Coupon deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
