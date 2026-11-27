import express from 'express';
import {
  createOrder,
  verifyPayment,
  handleWebhook,
  getAllPaymentsAdmin,
  processRefund
} from '../controllers/paymentsController.js';
import { requireAdmin, requireRole } from '../middleware/auth.js';
import { noCache } from '../middleware/cacheMiddleware.js';

const router = express.Router();

// Public routes for checkout
router.post('/create-order', noCache, createOrder);
router.post('/verify', noCache, verifyPayment);
router.post('/webhook', handleWebhook);

// Admin routes for financial audits & refunds (Superadmin & Admin only)
router.get('/admin/all', noCache, requireAdmin, requireRole(['superadmin', 'admin']), getAllPaymentsAdmin);
router.post('/admin/refund', noCache, requireAdmin, requireRole(['superadmin']), processRefund);

export default router;
