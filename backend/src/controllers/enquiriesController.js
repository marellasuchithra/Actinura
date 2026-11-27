import { query } from '../config/db.js';
import {
  sendEmail,
  generateRegistrationEmail,
  generateCourseRegistrationAdminAlertEmail
} from '../services/emailService.js';

// Public: Submit Course Registration / Enquiry
export const createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, course_id, education, preferred_schedule, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: { message: 'Name, email, and message are required fields.' } });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.includes('..')) {
      return res.status(400).json({ error: { message: 'Please provide a valid email address.' } });
    }

    const result = await query(
      `INSERT INTO enquiries (name, email, phone, course_id, education, preferred_schedule, message, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'New') RETURNING *`,
      [name, email, phone || null, course_id || null, education || null, preferred_schedule || null, message]
    );

    const savedEnquiry = result.rows[0];

    // Find course title for emails
    let courseTitle = 'Technical Program';
    if (course_id) {
      try {
        const cRes = await query('SELECT title FROM courses WHERE id = $1', [course_id]);
        if (cRes.rows.length > 0) {
          courseTitle = cRes.rows[0].title;
        }
      } catch (cErr) {}
    }

    // 1. Dispatch confirmation email to the student / client
    try {
      const clientMail = generateRegistrationEmail(savedEnquiry);
      await sendEmail(clientMail);
    } catch (mailErr) {
      console.warn('[Email Warning] Failed to dispatch client confirmation:', mailErr.message);
    }

    // 2. Dispatch internal alert email to company desk (contact@actinura.com)
    try {
      const companyMail = generateCourseRegistrationAdminAlertEmail(savedEnquiry, courseTitle);
      await sendEmail(companyMail);
    } catch (mailErr) {
      console.warn('[Email Warning] Failed to dispatch company alert:', mailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Your registration request has been submitted successfully! Confirmation has been sent to your email.',
      enquiry: { ...savedEnquiry, course_title: courseTitle }
    });
  } catch (err) {
    next(err);
  }
};

// Admin: List all registrations / enquiries
export const getEnquiries = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    let sql = `
      SELECT e.*, c.title as course_title 
      FROM enquiries e 
      LEFT JOIN courses c ON e.course_id = c.id
    `;
    const params = [];

    if (status) {
      params.push(status);
      sql += ` WHERE e.status = $${params.length}`;
    }
    if (search) {
      params.push(`%${search.toLowerCase()}%`);
      sql += (params.length === 1 ? ' WHERE' : ' AND') + ` (LOWER(e.name) LIKE $${params.length} OR LOWER(e.email) LIKE $${params.length})`;
    }

    sql += ' ORDER BY e.created_at DESC';
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

// Admin: Update status (New, Contacted, Resolved, Archived)
export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['New', 'Contacted', 'Resolved', 'Archived'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: { message: 'Invalid status value.' } });
    }

    const result = await query(
      'UPDATE enquiries SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: { message: 'Enquiry not found.' } });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};
