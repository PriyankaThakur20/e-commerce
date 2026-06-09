import Banner from '../models/Banner.js';
import * as mockCtrl from './mockController.js';

// @desc    Get all active banners
// @route   GET /api/banners
// @access  Public
export const getActiveBanners = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetActiveBanners(req, res);
  try {
    const banners = await Banner.find({ isActive: true });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all banners (Admin only)
// @route   GET /api/banners/admin
// @access  Private/Admin
export const getAllBannersAdmin = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetAllBannersAdmin(req, res);
  try {
    const banners = await Banner.find({});
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create banner (Admin only)
// @route   POST /api/banners
// @access  Private/Admin
export const createBanner = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockCreateBanner(req, res);
  const { title, subtitle, image, link, isActive } = req.body;
  try {
    const banner = new Banner({
      title,
      subtitle,
      image: image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
      link,
      isActive: isActive !== undefined ? isActive : true
    });
    const createdBanner = await banner.save();
    res.status(201).json(createdBanner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete banner (Admin only)
// @route   DELETE /api/banners/:id
// @access  Private/Admin
export const deleteBanner = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockDeleteBanner(req, res);
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
