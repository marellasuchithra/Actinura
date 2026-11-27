# ACTINURA TECH ACADEMY — SYSTEM MAINTENANCE & RELIABILITY GUIDE (MODULE 5)

**Target Audience:** DevOps Engineers, Platform Administrators, Site Reliability Engineers (SRE)

---

## 1. Routine Maintenance Schedule

| Interval | Task | Target / Procedure |
|:---|:---|:---|
| **Daily** | Automated DB Backup | Execute `node scripts/backup.js` |
| **Weekly** | Dependency Vulnerability Scan | Run `npm run audit:security` |
| **Monthly** | Database Optimization | Run PostgreSQL `VACUUM ANALYZE` on Neon console |
| **Quarterly** | Secret & API Key Rotation | Rotate JWT secrets and Razorpay API webhook tokens |

---

## 2. Health Monitoring & Endpoints

- **Health Endpoint:** `GET /api/health`
- **Expected Payload:**
  ```json
  {
    "status": "ok",
    "service": "Actinura Tech Academy API",
    "uptime": 1284.52,
    "timestamp": "2026-11-09T18:00:00.000Z"
  }
  ```
- **Uptime Monitoring:** Configure Pingdom, Better Uptime, or UptimeRobot to ping `/api/health` every 60 seconds with threshold alert at > 1000ms latency or non-200 HTTP code.

---

## 3. Database Maintenance & Vacuuming

Neon PostgreSQL manages storage reclamation automatically. To manually optimize indexes and query planner statistics:
```sql
VACUUM (VERBOSE, ANALYZE) courses;
VACUUM (VERBOSE, ANALYZE) enquiries;
VACUUM (VERBOSE, ANALYZE) payments;
```

---

## 4. Disaster Recovery & Restoration Verification

Verify backup integrity once per month in a non-production staging database:
```bash
# 1. Create a snapshot backup
node scripts/backup.js

# 2. Test restoration on test database
node scripts/restore.js backups/actinura_backup_YYYY-MM-DD.sql
```

---

## 5. Troubleshooting Common Operational Issues

### 5.1 Issue: API returns 429 Too Many Requests
- **Cause:** IP triggered rate limit (`authLimiter` = 5 attempts / 15m, `enquiryLimiter` = 10 submissions / 15m).
- **Resolution:** Wait for the 15-minute window to elapse. For legitimate corporate network addresses, update whitelist in `backend/src/middleware/rateLimit.js`.

### 5.2 Issue: Razorpay Signature Verification Fails
- **Cause:** Mismatched `RAZORPAY_KEY_SECRET`, or client passed modified `order_id`.
- **Resolution:** Verify that the secret key configured on the server matches the exact API key pair in the Razorpay dashboard for the active mode (Test vs Live).

### 5.3 Issue: High Memory Usage on Node Server
- **Cause:** Excessive payload size or unhandled large query results.
- **Resolution:** Ensure `express.json({ limit: '10kb' })` remains active, and queries continue using column projection with pagination (`limit` / `offset`).
