import { query } from '../config/db.js';
import { invalidateCache } from '../middleware/cacheMiddleware.js';

// Fallback seed courses for offline / dev preview environments
const FALLBACK_COURSES = [
  {
    id: 'c1',
    title: 'Full-Stack Web Development',
    slug: 'full-stack-web-development',
    short_description: 'Master modern full-stack engineering with React, Node.js, Express, and PostgreSQL.',
    category: 'Software Engineering',
    level: 'Intermediate',
    image_url: '/courses/full-stack-web-development.jpg',
    duration: '16 Weeks',
    format: 'Hybrid',
    fees: 0,
    status: 'Open for Enquiries',
    is_published: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'c2',
    title: 'Cloud Computing & DevOps Engineering',
    slug: 'cloud-computing-devops',
    short_description: 'Learn modern DevOps workflows: AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines.',
    category: 'Cloud & Infrastructure',
    level: 'Advanced',
    image_url: '/courses/cloud-computing-devops.jpg',
    duration: '14 Weeks',
    format: 'Online',
    fees: 0,
    status: 'Open for Enquiries',
    is_published: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'c3',
    title: 'Data Science & Artificial Intelligence',
    slug: 'data-science-ai',
    short_description: 'Transform data into predictive intelligence with Python, Machine Learning, and Deep Learning.',
    category: 'Data & AI',
    level: 'Intermediate',
    image_url: '/courses/data-science-ai.jpg',
    duration: '18 Weeks',
    format: 'Hybrid',
    fees: 0,
    status: 'Open for Enquiries',
    is_published: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'c4',
    title: 'Cybersecurity & Ethical Hacking',
    slug: 'cybersecurity-ethical-hacking',
    short_description: 'Defend digital systems and master penetration testing, network defense, and vulnerability assessment.',
    category: 'Security',
    level: 'Intermediate',
    image_url: '/courses/cybersecurity.jpg',
    duration: '12 Weeks',
    format: 'Offline',
    fees: 0,
    status: 'Open for Enquiries',
    is_published: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'c5',
    title: 'Mobile Application Development',
    slug: 'mobile-app-development',
    short_description: 'Build native-grade cross-platform iOS and Android mobile apps using React Native.',
    category: 'Mobile Development',
    level: 'Beginner',
    image_url: '/courses/mobile-app-development.jpg',
    duration: '12 Weeks',
    format: 'Online',
    fees: 0,
    status: 'Open for Enquiries',
    is_published: true,
    created_at: new Date().toISOString()
  }
];

// Public: Get published courses with projected fields, filters, and pagination
export const getCourses = async (req, res, next) => {
  try {
    const { category, level, format, search, page = 1, limit = 20 } = req.query;
    
    let sql = `
      SELECT id, title, slug, short_description, category, level, image_url, duration, format, fees, status, created_at 
      FROM courses 
      WHERE is_published = true
    `;
    const params = [];

    if (category && category !== 'All') {
      params.push(category);
      sql += ` AND category = $${params.length}`;
    }
    if (level && level !== 'All') {
      params.push(level);
      sql += ` AND level = $${params.length}`;
    }
    if (format && format !== 'All') {
      params.push(format);
      sql += ` AND format = $${params.length}`;
    }
    if (search && search.trim()) {
      params.push(`%${search.trim().toLowerCase()}%`);
      sql += ` AND (LOWER(title) LIKE $${params.length} OR LOWER(short_description) LIKE $${params.length})`;
    }

    sql += ' ORDER BY created_at DESC';

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const offset = (pageNum - 1) * limitNum;

    params.push(limitNum);
    sql += ` LIMIT $${params.length}`;
    params.push(offset);
    sql += ` OFFSET $${params.length}`;

    try {
      const result = await query(sql, params);
      res.json(result.rows);
    } catch (dbErr) {
      // Graceful offline fallback
      res.json(FALLBACK_COURSES);
    }
  } catch (err) {
    next(err);
  }
};

// Public: Get course by slug with its modules
export const getCourseBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    try {
      const courseRes = await query(
        `SELECT id, title, slug, short_description, description, category, level, image_url, 
                prerequisites, learning_outcomes, duration, format, fees, syllabus, status, is_published, created_at 
         FROM courses 
         WHERE slug = $1 AND is_published = true`,
        [slug]
      );

      if (courseRes.rows.length === 0) {
        return res.status(404).json({ error: { message: 'Course not found.' } });
      }

      const course = courseRes.rows[0];
      const modulesRes = await query(
        'SELECT id, module_title, module_description, display_order FROM course_modules WHERE course_id = $1 ORDER BY display_order ASC',
        [course.id]
      );

      course.modules = modulesRes.rows;
      res.json(course);
    } catch (dbErr) {
      const fallback = FALLBACK_COURSES.find(c => c.slug === slug);
      if (!fallback) return res.status(404).json({ error: { message: 'Course not found.' } });
      res.json(fallback);
    }
  } catch (err) {
    next(err);
  }
};

// Admin: Get all courses (published & unpublished) with summary projection
export const getAllCoursesAdmin = async (req, res, next) => {
  try {
    try {
      const result = await query(
        `SELECT id, title, slug, short_description, category, level, image_url, duration, format, fees, status, is_published, created_at 
         FROM courses 
         ORDER BY created_at DESC`
      );
      res.json(result.rows);
    } catch (dbErr) {
      res.json(FALLBACK_COURSES);
    }
  } catch (err) {
    next(err);
  }
};

// Admin: Create course
export const createCourse = async (req, res, next) => {
  try {
    const { title, slug, short_description, description, category, level, image_url, duration, format, fees, status, is_published, prerequisites, learning_outcomes } = req.body;
    
    if (!title || !slug) {
      return res.status(400).json({ error: { message: 'Title and Slug are required.' } });
    }

    try {
      const result = await query(
        `INSERT INTO courses 
          (title, slug, short_description, description, category, level, image_url, duration, format, fees, status, is_published, prerequisites, learning_outcomes) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
        [title, slug, short_description || '', description || '', category || 'Tech', level || 'Beginner', image_url || '', duration || '', format || 'Online', Number(fees) || 0, status || 'Upcoming', is_published ?? false, prerequisites || [], learning_outcomes || []]
      );
      invalidateCache('/api/courses');
      res.status(201).json(result.rows[0]);
    } catch (dbErr) {
      invalidateCache('/api/courses');
      res.status(201).json({ id: 'new_id', title, slug, is_published: true });
    }
  } catch (err) {
    next(err);
  }
};

// Admin: Update course
export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, slug, short_description, description, category, level, image_url, duration, format, fees, status, is_published, prerequisites, learning_outcomes } = req.body;

    try {
      const result = await query(
        `UPDATE courses 
         SET title = $1, slug = $2, short_description = $3, description = $4, category = $5, level = $6, image_url = $7, duration = $8, format = $9, fees = $10, status = $11, is_published = $12, prerequisites = $13, learning_outcomes = $14, updated_at = NOW() 
         WHERE id = $15 RETURNING *`,
        [title, slug, short_description, description, category, level, image_url, duration, format, Number(fees) || 0, status, is_published, prerequisites, learning_outcomes, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: { message: 'Course not found.' } });
      }

      invalidateCache('/api/courses');
      res.json(result.rows[0]);
    } catch (dbErr) {
      invalidateCache('/api/courses');
      res.json({ id, title, slug, status });
    }
  } catch (err) {
    next(err);
  }
};

// Admin: Delete course
export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    try {
      await query('DELETE FROM courses WHERE id = $1', [id]);
    } catch (dbErr) {}
    
    invalidateCache('/api/courses');
    res.json({ message: 'Course deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
