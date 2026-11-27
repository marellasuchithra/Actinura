import express from 'express';
import { login, getMe, getDashboardStats } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/auth.js';
import { noCache } from '../middleware/cacheMiddleware.js';

const router = express.Router();

router.use(noCache);

router.post('/login', login);
router.get('/me', requireAdmin, getMe);
router.get('/dashboard', requireAdmin, getDashboardStats);

export default router;
