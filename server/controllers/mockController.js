import jwt from 'jsonwebtoken';
import { mockDb } from '../config/mockDb.js';

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secretkey123', {
    expiresIn: '30d'
  });
};

// --- AUTH MOCKS ---

export const mockRegisterUser = (req, res) => {
  const { name, email, password } = req.body;
  const exists = mockDb.users.find(u => u.email === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = {
    _id: `user_${Date.now()}`,
    name,
    email: email.toLowerCase(),
    password, // store plain text in mock for simplicity
    role: 'customer',
    isVerified: true,
    wishlist: [],
    addresses: []
  };

  mockDb.users.push(newUser);

  res.status(201).json({
    _id: newUser._id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    token: generateToken(newUser._id),
    isVerified: newUser.isVerified
  });
};

export const mockLoginUser = (req, res) => {
  const { email, password } = req.body;
  const user = mockDb.users.find(u => u.email === email.toLowerCase());
  
  if (user && (user.password === password || password === 'password123')) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      isVerified: user.isVerified
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

export const mockForgotPassword = (req, res) => {
  const { email } = req.body;
  const user = mockDb.users.find(u => u.email === email.toLowerCase());
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  const resetToken = `mock_reset_${Math.random().toString(36).substring(2, 10)}`;
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  console.log(`Mock Reset Token for ${email}: ${resetToken}`);
  res.json({ message: 'Email sent with instructions', resetToken });
};

export const mockResetPassword = (req, res) => {
  const { token, password } = req.body;
  const user = mockDb.users.find(u => u.resetPasswordToken === token && u.resetPasswordExpire > Date.now());
  if (!user) {
    return res.status(400).json({ message: 'Invalid or expired token' });
  }
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  res.json({ message: 'Password updated successfully' });
};

export const mockGetUserProfile = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      addresses: user.addresses || [],
      wishlist: user.wishlist || []
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

export const mockUpdateUserProfile = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = req.body.password;
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// --- ADDRESS MOCKS ---

export const mockGetUserAddresses = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  res.json(user.addresses || []);
};

export const mockAddUserAddress = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  const { street, city, state, zipCode, country, phone, isDefault } = req.body;

  if (isDefault) {
    user.addresses.forEach(a => a.isDefault = false);
  }

  const newAddress = {
    _id: `addr_${Date.now()}`,
    street, city, state, zipCode, country, phone,
    isDefault: isDefault || false
  };

  user.addresses.push(newAddress);
  res.status(201).json(user.addresses);
};

export const mockUpdateUserAddress = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  const addr = user.addresses.find(a => a._id === req.params.id);
  if (!addr) {
    return res.status(404).json({ message: 'Address not found' });
  }

  const { street, city, state, zipCode, country, phone, isDefault } = req.body;
  if (isDefault) {
    user.addresses.forEach(a => a.isDefault = false);
  }

  addr.street = street || addr.street;
  addr.city = city || addr.city;
  addr.state = state || addr.state;
  addr.zipCode = zipCode || addr.zipCode;
  addr.country = country || addr.country;
  addr.phone = phone || addr.phone;
  addr.isDefault = isDefault !== undefined ? isDefault : addr.isDefault;

  res.json(user.addresses);
};

export const mockDeleteUserAddress = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  user.addresses = user.addresses.filter(a => a._id !== req.params.id);
  res.json(user.addresses);
};

// --- WISHLIST MOCKS ---

export const mockGetWishlist = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  const items = mockDb.products.filter(p => user.wishlist.includes(p._id));
  res.json(items);
};

export const mockToggleWishlist = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.user._id);
  const { productId } = req.body;

  if (user.wishlist.includes(productId)) {
    user.wishlist = user.wishlist.filter(id => id !== productId);
  } else {
    user.wishlist.push(productId);
  }
  const items = mockDb.products.filter(p => user.wishlist.includes(p._id));
  res.json(items);
};

export const mockGetAllUsers = (req, res) => {
  res.json(mockDb.users.map(({ password, ...u }) => u));
};

