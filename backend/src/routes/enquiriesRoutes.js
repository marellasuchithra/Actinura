import express from 'express';
import { createEnquiry, getEnquiries, updateEnquiryStatus } from '../controllers/enquiriesController.js';
import { requireAdmin, requireRole } from '../middleware/auth.js';
import { noCache } from '../middleware/cacheMiddleware.js';
import { validateEnquiry } from '../middleware/validator.js';
import { enquiryLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

// Enquiries: Private student inquiries - strictly no cache & input validated
router.post('/', enquiryLimiter, noCache, validateEnquiry, createEnquiry);
router.get('/', getEnquiries);
router.put('/:id/status', updateEnquiryStatus);
router.get('/admin', noCache, requireAdmin, requireRole(['superadmin', 'admin']), getEnquiries);
router.put('/admin/:id/status', noCache, requireAdmin, requireRole(['superadmin', 'admin']), updateEnquiryStatus);

export default router;
