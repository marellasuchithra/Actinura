# ACTINURA TECH ACADEMY — PAYMENT GATEWAY INTEGRATION MANUAL (MODULE 5)

**Payment Provider:** Razorpay  
**Currency:** INR (₹)  
**Supported Methods:** UPI, Credit Cards, Debit Cards, NetBanking, EMI  
**Integration Mode:** Server-side order creation + Checkout modal + HMAC-SHA256 signature verification

---

## 1. Payment Architecture Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Learner as Prospective Learner
    participant UI as Frontend (React / Checkout)
    participant API as Actinura Express Server
    participant DB as Neon PostgreSQL
    participant RZP as Razorpay Payment Gateway

    Learner->>UI: Selects Course & Clicks "Proceed to Checkout"
    UI->>API: POST /api/payments/create-order { course_id, discount_code }
    API->>DB: Query authoritative base tuition fee
    API->>API: Calculate discount & payable amount in paise
    API-->>UI: Returns { order_id, amount_paise, receipt, currency: "INR" }
    UI->>RZP: Open Razorpay Checkout Modal
    Learner->>RZP: Completes payment via UPI / Card (Test Mode)
    RZP-->>UI: Returns { razorpay_order_id, razorpay_payment_id, razorpay_signature }
    UI->>API: POST /api/payments/verify { order_id, payment_id, signature }
    API->>API: Compute HMAC_SHA256(order_id + "|" + payment_id, secret)
    API->>API: crypto.timingSafeEqual comparison
    alt Valid Signature
        API->>DB: UPDATE payments SET status='captured'
        API-->>UI: Return 200 OK + Enrollment Receipt
        API--)Learner: Dispatches Confirmation & Receipt Email
    else Tampered / Invalid Signature
        API-->>UI: Return 400 Bad Request (Invalid signature)
    end
```

---

## 2. Server-Side Calculations (Never Trust Client)

To eliminate price tampering:
1. The client sends only `course_id` and optional `discount_code`.
2. The server queries the database for the course's tuition fee.
3. Server function `calculatePayableAmount(baseFee, discountPercent, flatDiscount)` computes the exact amount in rupees and paise.

---

## 3. Cryptographic Signature Verification

```javascript
import crypto from 'crypto';

export function verifyPaymentSignature({ orderId, paymentId, signature, secret }) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  // Constant-time buffer comparison protects against timing attacks
  return crypto.timingSafeEqual(
    Buffer.from(expectedSignature, 'utf-8'),
    Buffer.from(signature, 'utf-8')
  );
}
```

---

## 4. Webhook Processing & Anti-Replay Idempotency

- Webhook endpoint: `POST /api/payments/webhook`
- Verified against the raw request body with `RAZORPAY_WEBHOOK_SECRET`.
- Incoming event IDs (`payload.event_id`) are recorded in an in-memory cache to block replay attacks or duplicate network deliveries.
- Supported events:
  - `payment.captured`
  - `payment.failed`
  - `refund.processed`

---

## 5. Refund Workflow

Authorized refunds are processed by Superadministrators via `POST /api/payments/admin/refund`:
1. Superadmin validates enrollment cancellation or withdrawal request.
2. Order is updated to `refunded` status in database with reason and audit timestamp.
3. Razorpay refund API triggered with original `payment_id`.
4. Automated refund confirmation email sent to learner.

---

## 6. Live Mode Activation Requirements

1. **Merchant KYC Approval:** Completed verification of bank account, PAN, GSTIN, and business registration certificate in Razorpay Dashboard.
2. **Mandatory Legal Pages Active:**
   - Privacy Policy (`/privacy`)
   - Terms & Conditions (`/terms`)
   - Refund & Cancellation Policy (`/refund`)
   - Contact Us with address & phone (`/contact`)
3. **Switch Credentials:**
   Set `RAZORPAY_KEY_ID=rzp_live_...` and `RAZORPAY_KEY_SECRET=...` in production environment variables.
