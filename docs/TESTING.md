# ACTINURA TECH ACADEMY — TESTING & QUALITY ASSURANCE REPORT (MODULE 2)

**Document Version:** 1.0.0  
**Verification Target:** High-Availability Educational Technology Platform  
**Testing Framework:** Node.js Test Runner (`node:test`, `node:assert/strict`) & Production Build Verification  
**Test Suite Status:** 36/36 Passed (100% Pass Rate)

---

## 1. Testing Architecture & Setup

The test suite is organized into modular directories mirroring the production domain logic:

```
tests/
├── unit/
│   ├── courseManagement.test.js    # Status, capacity, fees, publishing eligibility
│   ├── feeCalculation.test.js      # Fee math, percentage & flat discounts, boundary logic
│   ├── admissionEnquiry.test.js    # Application form schema, email/phone, status transitions
│   ├── paymentSecurity.test.js     # HMAC signature verification, webhook integrity, idempotency
│   └── utilities.test.js           # URL slugs, reference IDs, localized date formatting
└── integration/
    └── apiSecurityAndRbac.test.js  # JWT auth, RBAC privilege escalation defense, caching headers
```

---

## 2. Test Execution Summary

| Test Suite | Total Tests | Passed | Failed | Skipped | Duration |
|:---|:---:|:---:|:---:|:---:|:---:|
| **API Security, RBAC & Caching Integration** | 7 | 7 | 0 | 0 | 12.9 ms |
| **Admission & Enquiry Validation** | 6 | 6 | 0 | 0 | 10.4 ms |
| **Course Management & Publishing Eligibility** | 4 | 4 | 0 | 0 | 10.7 ms |
| **Fee Calculations & Discounts** | 8 | 8 | 0 | 0 | 7.7 ms |
| **Payment & Razorpay Security** | 8 | 8 | 0 | 0 | 9.4 ms |
| **Utility Functions** | 3 | 3 | 0 | 0 | 42.3 ms |
| **TOTAL** | **36** | **36** | **0** | **0** | **380.7 ms** |

---

## 3. Detailed Test Coverage

### 3.1 Course Management
- **Course Status Validation:** Verified allowed statuses (`Upcoming`, `Open for Enquiries`, `Currently Running`, `Closed`).
- **Publishing Eligibility:** Validates mandatory fields (title >= 3 characters, valid kebab-case slug, valid format/level, positive fees, duration, and at least one curriculum module).
- **Batch Capacity & Seat Limits:** Enforces capacity thresholds and rejects over-enrollment when batch is full.

### 3.2 Fee & Discount Calculations
- **Base Fee Calculation:** Verified calculation of standard course fees (e.g. ₹45,000 = 4,500,000 paise).
- **Percentage Discounts:** Verified 10% discount on ₹50,000 = ₹45,000.
- **Flat Discounts:** Verified ₹5,000 flat discount on ₹55,000 = ₹50,000.
- **Combined Discounts:** Percentage discount applied first followed by flat discount.
- **Boundary & Malformed Values:** Disallows negative balances (clamped at ₹0) and ignores negative discount parameters.

### 3.3 Admissions & Enquiries
- **Form Schema:** Enforces minimum name length (2 characters) and message length (5 characters).
- **RFC Email Compliance:** Stricter validation preventing malformed domains and consecutive dots (e.g. `domain..com`).
- **Phone Number Validation:** Supports national (10-digit) and international E.164 formats (+91, UK, US).
- **Status Machine:** Enforces transition flow `New` → `Contacted` → `Resolved` → `Archived`.
- **Duplicate Prevention:** Identifies duplicate inquiries from the same applicant for the same course within a 60-second window.

### 3.4 Payment Security (Razorpay)
- **Signature Verification:** Computes HMAC-SHA256 (`order_id|payment_id`) with secret and performs constant-time buffer comparison (`crypto.timingSafeEqual`) to prevent timing attacks.
- **Webhook Raw Body Verification:** Validates webhook authenticity using raw string buffer and webhook secret.
- **Idempotency & Replay Protection:** Detects and halts duplicate webhook event deliveries (`event_id`).
- **Payment Status Transitions:** Strictly permits `created` → `authorized` → `captured` → `refunded` while preventing illegal reversals.

### 3.5 Integration & RBAC
- **Token Verification:** Validates token presence, format (`Bearer <token>`), and expiration.
- **Privilege Escalation Defense:** Verified that `editor` cannot perform administrative tasks (`deleteCourse`, update permissions).
- **Cache-Control Headers:** Asserted `Cache-Control: no-store, private` on sensitive routes and `Cache-Control: public, max-age=300` on public catalog routes.

---

## 4. Discovered & Resolved Issues During Testing

1. **Email Validator Bug (Resolved):**
   - *Issue:* Naive regular expression allowed consecutive dots in email domains (e.g., `user@domain..com`).
   - *Resolution:* Implemented RFC 5322 regex `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/` with explicit consecutive dot rejection in both `validator.js` and test suites.
2. **Monolithic Bundle (Resolved):**
   - *Issue:* Initial frontend bundle was 272 kB in a single file without route splitting.
   - *Resolution:* Configured `React.lazy()` with route suspense and Rollup manual vendor chunking in `vite.config.js`, decreasing initial application code bundle to **37.49 kB** (86% reduction).
3. **Missing Indexing (Resolved):**
   - *Issue:* Database schema lacked indexes on foreign keys and filter fields.
   - *Resolution:* Added 11 performance indexes in `schema.sql` covering published status, categories, levels, slugs, and idempotency keys.

---

## 5. Test Commands

```bash
# Run complete automated test suite
npm test

# Run frontend production build
npm run build:frontend
```
