import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calculatePayableAmount } from '../../backend/src/services/paymentService.js';

describe('Fee Calculations (Module 2)', () => {
  test('calculates correct amount without discount', () => {
    const result = calculatePayableAmount(45000, 0, 0);
    assert.equal(result.inr, 45000);
    assert.equal(result.paise, 4500000);
  });

  test('applies percentage discount accurately (10% off on 50,000)', () => {
    const result = calculatePayableAmount(50000, 10, 0);
    assert.equal(result.inr, 45000);
    assert.equal(result.paise, 4500000);
  });

  test('applies flat discount accurately (₹5,000 off on ₹55,000)', () => {
    const result = calculatePayableAmount(55000, 0, 5000);
    assert.equal(result.inr, 50000);
    assert.equal(result.paise, 5000000);
  });

  test('applies combined percentage and flat discount', () => {
    // 40,000 with 10% discount -> 36,000, then flat ₹2,000 off -> 34,000
    const result = calculatePayableAmount(40000, 10, 2000);
    assert.equal(result.inr, 34000);
    assert.equal(result.paise, 3400000);
  });

  test('handles 100% discount cleanly without negative balance', () => {
    const result = calculatePayableAmount(45000, 100, 0);
    assert.equal(result.inr, 0);
    assert.equal(result.paise, 0);
  });

  test('clamps discounts exceeding 100% to 100%', () => {
    const result = calculatePayableAmount(45000, 150, 0);
    assert.equal(result.inr, 0);
    assert.equal(result.paise, 0);
  });

  test('handles invalid/negative discount inputs gracefully by treating as 0', () => {
    const result = calculatePayableAmount(50000, -20, -500);
    assert.equal(result.inr, 50000);
    assert.equal(result.paise, 5000000);
  });

  test('throws descriptive error on invalid base fee', () => {
    assert.throws(() => calculatePayableAmount(-100), /Invalid base fee/);
    assert.throws(() => calculatePayableAmount('not-a-number'), /Invalid base fee/);
  });
});