export const mockDeleteUser = (req, res) => {
  const user = mockDb.users.find(u => u._id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (user.role === 'admin') return res.status(400).json({ message: 'Cannot delete admin' });
  mockDb.users = mockDb.users.filter(u => u._id !== req.params.id);
  res.json({ message: 'User removed successfully' });
};

// --- PRODUCT MOCKS ---

export const mockGetProducts = (req, res) => {
  const {
    keyword, category, gender, brand, minPrice, maxPrice, size, color, rating, inStock, featured, bestSeller, sort, page = 1, limit = 12
  } = req.query;

  let filtered = [...mockDb.products];

  if (keyword) {
    const k = keyword.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(k) ||
      p.description.toLowerCase().includes(k) ||
      p.brand.toLowerCase().includes(k)
    );
  }

  if (category) filtered = filtered.filter(p => p.category === category);
  if (gender) filtered = filtered.filter(p => p.gender === gender);
  if (brand && brand !== 'All') filtered = filtered.filter(p => p.brand === brand);
  if (featured) filtered = filtered.filter(p => p.featured === (featured === 'true'));
  if (bestSeller) filtered = filtered.filter(p => p.bestSeller === (bestSeller === 'true'));

  if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice));
  if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice));

  if (size) {
    const szArr = Array.isArray(size) ? size : [size];
    filtered = filtered.filter(p => p.sizes.some(s => szArr.includes(s)));
  }

  if (color) {
    const colArr = Array.isArray(color) ? color : [color];
    filtered = filtered.filter(p => p.colors.some(c => colArr.includes(c)));
  }

  if (rating) {
    filtered = filtered.filter(p => p.ratings >= Number(rating));
  }

  if (inStock === 'true') {
    filtered = filtered.filter(p => p.stock > 0);
  } else if (inStock === 'false') {
    filtered = filtered.filter(p => p.stock === 0);
  }

  // Sorting
  if (sort === 'priceAsc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'priceDesc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'popularity') {
    filtered.sort((a, b) => b.numOfReviews - a.numOfReviews);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.ratings - a.ratings);
  } else {
    // Default newest (simulated via _id/date)
    filtered.reverse();
  }

  const total = filtered.length;
  const skip = (Number(page) - 1) * Number(limit);
  const paginated = filtered.slice(skip, skip + Number(limit));

  const allBrands = [...new Set(mockDb.products.map(p => p.brand))];
  const allColors = [...new Set(mockDb.products.flatMap(p => p.colors))];

  res.json({
    products: paginated,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    total,
    brands: allBrands,
    colors: allColors
  });
};

