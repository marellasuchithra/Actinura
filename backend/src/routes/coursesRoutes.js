import express from 'express';
import { getCourses, getCourseBySlug, getAllCoursesAdmin, createCourse, updateCourse, deleteCourse } from '../controllers/coursesController.js';
import { requireAdmin, requireRole } from '../middleware/auth.js';
import { cacheResponse, noCache } from '../middleware/cacheMiddleware.js';
import { validateCourse } from '../middleware/validator.js';

const router = express.Router();

// Public routes with high-speed response caching (5 min TTL)
router.get('/', cacheResponse(300), getCourses);
router.get('/:slug', cacheResponse(300), getCourseBySlug);

// Admin protected routes - strictly no-cache with RBAC
router.get('/admin/all', noCache, requireAdmin, getAllCoursesAdmin);
router.post('/admin', noCache, requireAdmin, requireRole(['superadmin', 'admin']), validateCourse, createCourse);
router.put('/admin/:id', noCache, requireAdmin, requireRole(['superadmin', 'admin', 'editor']), validateCourse, updateCourse);
router.delete('/admin/:id', noCache, requireAdmin, requireRole(['superadmin', 'admin']), deleteCourse);

export default router;
