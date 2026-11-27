import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { jwt } from '../../backend/src/lib/jwt.js';
import { requireAdmin, requireRole } from '../../backend/src/middleware/auth.js';
import { cacheResponse, noCache } from '../../backend/src/middleware/cacheMiddleware.js';

describe('API Security, RBAC & Caching Integration (Module 2 & 3)', () => {
  const JWT_SECRET = 'actinura_super_secret_jwt_key_2026';

  function mockResponse() {
    const res = {
      statusCode: 200,
      headers: {},
      jsonData: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(data) {
        this.jsonData = data;
        return this;
      },
      setHeader(name, value) {
        this.headers[name.toLowerCase()] = value;
      }
    };
    return res;
  }

  test('requireAdmin blocks request with missing authorization header', () => {
    const req = { headers: {} };
    const res = mockResponse();
    let nextCalled = false;

    requireAdmin(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 401);
    assert.ok(res.jsonData.error.message.includes('No token provided'));
  });

  test('requireAdmin blocks request with tampered JWT token', () => {
    const req = { headers: { authorization: 'Bearer invalid.tampered.token' } };
    const res = mockResponse();
    let nextCalled = false;

    requireAdmin(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 401);
    assert.ok(res.jsonData.error.message.includes('Invalid or expired'));
  });

  test('requireAdmin authorizes valid token and attaches admin identity', () => {
    const payload = { id: 'admin-1', email: 'admin@actinura.com', role: 'admin' };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = mockResponse();
    let nextCalled = false;

    requireAdmin(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, true);
    assert.equal(req.admin.email, 'admin@actinura.com');
    assert.equal(req.admin.role, 'admin');
  });

  test('RBAC: allows superadmin and admin to perform restricted operations', () => {
    const req = { admin: { role: 'admin' } };
    const res = mockResponse();
    let nextCalled = false;

    const rbacMiddleware = requireRole(['superadmin', 'admin']);
    rbacMiddleware(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, true);
  });

  test('RBAC: blocks editor from deleting or managing permissions (privilege escalation defense)', () => {
    const req = { admin: { role: 'editor' } };
    const res = mockResponse();
    let nextCalled = false;

    const rbacMiddleware = requireRole(['superadmin', 'admin']);
    rbacMiddleware(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 403);
    assert.ok(res.jsonData.error.message.includes('Access denied'));
  });

  test('noCache middleware enforces strict private cache-control headers on sensitive data', () => {
    const req = {};
    const res = mockResponse();
    let nextCalled = false;

    noCache(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, true);
    assert.equal(res.headers['cache-control'], 'no-store, no-cache, must-revalidate, private');
    assert.equal(res.headers['pragma'], 'no-cache');
  });

  test('cacheResponse middleware adds public cache-control headers on public courses data', () => {
    const req = { method: 'GET', url: '/api/courses' };
    const res = mockResponse();
    let nextCalled = false;

    const cachingMiddleware = cacheResponse(300);
    cachingMiddleware(req, res, () => { nextCalled = true; });

    assert.equal(nextCalled, true);
    // Trigger res.json to verify header
    res.json([{ id: 1, title: 'Sample' }]);

    assert.ok(res.headers['cache-control'].includes('public, max-age=300'));
    assert.equal(res.headers['x-cache'], 'MISS');
  });
});
