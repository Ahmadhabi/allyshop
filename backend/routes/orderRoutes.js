const express = require('express');
const router = express.Router();
const {
  createOrder,
  trackOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require('../controllers/orderController');
const { protect, admin, optionalAuth } = require('../middleware/auth');

// Public checkout (associates with user if logged in) & Admin list all orders
router
  .route('/')
  .post(optionalAuth, createOrder)
  .get(protect, admin, getAllOrders);

// Public Order Tracking by Tracking ID (e.g. /api/orders/track/AYLLE-123456)
router.get('/track/:trackingId', trackOrder);

// User's own orders
router.get('/my-orders', protect, getMyOrders);

// Specific order details, status update & delete
router
  .route('/:id')
  .get(protect, getOrderById)
  .delete(protect, admin, deleteOrder);

// Admin order status update
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;
