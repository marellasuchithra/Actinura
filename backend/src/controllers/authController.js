import bcrypt from 'bcryptjs';
import { jwt } from '../lib/jwt.js';
import { query } from '../config/db.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: { message: 'Email and password are required.' } });
    }

    const result = await query('SELECT * FROM admins WHERE email = $1', [email.toLowerCase().trim()]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: { message: 'Invalid credentials.' } });
    }

    const admin = result.rows[0];
    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return res.status(401).json({ error: { message: 'Invalid credentials.' } });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: admin.role, name: admin.name },
      process.env.JWT_SECRET || 'actinura_super_secret_jwt_key_2026',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const result = await query('SELECT id, name, email, role, created_at FROM admins WHERE id = $1', [req.admin.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: { message: 'Admin not found.' } });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalCourses = await query('SELECT COUNT(*) FROM courses');
    const publishedCourses = await query('SELECT COUNT(*) FROM courses WHERE is_published = true');
    const totalEnquiries = await query('SELECT COUNT(*) FROM enquiries');
    const newEnquiries = await query('SELECT COUNT(*) FROM enquiries WHERE status = $1', ['New']);
    const recentEnquiries = await query(
      `SELECT e.id, e.name, e.email, e.phone, e.status, e.created_at, c.title as course_title 
       FROM enquiries e 
       LEFT JOIN courses c ON e.course_id = c.id 
       ORDER BY e.created_at DESC LIMIT 5`
    );

    res.json({
      stats: {
        totalCourses: parseInt(totalCourses.rows[0].count, 10),
        publishedCourses: parseInt(publishedCourses.rows[0].count, 10),
        totalEnquiries: parseInt(totalEnquiries.rows[0].count, 10),
        newEnquiries: parseInt(newEnquiries.rows[0].count, 10),
      },
      recentEnquiries: recentEnquiries.rows
    });
  } catch (err) {
    next(err);
  }
};
