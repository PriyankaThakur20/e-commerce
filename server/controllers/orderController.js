import Stripe from 'stripe';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import * as mockCtrl from './mockController.js';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || 'sk_test_mock_secret_key_51P';
const stripe = new Stripe(stripeSecretKey);

const updateStock = async (products) => {
  for (const item of products) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity }
    });
  }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const addOrderItems = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockAddOrderItems(req, res);
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    taxAmount,
    shippingAmount,
    discountAmount,
    couponApplied,
    totalAmount
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  try {
    for (const item of orderItems) {
      const prod = await Product.findById(item.product);
      if (!prod) {
        return res.status(404).json({ message: `Product ${item.product} not found` });
      }
      if (prod.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product: ${prod.title}` });
      }
    }

    const order = new Order({
      user: req.user._id,
      products: orderItems,
      shippingAddress,
      paymentMethod,
      taxAmount: taxAmount || 0,
      shippingAmount: shippingAmount || 0,
      discountAmount: discountAmount || 0,
      couponApplied,
      totalAmount,
      paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Pending',
      orderStatus: 'Pending'
    });

    if (paymentMethod === 'Stripe') {
      if (stripeSecretKey.includes('mock')) {
        order.paymentIntentId = `pi_mock_${Math.random().toString(36).substring(2, 11)}`;
        order.paymentStatus = 'Paid';
        const savedOrder = await order.save();
        await updateStock(orderItems);
        return res.status(201).json({
          clientSecret: 'mock_client_secret_success',
          order: savedOrder,
          isMock: true
        });
      } else {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(totalAmount * 100),
          currency: 'usd',
          metadata: {
            userId: req.user._id.toString(),
            integration_check: 'accept_a_payment'
          }
        });

        order.paymentIntentId = paymentIntent.id;
        const savedOrder = await order.save();
        return res.status(201).json({
          clientSecret: paymentIntent.client_secret,
          order: savedOrder,
          isMock: false
        });
      }
    } else {
      const savedOrder = await order.save();
      await updateStock(orderItems);
      res.status(201).json({ order: savedOrder });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Confirm Stripe payment success
// @route   POST /api/orders/:id/pay
// @access  Private
export const updateOrderToPaid = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockUpdateOrderToPaid(req, res);
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.paymentStatus = 'Paid';
      order.paymentIntentId = req.body.paymentIntentId || order.paymentIntentId;
      
      const updatedOrder = await order.save();
      await updateStock(order.products);
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetOrderById(req, res);
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('products.product', 'title images price');

    if (order) {
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetMyOrders(req, res);
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('products.product', 'title images price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
export const getOrders = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetOrders(req, res);
  try {
    const orders = await Order.find({})
      .populate('user', 'id name')
      .populate('products.product', 'title price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockUpdateOrderStatus(req, res);
  const { status } = req.body;
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.orderStatus = status;
      if (status === 'Delivered') {
        order.deliveredAt = Date.now();
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard metrics (Admin only)
// @route   GET /api/orders/metrics
// @access  Private/Admin
export const getAdminMetrics = async (req, res) => {
  if (global.useMockDb) return mockCtrl.mockGetAdminMetrics(req, res);
  try {
    const orders = await Order.find({});
    const totalOrders = orders.length;

    const totalSales = orders.reduce((sum, order) => {
      return order.paymentStatus === 'Paid' ? sum + order.totalAmount : sum;
    }, 0);

    const pendingOrders = orders.filter(o => o.orderStatus === 'Pending').length;
    const processingOrders = orders.filter(o => o.orderStatus === 'Processing').length;
    const shippedOrders = orders.filter(o => o.orderStatus === 'Shipped').length;
    const deliveredOrders = orders.filter(o => o.orderStatus === 'Delivered').length;
    const cancelledOrders = orders.filter(o => o.orderStatus === 'Cancelled').length;

    res.json({
      totalSales,
      totalOrders,
      statusCounts: {
        Pending: pendingOrders,
        Processing: processingOrders,
        Shipped: shippedOrders,
        Delivered: deliveredOrders,
        Cancelled: cancelledOrders
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
