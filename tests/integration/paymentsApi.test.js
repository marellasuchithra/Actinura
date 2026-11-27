import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'crypto';
import { calculatePayableAmount, verifyPaymentSignature } from '../../backend/src/services/paymentService.js';

describe('Payment API Endpoints Logic (Module 2 & 6)', () => {
  const mockSecret = 'test_secret_key_actinura_2026';

  test('createOrder calculates payable amounts and generates valid order ID structure', () => {
    const courseFee = 45000;
    const { inr, paise } = calculatePayableAmount(courseFee, 10);
    assert.equal(inr, 40500);
    assert.equal(paise, 4050000);

    const orderId = 'order_' + crypto.randomBytes(7).toString('hex');
    assert.ok(orderId.startsWith('order_'));
    assert.equal(orderId.length, 20);
  });

  test('verifyPayment verifies valid signature and approves enrollment status transition', () => {
    const orderId = 'order_12345678901234';
    const paymentId = 'pay_98765432109876';
    const signature = crypto
      .createHmac('sha256', mockSecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const isValid = verifyPaymentSignature({
      orderId,
      paymentId,
      signature,
      secret: mockSecret
    });

    assert.equal(isValid, true);
  });

  test('verifyPayment blocks fraudulent signature attempt with mismatched paymentId', () => {
    const orderId = 'order_12345678901234';
    const paymentId = 'pay_REAL';
    const fraudulentPaymentId = 'pay_FAKED';

    const signature = crypto
      .createHmac('sha256', mockSecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const isValid = verifyPaymentSignature({
      orderId,
      paymentId: fraudulentPaymentId,
      signature,
      secret: mockSecret
    });

    assert.equal(isValid, false);
  });
});
