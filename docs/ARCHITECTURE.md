# ACTINURA TECH ACADEMY — SYSTEM ARCHITECTURE SPECIFICATION (MODULE 5 & 6)

**Architecture Version:** 1.0.0  
**Domain:** Enterprise Educational Technology & Engineering Training Platform  
**Target:** High Availability, Zero-CLS Performance, Sub-400ms Test Suite, Robust Security

---

## 1. System Architecture Diagram

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Browser (Desktop, Mobile, Tablet)"]
        UI["React 18 SPA (Vite / Tailwind)"]
        EmberFont["Amazon Ember Typography"]
        Router["Code-Split Suspense Router"]
    end

    subgraph CDNLayer ["Edge & CDN Layer (Cloudflare & Vercel)"]
        EdgeCache["Edge Static Asset Cache (1 Year Immutable)"]
        WAF["Cloudflare DDoS & TLS 1.3 Termination"]
    end

    subgraph APILayer ["Backend Application Server (Express & Node.js)"]
        Helmet["Security Headers (CSP, HSTS, X-Content-Type)"]
        RateLimiters["Rate Limiters (Auth, Enquiries, Global)"]
        Sanitizer["XSS Input Sanitizer & 10KB Body Cap"]
        CacheMiddleware["In-Memory Cache (300s TTL / Instant Invalidation)"]
        AuthRBAC["JWT & RBAC Middleware (Superadmin, Admin, Editor)"]
        
        subgraph Controllers ["Controllers & Handlers"]
            CourseCtrl["coursesController"]
            EnquiryCtrl["enquiriesController"]
            AuthCtrl["authController"]
            PaymentCtrl["paymentsController"]
            FaqCtrl["faqsController"]
        end

        subgraph Services ["Business Service Layer"]
            PaymentSvc["paymentService (HMAC-SHA256, Idempotency)"]
            EmailSvc["emailService (Resend Integration)"]
            CourseSvc["Course Calculation & Publishing Rules"]
        end
    end

    subgraph DatabaseLayer ["Data Persistence & External Services"]
        NeonDB[("Neon PostgreSQL Serverless DB\n(Indexed Relational Schema)")]
        Razorpay["Razorpay Payment Gateway (Test & Live API)"]
        Resend["Resend Transactional Email API"]
    end

    UI --> WAF
    WAF --> EdgeCache
    WAF --> Helmet
    Helmet --> RateLimiters
    RateLimiters --> Sanitizer
    Sanitizer --> CacheMiddleware
    CacheMiddleware --> AuthRBAC
    AuthRBAC --> Controllers
    Controllers --> Services
    Services --> NeonDB
    Services --> Razorpay
    Services --> Resend
```

---

## 2. Logical Separation of Modules (Module 6)

The project adheres to strict separation of concerns, eliminating circular dependencies and isolating domain logic:

```
Actinura/
├── backend/
│   └── src/
│       ├── config/           # Database pool connections (Neon PostgreSQL)
│       ├── controllers/      # Request handlers & response formatting
│       ├── database/         # schema.sql, performance indexes, seed data
│       ├── lib/              # Zero-dependency utilities (jwt.js)
│       ├── middleware/       # auth.js (RBAC), cacheMiddleware.js, rateLimit.js, validator.js
│       ├── routes/           # REST endpoints (courses, enquiries, payments, auth, faqs)
│       ├── services/         # paymentService.js, emailService.js
│       └── server.js         # Express app bootstrap, helmet, error handling
├── frontend/
│   ├── public/               # Static assets & course banner visuals
│   └── src/
│       ├── components/       # CourseCard, Navbar, Footer, RouteLoadingFallback
│       ├── pages/            # Home, Courses, CourseDetails, Register, Checkout, Admin pages
│       ├── services/         # api.js client & resilient offline fallbacks
│       ├── App.jsx           # Lazy routing with React.Suspense
│       ├── index.css         # Amazon Ember @font-face declarations
│       └── main.jsx          # React DOM entry
├── tests/
│   ├── unit/                 # Course management, fees, admissions, payment signatures, utilities
│   └── integration/          # API security, RBAC defense, payment endpoint verification
├── scripts/                  # Database migration, backup, and restore tools
└── docs/                     # Full technical manuals
```

---

## 3. Data Flow Architecture

### 3.1 Course Discovery & Catalog Browsing
1. User visits `/courses`.
2. Frontend queries `GET /api/courses` with category/level filters.
3. `cacheMiddleware` checks in-memory store:
   - On **HIT**: Returns cached JSON with `X-Cache: HIT` and `Cache-Control: public, max-age=300`.
   - On **MISS**: Database executes indexed query selecting only summary fields. Response is stored in cache with `X-Cache: MISS`.
4. Frontend renders `CourseCard` components wrapped in `React.memo` with explicit image dimensions (no layout shift).

### 3.2 Registration & Admission
1. User submits inquiry on `/register`.
2. Request passes through `enquiryLimiter` (10 submissions / 15m) and `validateEnquiry` (RFC email regex, phone check, sanitization).
3. Record created in `enquiries` table with status `New`.
4. Confirmation email generated via `emailService` and dispatched asynchronously.

### 3.3 Payment & Enrollment
1. User clicks "Proceed to Checkout" on `/courses/:slug` or `/checkout`.
2. Frontend requests `/api/payments/create-order`.
3. Server queries base tuition fee, applies valid promo discount (e.g. `EARLYBIRD10`), and creates order ID.
4. Razorpay Checkout modal handles test payment.
5. On completion, client calls `/api/payments/verify`.
6. Server recomputes `HMAC_SHA256(orderId|paymentId, secret)` and compares using `crypto.timingSafeEqual`.
7. Status updated to `captured`, receipt generated, and receipt email sent.
