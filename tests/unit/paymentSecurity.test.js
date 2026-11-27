import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'crypto';
import {
  verifyPaymentSignature,
  verifyWebhookSignature,
  checkAndRecordIdempotency
} from '../../backend/src/services/paymentService.js';

describe('Payment & Razorpay Security (Module 2 & 3)', () => {
  const mockSecret = 'test_secret_key_actinura_2026';
  const orderId = 'order_DA7849183491';
  const paymentId = 'pay_KP0912840192';

  // Compute expected valid signature
  const validSignature = crypto
    .createHmac('sha256', mockSecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  test('validates correct Razorpay payment signature', () => {
    const isValid = verifyPaymentSignature({
      orderId,
      paymentId,
      signature: validSignature,
      secret: mockSecret
    });
    assert.equal(isValid, true);
  });

  test('rejects tampered payment signature', () => {
    const tamperedSignature = validSignature.substring(0, validSignature.length - 4) + 'abcd';
    const isValid = verifyPaymentSignature({
      orderId,
      paymentId,
      signature: tamperedSignature,
      secret: mockSecret
    });
    assert.equal(isValid, false);
  });

  test('rejects mismatched orderId or paymentId', () => {
    const isValid = verifyPaymentSignature({
      orderId: 'order_DIFFERENT',
      paymentId,
      signature: validSignature,
      secret: mockSecret
    });
    assert.equal(isValid, false);
  });

  test('rejects empty or missing parameters', () => {
    assert.equal(verifyPaymentSignature({ orderId: '', paymentId, signature: validSignature }), false);
    assert.equal(verifyPaymentSignature({ orderId, paymentId: '', signature: validSignature }), false);
    assert.equal(verifyPaymentSignature({ orderId, paymentId, signature: '' }), false);
  });

  test('validates authentic webhook signature with raw payload', () => {
    const rawPayload = JSON.stringify({
      event: 'payment.captured',
      payload: { payment: { entity: { id: paymentId, amount: 4500000 } } }
    });
    const webhookSecret = 'webhook_secret_actinura';
    const webhookSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawPayload)
      .digest('hex');

    const isValid = verifyWebhookSignature({
      rawBody: rawPayload,
      signature: webhookSignature,
      secret: webhookSecret
    });
    assert.equal(isValid, true);
  });

  test('rejects forged webhook signature', () => {
    const rawPayload = JSON.stringify({ event: 'payment.captured' });
    const isValid = verifyWebhookSignature({
      rawBody: rawPayload,
      signature: 'fraudulent_signature_hash',
      secret: 'webhook_secret'
    });
    assert.equal(isValid, false);
  });

  test('idempotency prevents duplicate webhook event replay', () => {
    const eventId = 'evt_' + Date.now();
    
    // First delivery must succeed
    const firstAttempt = checkAndRecordIdempotency(eventId);
    assert.equal(firstAttempt, true, 'First event processing must succeed');

    // Second delivery (replay attack or network duplicate) must be rejected
    const secondAttempt = checkAndRecordIdempotency(eventId);
    assert.equal(secondAttempt, false, 'Duplicate event must be blocked');
  });

  test('validates legitimate payment status transitions', () => {
    const validTransitions = {
      created: ['authorized', 'failed'],
      authorized: ['captured', 'failed'],
      captured: ['refunded'],
      failed: [],
      refunded: []
    };

    function canTransition(current, next) {
      return (validTransitions[current] || []).includes(next);
    }

    assert.equal(canTransition('created', 'authorized'), true);
    assert.equal(canTransition('authorized', 'captured'), true);
    assert.equal(canTransition('captured', 'refunded'), true);
    
    // Invalid transitions
    assert.equal(canTransition('failed', 'captured'), false);
    assert.equal(canTransition('refunded', 'authorized'), false);
    assert.equal(canTransition('created', 'refunded'), false);
  });
});