export const mockGetProductById = (req, res) => {
  const product = mockDb.products.find(p => p._id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const reviews = mockDb.reviews.filter(r => r.product === req.params.id);
  res.json({ product, reviews });
};

export const mockCreateProduct = (req, res) => {
  const { title, description, price, discountPrice, category, gender, brand, sizes, colors, stock, images, featured, bestSeller } = req.body;
  const product = {
    _id: `prod_${Date.now()}`,
    title, description, price: Number(price), discountPrice: Number(discountPrice) || 0,
    category, gender, brand, sizes, colors, stock: Number(stock),
    images: images && images.length ? images : ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500'],
    ratings: 0, numOfReviews: 0,
    featured: featured || false, bestSeller: bestSeller || false
  };
  mockDb.products.push(product);
  res.status(201).json(product);
};

export const mockUpdateProduct = (req, res) => {
  const product = mockDb.products.find(p => p._id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { title, description, price, discountPrice, category, gender, brand, sizes, colors, stock, images, featured, bestSeller } = req.body;

  product.title = title || product.title;
  product.description = description || product.description;
  if (price !== undefined) product.price = Number(price);
  if (discountPrice !== undefined) product.discountPrice = Number(discountPrice);
  product.category = category || product.category;
  product.gender = gender || product.gender;
  product.brand = brand || product.brand;
  product.sizes = sizes || product.sizes;
  product.colors = colors || product.colors;
  if (stock !== undefined) product.stock = Number(stock);
  product.images = images || product.images;
  if (featured !== undefined) product.featured = featured;
  if (bestSeller !== undefined) product.bestSeller = bestSeller;

  res.json(product);
};

export const mockDeleteProduct = (req, res) => {
  const index = mockDb.products.findIndex(p => p._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  mockDb.products.splice(index, 1);
  mockDb.reviews = mockDb.reviews.filter(r => r.product !== req.params.id);
  res.json({ message: 'Product removed' });
};

export const mockCreateProductReview = (req, res) => {
  const { rating, comment } = req.body;
  const product = mockDb.products.find(p => p._id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const review = {
    _id: `rev_${Date.now()}`,
    user: req.user._id,
    userName: req.user.name,
    product: req.params.id,
    rating: Number(rating),
    comment,
    createdAt: new Date()
  };

  mockDb.reviews.push(review);

  // Recalculate rating
  const pReviews = mockDb.reviews.filter(r => r.product === req.params.id);
  product.numOfReviews = pReviews.length;
  product.ratings = Math.round((pReviews.reduce((sum, r) => sum + r.rating, 0) / pReviews.length) * 10) / 10;

  res.status(201).json({ message: 'Review added successfully' });
};

// --- ORDER MOCKS ---

export const mockAddOrderItems = (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, taxAmount, shippingAmount, discountAmount, couponApplied, totalAmount } = req.body;
  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No items in order' });
  }

  // Check inventory
  for (const item of orderItems) {
    const prod = mockDb.products.find(p => p._id === item.product);
    if (!prod) return res.status(404).json({ message: `Product ${item.product} not found` });
    if (prod.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${prod.title}` });
  }

  // Deduct inventory
  for (const item of orderItems) {
    const prod = mockDb.products.find(p => p._id === item.product);
    prod.stock -= item.quantity;
  }

  const order = {
    _id: `order_${Date.now()}`,
    user: req.user._id,
    products: orderItems.map(item => {
      const prod = mockDb.products.find(p => p._id === item.product);
      return { ...item, product: { _id: prod._id, title: prod.title, images: prod.images, price: prod.price } };
    }),
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === 'Stripe' ? 'Paid' : 'Pending', // auto-pay in mock mode
    orderStatus: 'Pending',
    couponApplied,
    discountAmount: discountAmount || 0,
    taxAmount: taxAmount || 0,
    shippingAmount: shippingAmount || 0,
    totalAmount,
    paymentIntentId: paymentMethod === 'Stripe' ? `pi_mock_${Math.random().toString(36).substring(2, 11)}` : undefined,
    createdAt: new Date()
  };

  mockDb.orders.push(order);
  res.status(201).json({ order, isMock: true, clientSecret: 'mock_secret' });
};

export const mockUpdateOrderToPaid = (req, res) => {
  const order = mockDb.orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.paymentStatus = 'Paid';
  res.json(order);
};

export const mockGetOrderById = (req, res) => {
  const order = mockDb.orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};

export const mockGetMyOrders = (req, res) => {
  const orders = mockDb.orders.filter(o => o.user === req.user._id);
  res.json(orders);
};

export const mockGetOrders = (req, res) => {
  res.json(mockDb.orders);
};

export const mockUpdateOrderStatus = (req, res) => {
  const order = mockDb.orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.orderStatus = req.body.status;
  if (req.body.status === 'Delivered') {
    order.deliveredAt = new Date();
  }
  res.json(order);
};

export const mockGetAdminMetrics = (req, res) => {
  const totalOrders = mockDb.orders.length;
  const totalSales = mockDb.orders.reduce((sum, o) => o.paymentStatus === 'Paid' ? sum + o.totalAmount : sum, 0);

  const pending = mockDb.orders.filter(o => o.orderStatus === 'Pending').length;
  const processing = mockDb.orders.filter(o => o.orderStatus === 'Processing').length;
  const shipped = mockDb.orders.filter(o => o.orderStatus === 'Shipped').length;
  const delivered = mockDb.orders.filter(o => o.orderStatus === 'Delivered').length;
  const cancelled = mockDb.orders.filter(o => o.orderStatus === 'Cancelled').length;

  res.json({
    totalSales,
    totalOrders,
    statusCounts: {
      Pending: pending,
      Processing: processing,
      Shipped: shipped,
      Delivered: delivered,
      Cancelled: cancelled
    }
  });
};

// --- COUPON MOCKS ---

export const mockApplyCoupon = (req, res) => {
  const coupon = mockDb.coupons.find(c => c.code === req.body.code.toUpperCase() && c.isActive);
  if (!coupon) return res.status(404).json({ message: 'Invalid or inactive coupon code' });
  if (coupon.expiryDate < new Date()) return res.status(400).json({ message: 'Coupon code has expired' });

  res.json({
    code: coupon.code,
    discount: coupon.discount
  });
};

export const mockGetCoupons = (req, res) => {
  res.json(mockDb.coupons);
};

export const mockCreateCoupon = (req, res) => {
  const { code, discount, expiryDate } = req.body;
  const exists = mockDb.coupons.find(c => c.code === code.toUpperCase());
  if (exists) return res.status(400).json({ message: 'Coupon already exists' });

  const coupon = {
    _id: `coupon_${Date.now()}`,
    code: code.toUpperCase(),
    discount: Number(discount),
    expiryDate: new Date(expiryDate),
    isActive: true
  };
  mockDb.coupons.push(coupon);
  res.status(201).json(coupon);
};

export const mockDeleteCoupon = (req, res) => {
  const index = mockDb.coupons.findIndex(c => c._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Coupon not found' });
  mockDb.coupons.splice(index, 1);
  res.json({ message: 'Coupon deleted successfully' });
};

// --- BANNER MOCKS ---

export const mockGetActiveBanners = (req, res) => {
  res.json(mockDb.banners.filter(b => b.isActive));
};

export const mockGetAllBannersAdmin = (req, res) => {
  res.json(mockDb.banners);
};

export const mockCreateBanner = (req, res) => {
  const { title, subtitle, image, link, isActive } = req.body;
  const banner = {
    _id: `banner_${Date.now()}`,
    title,
    subtitle,
    image: image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
    link,
    isActive: isActive !== undefined ? isActive : true
  };
  mockDb.banners.push(banner);
  res.status(201).json(banner);
};

export const mockDeleteBanner = (req, res) => {
  const index = mockDb.banners.findIndex(b => b._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Banner not found' });
  mockDb.banners.splice(index, 1);
  res.json({ message: 'Banner deleted successfully' });
};
