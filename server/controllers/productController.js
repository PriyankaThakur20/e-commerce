import Product from '../models/Product.js';
import Review from '../models/Review.js';
import * as mockCtrl from './mockController.js';

// @desc    Get all products with advanced filtering, sorting & pagination
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetProducts(req, res);
  try {
    const {
      keyword,
      category,
      gender,
      brand,
      minPrice,
      maxPrice,
      size,
      color,
      rating,
      inStock,
      featured,
      bestSeller,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    const query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { brand: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (category) query.category = category;
    if (gender) query.gender = gender;
    if (brand && brand !== 'All') query.brand = brand;
    if (featured) query.featured = featured === 'true';
    if (bestSeller) query.bestSeller = bestSeller === 'true';

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (size) {
      query.sizes = { $in: Array.isArray(size) ? size : [size] };
    }

    if (color) {
      query.colors = { $in: Array.isArray(color) ? color : [color] };
    }

    if (rating) {
      query.ratings = { $gte: Number(rating) };
    }

    if (inStock === 'true') {
      query.stock = { $gt: 0 };
    } else if (inStock === 'false') {
      query.stock = 0;
    }

    let sortQuery = { createdAt: -1 };

    if (sort) {
      if (sort === 'priceAsc') {
        sortQuery = { price: 1 };
      } else if (sort === 'priceDesc') {
        sortQuery = { price: -1 };
      } else if (sort === 'newest') {
        sortQuery = { createdAt: -1 };
      } else if (sort === 'popularity') {
        sortQuery = { numOfReviews: -1 };
      } else if (sort === 'rating') {
        sortQuery = { ratings: -1 };
      }
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortQuery)
      .skip(skip)
      .limit(Number(limit));

    const allBrands = await Product.distinct('brand');
    const allColors = await Product.distinct('colors');

    res.json({
      products,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      total,
      brands: allBrands,
      colors: allColors
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product details
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetProductById(req, res);
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const reviews = await Review.find({ product: req.params.id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json({ product, reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockCreateProduct(req, res);
  try {
    const {
      title,
      description,
      price,
      discountPrice,
      category,
      gender,
      brand,
      sizes,
      colors,
      stock,
      images,
      featured,
      bestSeller
    } = req.body;

    const product = new Product({
      title,
      description,
      price,
      discountPrice: discountPrice || 0,
      category,
      gender,
      brand,
      sizes,
      colors,
      stock,
      images: images && images.length ? images : ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500'],
      featured: featured || false,
      bestSeller: bestSeller || false
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockUpdateProduct(req, res);
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.title = req.body.title || product.title;
    product.description = req.body.description || product.description;
    product.price = req.body.price !== undefined ? req.body.price : product.price;
    product.discountPrice = req.body.discountPrice !== undefined ? req.body.discountPrice : product.discountPrice;
    product.category = req.body.category || product.category;
    product.gender = req.body.gender || product.gender;
    product.brand = req.body.brand || product.brand;
    product.sizes = req.body.sizes || product.sizes;
    product.colors = req.body.colors || product.colors;
    product.stock = req.body.stock !== undefined ? req.body.stock : product.stock;
    product.images = req.body.images || product.images;
    product.featured = req.body.featured !== undefined ? req.body.featured : product.featured;
    product.bestSeller = req.body.bestSeller !== undefined ? req.body.bestSeller : product.bestSeller;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockDeleteProduct(req, res);
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Review.deleteMany({ product: req.params.id });
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product review
// @route   POST /api/products/:id/reviews
// @access  Private
export const createProductReview = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockCreateProductReview(req, res);
  const { rating, comment } = req.body;

  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      product: req.params.id
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Product already reviewed by this user' });
    }

    const review = new Review({
      user: req.user._id,
      userName: req.user.name,
      product: req.params.id,
      rating: Number(rating),
      comment
    });

    await review.save();

    res.status(201).json({ message: 'Review added successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
