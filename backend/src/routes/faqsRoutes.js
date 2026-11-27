import express from 'express';
import { getFaqs, getAllFaqsAdmin, createFaq, updateFaq, deleteFaq } from '../controllers/faqsController.js';
import { requireAdmin } from '../middleware/auth.js';
import { cacheResponse, noCache } from '../middleware/cacheMiddleware.js';

const router = express.Router();

// Public FAQs - cached for 10 minutes (600s)
router.get('/', cacheResponse(600), getFaqs);

// Admin routes - strictly private & non-cacheable
router.get('/admin/all', noCache, requireAdmin, getAllFaqsAdmin);
router.post('/admin', noCache, requireAdmin, createFaq);
router.put('/admin/:id', noCache, requireAdmin, updateFaq);
router.delete('/admin/:id', noCache, requireAdmin, deleteFaq);

export default router;
