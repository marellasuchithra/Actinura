# ACTINURA TECH ACADEMY — DATABASE ARCHITECTURE & SCHEMA (MODULE 5)

**Database Management System:** PostgreSQL 15+ (Neon Serverless PostgreSQL)  
**Schema File:** [backend/src/database/schema.sql](file:///d:/Actinura/backend/src/database/schema.sql)  
**Encryption:** pgcrypto extension (`gen_random_uuid()`)

---

## 1. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    ADMINS ||--o{ COURSES : "creates and updates"
    COURSES ||--|{ COURSE_MODULES : "contains syllabus"
    COURSES ||--o{ ENQUIRIES : "received for"
    COURSES ||--o{ PAYMENTS : "enrolled via"
    ENQUIRIES ||--o{ PAYMENTS : "converted to"

    ADMINS {
        uuid id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role "superadmin, admin, editor"
        timestamptz created_at
    }

    COURSES {
        uuid id PK
        varchar title
        varchar slug UK
        text short_description
        text description
        varchar category
        varchar level "Beginner, Intermediate, Advanced"
        varchar image_url
        varchar duration
        varchar format "Online, Offline, Hybrid"
        numeric fees
        jsonb syllabus
        varchar status "Upcoming, Open for Enquiries, Currently Running, Closed"
        boolean is_published
        timestamptz created_at
    }

    COURSE_MODULES {
        uuid id PK
        uuid course_id FK
        varchar module_title
        text module_description
        int display_order
    }

    ENQUIRIES {
        uuid id PK
        varchar name
        varchar email
        varchar phone
        uuid course_id FK
        varchar education
        varchar preferred_schedule
        text message
        varchar status "New, Contacted, Resolved, Archived"
        timestamptz created_at
    }

    PAYMENTS {
        uuid id PK
        varchar order_id UK
        varchar payment_id UK
        varchar signature
        uuid enquiry_id FK
        uuid course_id FK
        numeric amount
        varchar currency "INR"
        varchar status "created, authorized, captured, failed, refunded"
        varchar receipt
        varchar idempotency_key UK
        jsonb metadata
        timestamptz created_at
    }

    FAQS {
        uuid id PK
        text question
        text answer
        int display_order
        boolean is_published
        timestamptz created_at
    }
```

---

## 2. Table Specifications

### 2.1 `admins`
Stores privileged administrative staff and instructors with role-based credentials.
- `id` (UUID, Primary Key)
- `name` (VARCHAR(100), NOT NULL)
- `email` (VARCHAR(150), UNIQUE, NOT NULL)
- `password_hash` (VARCHAR(255), BCRYPT hashed)
- `role` (VARCHAR(50), CHECK IN ('superadmin', 'admin', 'editor'))

### 2.2 `courses`
Stores technical programs, syllabus metadata, duration, format, and fees.
- `id` (UUID, Primary Key)
- `title` (VARCHAR(200), NOT NULL)
- `slug` (VARCHAR(220), UNIQUE, NOT NULL)
- `fees` (NUMERIC(10, 2), non-negative)
- `status` (VARCHAR(50), CHECK IN ('Upcoming', 'Open for Enquiries', 'Currently Running', 'Closed'))
- `is_published` (BOOLEAN, DEFAULT false)

### 2.3 `enquiries`
Stores prospective student registration and consultation requests.
- `id` (UUID, Primary Key)
- `name`, `email`, `phone`, `education`, `preferred_schedule`
- `course_id` (UUID, REFERENCES `courses(id)` ON DELETE SET NULL)
- `status` (VARCHAR(50), CHECK IN ('New', 'Contacted', 'Resolved', 'Archived'))

### 2.4 `payments`
Stores Razorpay financial transactions, audit logs, and verified receipts.
- `id` (UUID, Primary Key)
- `order_id` (VARCHAR(100), UNIQUE, NOT NULL)
- `payment_id` (VARCHAR(100), UNIQUE)
- `amount` (NUMERIC(10, 2), NOT NULL)
- `status` (VARCHAR(50), CHECK IN ('created', 'authorized', 'captured', 'failed', 'refunded'))
- `idempotency_key` (VARCHAR(150), UNIQUE)

---

## 3. Database Indexes (Performance Optimization)

```sql
CREATE INDEX idx_courses_published ON courses(is_published);
CREATE INDEX idx_courses_slug ON courses(slug);
CREATE INDEX idx_courses_category_level ON courses(category, level);
CREATE INDEX idx_courses_format ON courses(format);
CREATE INDEX idx_courses_created_at ON courses(created_at DESC);

CREATE INDEX idx_course_modules_course_order ON course_modules(course_id, display_order ASC);

CREATE INDEX idx_enquiries_status ON enquiries(status);
CREATE INDEX idx_enquiries_email ON enquiries(email);
CREATE INDEX idx_enquiries_created ON enquiries(created_at DESC);

CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_payment_id ON payments(payment_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_idempotency ON payments(idempotency_key);
```
