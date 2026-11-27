/**
 * Input sanitization & validation middleware to mitigate XSS and injection
 */

const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .replace(/[<>]/g, '') // strip < and >
    .trim();
};

export const sanitizeBody = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    for (const key of Object.keys(req.body)) {
      if (typeof req.body[key] === 'string') {
        req.body[key] = sanitizeString(req.body[key]);
      }
    }
  }
  next();
};

export const validateEnquiry = (req, res, next) => {
  const { name, email, message, phone } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: { message: 'Name must be at least 2 characters long.' } });
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email || !emailRegex.test(email.trim()) || email.includes('..')) {
    return res.status(400).json({ error: { message: 'Please provide a valid email address.' } });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 5) {
    return res.status(400).json({ error: { message: 'Message or inquiry text must be at least 5 characters.' } });
  }

  if (phone) {
    const phoneClean = phone.replace(/[\s\-\(\)\+]/g, '');
    if (!/^\d{7,15}$/.test(phoneClean)) {
      return res.status(400).json({ error: { message: 'Please provide a valid phone number (7-15 digits).' } });
    }
  }

  next();
};

export const validateCourse = (req, res, next) => {
  const { title, slug, fees, level, format } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({ error: { message: 'Course title must be at least 3 characters long.' } });
  }

  if (!slug || typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())) {
    return res.status(400).json({ error: { message: 'Course slug must consist of lowercase alphanumeric words separated by single hyphens (e.g., cloud-computing).' } });
  }

  if (fees !== undefined && (isNaN(Number(fees)) || Number(fees) < 0)) {
    return res.status(400).json({ error: { message: 'Course fees must be a positive number.' } });
  }

  if (level && !['Beginner', 'Intermediate', 'Advanced'].includes(level)) {
    return res.status(400).json({ error: { message: 'Invalid level. Allowed values: Beginner, Intermediate, Advanced.' } });
  }

  if (format && !['Online', 'Offline', 'Hybrid'].includes(format)) {
    return res.status(400).json({ error: { message: 'Invalid format. Allowed values: Online, Offline, Hybrid.' } });
  }

  next();
};
