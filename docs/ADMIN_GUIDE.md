# ACTINURA TECH ACADEMY — ADMINISTRATOR OPERATIONAL MANUAL (MODULE 5)

**Target Audience:** System Administrators, Academic Advisors, and Content Editors  
**Admin Portal URL:** `/admin/login` → `/admin/dashboard`

---

## 1. Access Credentials & Roles

| Role | Default Access Scope | Example Operations |
|:---|:---|:---|
| **Superadmin** | Unrestricted system-wide control | User management, refunds, system audits, server configuration |
| **Admin** | Admissions & Curriculum management | Create/edit courses, manage learner registrations, view transactions |
| **Editor** | Content & Typography management | Update course descriptions, edit FAQs, review curriculum copy |

- **Default Administrator Login (Local Development / Seed):**
  - **Email:** `admin@actinura.com`
  - **Password:** `Admin@Actinura2026!`

---

## 2. Managing Courses

### 2.1 Viewing and Filtering Courses
- Navigate to `/admin/courses`.
- View all published and draft courses with status indicators (`Upcoming`, `Open for Enquiries`, `Currently Running`, `Closed`).

### 2.2 Creating a New Course Offering
1. Click **"+ Add Course"**.
2. Complete required fields:
   - **Course Title** (e.g. *Full-Stack Web Development*)
   - **URL Slug** (kebab-case, e.g. *full-stack-web-development*)
   - **Category** (*Software Engineering, Cloud & Infrastructure, Data & AI, Security, Mobile Development*)
   - **Experience Level** (*Beginner, Intermediate, Advanced*)
   - **Tuition Fee (₹)** (e.g. *45000*)
   - **Delivery Format** (*Online, Offline, Hybrid*)
   - **Duration** (e.g. *16 Weeks*)
   - **Cover Visual** (Select from generated ed-tech 16:9 banners)
3. Add at least one curriculum module under Syllabus.
4. Toggle **"Publish Course"** to make it publicly discoverable.
5. Click **"Save Course"**.

---

## 3. Managing Course Inquiries & Admissions

- Navigate to `/admin/enquiries`.
- Filter applicants by status: `New`, `Contacted`, `Resolved`, `Archived`.
- **Workflow Status Transitions:**
  1. **New:** Newly submitted form awaiting academic advisor review.
  2. **Contacted:** Academic advisor reached out via phone or email for consultation.
  3. **Resolved:** Learner batch finalized, confirmed, or payment initiated.
  4. **Archived:** Historical record or applicant postponed enrollment.

---

## 4. Payment & Financial Audits

- Navigate to `/admin/dashboard` > **"Payments & Audits"** tab.
- View real-time transaction ledger:
  - Razorpay Order ID & Payment ID
  - Learner Name and Course Title
  - Tuition Amount Paid (₹)
  - Verification Status (`captured`, `refunded`, `failed`)
  - Receipt Reference Number
- **Processing Refunds (Superadmin Only):**
  - Click **"Refund"** on eligible captured transactions.
  - Confirm authorization prompt. Receipt record updates to `refunded`.

---

## 5. Managing Frequently Asked Questions (FAQs)

- Navigate to `/admin/faqs`.
- Add, edit, or reorder common student questions regarding course delivery, prerequisite knowledge, installment plans, and lab sessions.
- Changes propagate immediately to `/faqs` and the Homepage FAQ section.
