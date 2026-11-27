import { query } from '../config/db.js';

// Public: Get all published FAQs
export const getFaqs = async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM faqs WHERE is_published = true ORDER BY display_order ASC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

// Admin: Get all FAQs
export const getAllFaqsAdmin = async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM faqs ORDER BY display_order ASC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

// Admin: Create FAQ
export const createFaq = async (req, res, next) => {
  try {
    const { question, answer, display_order, is_published } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: { message: 'Question and answer are required.' } });
    }

    const result = await query(
      'INSERT INTO faqs (question, answer, display_order, is_published) VALUES ($1, $2, $3, $4) RETURNING *',
      [question, answer, display_order || 0, is_published ?? true]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

// Admin: Update FAQ
export const updateFaq = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { question, answer, display_order, is_published } = req.body;

    const result = await query(
      'UPDATE faqs SET question = $1, answer = $2, display_order = $3, is_published = $4, updated_at = NOW() WHERE id = $5 RETURNING *',
      [question, answer, display_order, is_published, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: { message: 'FAQ not found.' } });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

// Admin: Delete FAQ
export const deleteFaq = async (req, res, next) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM faqs WHERE id = $1', [id]);
    res.json({ message: 'FAQ deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
