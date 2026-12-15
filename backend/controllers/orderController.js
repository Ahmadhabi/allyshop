const Order = require('../models/Order');

// Helper to generate a unique tracking ID
const generateTrackingId = () => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `AYLLE-${randomNum}`;
};

// @desc    Create a new order (Supports both Guest & Authenticated checkout)
// @route   POST /api/orders
// @access  Public (Optional Auth)
const createOrder = async (req, res, next) => {
  try {
    const {
      customer,
      orderItems,
      subtotal,
      shippingFee,
      discountAmount,
      couponCode,
      totalAmount,
      paymentMethod,
    } = req.body;

    // Validation
    if (!customer || !customer.name || !customer.phone || !customer.city || !customer.address) {
      return res.status(400).json({
        success: false,
        message: 'Please provide complete customer details (name, phone, city, address)',
      });
    }

    if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one product item',
      });
    }

    // Format & validate order items
    const formattedItems = orderItems.map((item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 1;
      return {
        productId: item.productId || item.id || '',
        name: item.name || 'Product Item',
        image: item.image || '',
        shade: item.shade || '',
        price,
        quantity,
        subtotal: item.subtotal !== undefined ? Number(item.subtotal) : price * quantity,
      };
    });

    // Calculate/Verify totals
    const calcSubtotal = subtotal !== undefined
      ? Number(subtotal)
      : formattedItems.reduce((acc, item) => acc + item.subtotal, 0);

    const calcShipping = shippingFee !== undefined ? Number(shippingFee) : (calcSubtotal >= 2999 ? 0 : 200);
    const calcDiscount = Number(discountAmount) || 0;
    const calcTotal = totalAmount !== undefined
      ? Number(totalAmount)
      : Math.max(0, calcSubtotal + calcShipping - calcDiscount);

    // Generate unique tracking ID
    let trackingId = generateTrackingId();
    let isUnique = false;
    while (!isUnique) {
      const existing = await Order.findOne({ trackingId });
      if (!existing) {
        isUnique = true;
      } else {
        trackingId = generateTrackingId();
      }
    }

    const newOrder = await Order.create({
      trackingId,
      user: req.user ? req.user._id : null,
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        email: customer.email ? customer.email.trim() : '',
        city: customer.city.trim(),
        address: customer.address.trim(),
        notes: customer.notes ? customer.notes.trim() : '',
      },
      orderItems: formattedItems,
      subtotal: calcSubtotal,
      shippingFee: calcShipping,
      discountAmount: calcDiscount,
      couponCode: couponCode || '',
      totalAmount: calcTotal,
      paymentMethod: paymentMethod || 'Cash on Delivery (COD)',
      paymentStatus: 'Pending',
      orderStatus: 'Pending',
      statusHistory: [
        {
          status: 'Pending',
          note: 'Order successfully placed by customer. Awaiting confirmation.',
          timestamp: new Date(),
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! Cash on Delivery confirmed.',
      data: newOrder,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Track order by Tracking ID (Public)
// @route   GET /api/orders/track/:trackingId
// @access  Public
const trackOrder = async (req, res, next) => {
  try {
    const { trackingId } = req.params;

    if (!trackingId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a tracking ID',
      });
    }

    const order = await Order.findOne({
      trackingId: { $regex: new RegExp(`^${trackingId.trim()}$`, 'i') },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `No order found with tracking ID: ${trackingId}`,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        trackingId: order.trackingId,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus,
        paymentMethod: order.paymentMethod,
        customerName: order.customer.name,
        city: order.customer.city,
        totalAmount: order.totalAmount,
        orderItems: order.orderItems,
        statusHistory: order.statusHistory,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only) with search, filter, pagination
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res, next) => {
  try {
    const {
      status,
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.orderStatus = status;
    }

    if (search) {
      query.$or = [
        { trackingId: { $regex: search, $options: 'i' } },
        { 'customer.name': { $regex: search, $options: 'i' } },
        { 'customer.phone': { $regex: search, $options: 'i' } },
        { 'customer.city': { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID or tracking ID
// @route   GET /api/orders/:id
// @access  Private (Owner or Admin)
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    let order;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(id);
    } else {
      order = await Order.findOne({ trackingId: id });
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user is owner or admin
    if (
      req.user.role !== 'admin' &&
      (!order.user || order.user.toString() !== req.user._id.toString())
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, note, paymentStatus } = req.body;

    const validStatuses = [
      'Pending',
      'Confirmed',
      'Processing',
      'Dispatched',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
    ];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Valid statuses are: ${validStatuses.join(', ')}`,
      });
    }

    let order;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(id);
    } else {
      order = await Order.findOne({ trackingId: id });
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (status) {
      order.orderStatus = status;
      order.statusHistory.push({
        status,
        note: note || `Order status updated to ${status}`,
        timestamp: new Date(),
      });
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    const updatedOrder = await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to ${order.orderStatus}`,
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete order (Admin only)
// @route   DELETE /api/orders/:id
// @access  Private/Admin
const deleteOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    let order;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(id);
    } else {
      order = await Order.findOne({ trackingId: id });
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    await order.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  trackOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
};
