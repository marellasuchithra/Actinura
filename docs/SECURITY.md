# ACTINURA TECH ACADEMY — SECURITY POLICY & AUDIT ARCHITECTURE (MODULE 3)

**Target System:** ACTINURA TECH ACADEMY  
**Classification:** Commercial Education & Payment-Enabled Platform  
**Compliance Target:** OWASP Top 10, WCAG 2.2 AA, Payment Card Industry (PCI-DSS) Best Practices

---

## 1. Security Architecture Overview

Actinura Tech Academy enforces defense-in-depth across the client, API transport layer, backend server, database, and third-party payment gateways.

```
+-------------------------------------------------------------------------+
|                              CLIENT BROWSER                             |
|  - Content Security Policy (CSP) & HSTS                                 |
|  - Sanitized Inputs & XSS Protection                                    |
|  - Secure Session Storage (No secrets in client JS)                     |
+------------------------------------+------------------------------------+
                                     | HTTPS (TLS 1.3)
                                     v
+-------------------------------------------------------------------------+
|                              EXPRESS API                                |
|  - Helmet HTTP Security Headers                                         |
|  - Rate Limiting (Brute-force & Bot Spam Protection)                    |
|  - Request Body Limit (10KB DoS Prevention)                             |
|  - Zod / Schema-based Input Sanitization                                |
|  - Timing-Safe HMAC-SHA256 Razorpay Signature Verification              |
|  - In-Memory Webhook Idempotency Store (Anti-Replay)                    |
+------------------------------------+------------------------------------+
                                     | Parameterized SQL ($1, $2)
                                     v
+-------------------------------------------------------------------------+
|                          POSTGRESQL / NEON DB                           |
|  - Principle of Least Privilege                                         |
|  - BCRYPT Password Hashing (Salt Rounds = 10)                           |
|  - Relational Foreign Key & Unique Idempotency Constraints              |
+-------------------------------------------------------------------------+
```

---

## 2. Authentication & Session Security

1. **Password Hashing:**
   - Passwords stored in the `admins` table are hashed using `bcrypt` (10 salt rounds). Plaintext passwords are never stored or logged.
2. **Session Management (JWT):**
   - Cryptographically signed JSON Web Tokens using HMAC-SHA256 (`node:crypto`).
   - Session duration limited to 24 hours (`exp` claim verified on every private request).
   - Signatures validated with constant-time equality checks (`crypto.timingSafeEqual`) to prevent side-channel timing attacks.
3. **Brute-Force & Credential Stuffing Defense:**
   - Admin login endpoint `/api/admin/login` is guarded by `authLimiter`: max 5 attempts per IP per 15-minute window.
   - Global rate limiter (`apiLimiter`): 100 requests per 15-minute window.
   - Student enquiry endpoint `/api/enquiries` is guarded by `enquiryLimiter`: max 10 submissions per 15 minutes.

---

## 3. Role-Based Access Control (RBAC) Matrix

Authorization is enforced strictly on the server:

| Capability | Superadmin | Admin | Editor | Unauthenticated Public |
|:---|:---:|:---:|:---:|:---:|
| View Published Courses & FAQs | Allowed | Allowed | Allowed | Allowed |
| Submit Enquiry / Application | Allowed | Allowed | Allowed | Allowed |
| Checkout & Verify Test Payment | Allowed | Allowed | Allowed | Allowed |
| Edit Course Content | Allowed | Allowed | Allowed | Denied (401) |
| Create / Delete Courses | Allowed | Allowed | **Denied (403)** | Denied (401) |
| View Student Enquiries & PII | Allowed | Allowed | **Denied (403)** | Denied (401) |
| Process Refunds & Financial Audits | Allowed | **Denied (403)** | **Denied (403)** | Denied (401) |
| User & Admin Role Management | Allowed | **Denied (403)** | **Denied (403)** | Denied (401) |

---

## 4. API Security & Input Validation

- **SQL Injection Prevention:** All database operations utilize parameterized queries (`$1, $2, ...`) via `pg` connection pool. Direct string concatenation in SQL statements is strictly prohibited.
- **Cross-Site Scripting (XSS):** Request bodies pass through `sanitizeBody` middleware, stripping dangerous HTML tags (`<`, `>`).
- **Payload Size Capping:** Request bodies are capped at `10kb` via `express.json({ limit: '10kb' })`, preventing buffer-overflow and memory exhaustion DoS attacks.
- **Safe Error Handling:** Production error responses sanitize system stack traces, returning only generic client-friendly messages.

---

## 5. Razorpay Payment Gateway Security

1. **Server-Side Pricing Authority:**
   - Client applications never dictate payment amounts. The payable amount is calculated server-side based on course ID and verified discount rules (`calculatePayableAmount`).
2. **HMAC-SHA256 Signature Verification:**
   - On payment completion, client passes `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`.
   - Server re-computes `HMAC_SHA256(order_id + "|" + payment_id, secret)` and compares using constant-time verification (`crypto.timingSafeEqual`).
3. **Webhook Integrity & Anti-Replay Protection:**
   - Webhook payloads are verified against the raw request body with `RAZORPAY_WEBHOOK_SECRET`.
   - Incoming webhook event IDs are tracked in an in-memory idempotency register (`checkAndRecordIdempotency`). Duplicate events received via network retries are safely discarded without re-triggering transactions.
4. **Cardholder Data Protection (PCI-DSS):**
   - Zero cardholder data (PAN, CVV, PIN, expiration) touches Actinura servers. Razorpay Checkout modal communicates directly with PCI-DSS compliant banking servers.

---

## 6. HTTP Security Headers (Helmet)

The Express application configures the following security headers:

- **Content-Security-Policy (CSP):** Restricts script, style, frame, and connect sources to trusted endpoints (self, Razorpay, Google Fonts).
- **Strict-Transport-Security (HSTS):** `max-age=31536000; includeSubDomains; preload` forcing HTTPS.
- **X-Content-Type-Options:** `nosniff` prevents MIME-type sniffing.
- **Referrer-Policy:** `strict-origin-when-cross-origin`.
- **Permissions-Policy:** Disables camera, microphone, and geolocation access unless explicitly granted.

---

## 7. Secret Management & Audit Findings

- No secrets or credentials are hardcoded in git.
- `.env` is added to `.gitignore`.
- `.env.example` provides explicit placeholder configurations without exposing API keys or secrets.
- In-flight secrets (DB URLs, Razorpay keys, JWT secrets) are loaded exclusively via environment variables.
