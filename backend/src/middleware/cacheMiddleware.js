// In-Memory API Cache & Cache Headers for High Performance Delivery

const cacheStore = new Map();

/**
 * In-memory response cache middleware for public idempotent GET endpoints
 * @param {number} ttlSeconds - Cache duration in seconds (default: 300s / 5 minutes)
 */
export const cacheResponse = (ttlSeconds = 300) => {
  return (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const key = req.originalUrl || req.url;
    const cached = cacheStore.get(key);

    if (cached && cached.expiresAt > Date.now()) {
      res.setHeader('X-Cache', 'HIT');
      res.setHeader('Cache-Control', `public, max-age=${ttlSeconds}, stale-while-revalidate=600`);
      return res.json(cached.data);
    }

    // Intercept res.json to store in cache
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      // Only cache successful 200 responses
      if (res.statusCode === 200) {
        cacheStore.set(key, {
          data: body,
          expiresAt: Date.now() + ttlSeconds * 1000
        });
        res.setHeader('X-Cache', 'MISS');
        res.setHeader('Cache-Control', `public, max-age=${ttlSeconds}, stale-while-revalidate=600`);
      }
      return originalJson(body);
    };

    next();
  };
};

/**
 * Middleware ensuring sensitive routes are never cached by browsers or CDNs
 */
export const noCache = (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
};

/**
 * Invalidate cached routes matching a key prefix
 * @param {string} prefix - e.g. '/api/courses'
 */
export const invalidateCache = (prefix) => {
  for (const key of cacheStore.keys()) {
    if (key.startsWith(prefix)) {
      cacheStore.delete(key);
    }
  }
};
