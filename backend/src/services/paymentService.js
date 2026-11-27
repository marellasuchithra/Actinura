import crypto from 'crypto';

/**
 * Razorpay Payment Security & Processing Service
 * Enforces server-side fee calculations, signature verifications, and idempotency
 */

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder_id';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'rzp_test_placeholder_secret_key_2026';
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_webhook_secret_key_2026';

// Cache processed webhook / order IDs in memory to prevent replay attacks
const processedEvents = new Set();

/**
 * Calculate payable amount securely on server side
 * Prevents client-side price tampering
 */
export function calculatePayableAmount(baseFee, discountPercent = 0, flatDiscount = 0) {
  const fee = Number(baseFee);
  if (isNaN(fee) || fee < 0) {
    throw new Error('Invalid base fee');
  }

  const validDiscountPercent = Math.min(100, Math.max(0, Number(discountPercent) || 0));
  const validFlatDiscount = Math.max(0, Number(flatDiscount) || 0);

  const discountedByPercent = fee * (1 - validDiscountPercent / 100);
  const finalAmount = Math.max(0, discountedByPercent - validFlatDiscount);

  // Return amount in INR and amount in paise (Razorpay standard)
  return {
    inr: Math.round(finalAmount * 100) / 100,
    paise: Math.round(finalAmount * 100)
  };
}

/**
 * Verify Razorpay Checkout Signature
 * Formula: HMAC_SHA256(order_id + "|" + payment_id, secret) === signature
 */
export function verifyPaymentSignature({ orderId, paymentId, signature, secret = RAZORPAY_KEY_SECRET }) {
  if (!orderId || !paymentId || !signature) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  // Constant-time comparison to prevent timing attacks
  try {
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'utf-8'),
      Buffer.from(signature, 'utf-8')
    );
  } catch (err) {
    return false;
  }
}

/**
 * Verify Razorpay Webhook Signature using raw payload buffer
 * Header: X-Razorpay-Signature
 */
export function verifyWebhookSignature({ rawBody, signature, secret = RAZORPAY_WEBHOOK_SECRET }) {
  if (!rawBody || !signature) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'utf-8'),
      Buffer.from(signature, 'utf-8')
    );
  } catch (err) {
    return false;
  }
}

/**
 * Verify Webhook Event Idempotency
 * Prevents processing identical webhook events multiple times
 */
export function checkAndRecordIdempotency(eventId) {
  if (!eventId) return false;
  if (processedEvents.has(eventId)) {
    return false; // Duplicate replay detected
  }
  processedEvents.add(eventId);

  // Limit memory set size
  if (processedEvents.size > 10000) {
    const firstItem = processedEvents.values().next().value;
    processedEvents.delete(firstItem);
  }

  return true;
}
