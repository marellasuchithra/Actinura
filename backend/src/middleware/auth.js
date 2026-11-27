import { jwt } from '../lib/jwt.js';

/**
 * Authentication Middleware: Verifies JWT bearer token
 */
export const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: { message: 'Authentication required. No token provided.' }
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'actinura_super_secret_jwt_key_2026'
    );
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      error: { message: 'Invalid or expired session. Please log in again.' }
    });
  }
};

/**
 * Role-Based Access Control (RBAC) Middleware:
 * Enforces server-side permissions for roles: 'superadmin', 'admin', 'editor'
 * @param {string[]} allowedRoles - Array of authorized roles
 */
export const requireRole = (allowedRoles = ['superadmin', 'admin']) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({
        error: { message: 'Unauthorized. Authentication credentials not present.' }
      });
    }

    const userRole = req.admin.role || 'admin';
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: {
          message: `Access denied. Role '${userRole}' does not possess required privilege (${allowedRoles.join(', ')}).`
        }
      });
    }

    next();
  };
};
