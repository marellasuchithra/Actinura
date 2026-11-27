# ACTINURA TECH ACADEMY — PRODUCTION WEB APPLICATION & CMS PLATFORM

A high-performance, secure, and production-ready educational technology platform and administrative portal engineered for **Actinura Tech Academy**.

Built with **React 18, Vite, Tailwind CSS, Amazon Ember Typography, Node.js, Express, Neon PostgreSQL, Razorpay, and Resend**.

---

## 🌟 Key Capabilities

1. **Course Catalogue & Generated Visuals:**
   - 5 custom 16:9 ed-tech visuals for core programs (Full-Stack Web Dev, Cloud DevOps, AI & Data Science, Cybersecurity, Mobile Dev).
   - Dynamic multi-filter engine (Category, Level, Delivery Format, Keyword Search) with `useMemo` optimization.
   - Zero-CLS images with lazy loading, decoding async, and aspect-video ratios.

2. **Online Registration & Admissions:**
   - Universal "Register Now" workflows across Navbar, Hero, Course Cards, Details, and Sticky CTAs.
   - Comprehensive RFC-compliant schema validation (anti-spam, rate-limited bot defense).
   - Real-time advisor notifications and applicant email dispatch.

3. **Razorpay Payment Integration (Module 6 & 7):**
   - Server-side fee calculation (tamper-proof pricing).
   - HMAC-SHA256 constant-time signature verification (`crypto.timingSafeEqual`).
   - Webhook raw-body verification and anti-replay idempotency protection.
   - Test mode simulation with automatic enrollment confirmation and receipt generation.

4. **Secure Admin CMS Dashboard:**
   - Role-Based Access Control (**Superadmin**, **Admin**, **Editor**).
   - 24-hour constant-time JWT sessions.
   - Real-time statistical metrics, course CRUD manager, applicant status workflow (`New` → `Contacted` → `Resolved` → `Archived`), and financial transaction audit ledger.

---

## 🛠️ Quick Start & Local Development

### Prerequisites
- Node.js >= 18.0.0 (Node 20, 22, or 25 recommended)
- PostgreSQL / Neon database connection (optional for local mock testing)

### 1. Installation & Environment Setup
```bash
# Clone or navigate to the workspace
cd D:\Actinura

# Copy configuration template
cp .env.example .env

# Install dependencies
cd frontend && npm install && cd ..
```

### 2. Run Automated Test Suite
```bash
# Runs 39 unit, integration, and security tests (sub-500ms execution)
npm test
```

### 3. Run Production Build
```bash
# Compiles code-split production chunks with vendor isolation
npm run build:frontend
```

### 4. Start Local Development Servers
```bash
# Start backend API (Port 5000)
npm run start:backend

# In a separate terminal, start frontend client (Port 5173)
cd frontend && npm run dev
```

---

## 📁 Repository & Modular Architecture

```
Actinura/
├── backend/                  # Node.js + Express REST API Server
│   └── src/
│       ├── config/           # PostgreSQL connection pool (Neon DB)
│       ├── controllers/      # courses, enquiries, payments, hackathons, auth
│       ├── database/         # schema.sql, performance indexes, seed data
│       ├── lib/              # jwt.js (native crypto authentication)
│       ├── middleware/       # auth.js (RBAC), cacheMiddleware.js, rateLimit.js, validator.js
│       ├── routes/           # REST endpoints (/courses, /enquiries, /hackathons...)
│       ├── services/         # paymentService.js, emailService.js (dual email alerts)
│       └── server.js         # Helmet security headers, rate limiting, error handling
├── frontend/                 # React 18 + Vite + Tailwind CSS Single Page Application
│   ├── public/               # Static assets & generated course visuals
│   │   └── courses/          # 5 generated course banner visuals
│   └── src/
│       ├── components/       # CourseCard, Navbar, Footer, RouteLoadingFallback
│       ├── context/          # React authentication & UI contexts
│       ├── pages/            # Home, Courses, Register, Hackathons, Admin CMS
│       ├── services/         # api.js client with resilient offline fallback
│       ├── App.jsx           # Code-split routing via React.Suspense & React.lazy
│       ├── index.css         # Amazon Ember @font-face typography definitions
│       └── main.jsx
├── docs/                     # Centralized Technical Documentation Library
│   ├── ARCHITECTURE.md       # System architecture specification & diagrams
│   ├── DATABASE.md           # PostgreSQL schema & Mermaid ER diagram
│   ├── ADMIN_GUIDE.md        # Administrator operations manual & CMS guide
│   ├── SECURITY.md           # Security policy, threat model, RBAC matrix
│   ├── PAYMENT_INTEGRATION.md# Razorpay checkout, signatures, and webhooks
│   ├── TESTING.md            # QA report (100% test pass verification)
│   └── MAINTENANCE.md        # Reliability, monitoring, and backups
├── tests/                    # Automated Test Suite (43 Unit & Integration Tests)
│   ├── unit/                 # Course management, fees, admissions, payment signatures, utilities
│   └── integration/          # API security, RBAC defense, payment endpoint verification
├── scripts/                  # Database & Utility Scripts (migrate, backup, test-registration)
├── backups/                  # Database snapshots and seed backups
├── start-all.bat             # One-click launcher: starts Backend + Frontend + Browser
├── start-backend.bat         # One-click launcher: starts Backend only (Port 5000)
├── start-frontend.bat        # One-click launcher: starts Frontend only (Port 5173)
├── test-registration.bat     # CLI test script for registration & dual email dispatch
├── package.json              # Root package orchestrator
└── README.md                 # Project overview & documentation
```

---

## 📚 Complete Technical Documentation Library

All system documentation is organized inside the [`docs/`](file:///d:/Actinura/docs/) directory:

- [System Architecture Specification](file:///d:/Actinura/docs/ARCHITECTURE.md)
- [Database Architecture & Schema](file:///d:/Actinura/docs/DATABASE.md)
- [Testing & Quality Assurance Report](file:///d:/Actinura/docs/TESTING.md)
- [Security Policy & RBAC Matrix](file:///d:/Actinura/docs/SECURITY.md)
- [Payment Gateway Integration Manual](file:///d:/Actinura/docs/PAYMENT_INTEGRATION.md)
- [Administrator Operational Manual](file:///d:/Actinura/docs/ADMIN_GUIDE.md)
- [System Maintenance & Reliability Guide](file:///d:/Actinura/docs/MAINTENANCE.md)
