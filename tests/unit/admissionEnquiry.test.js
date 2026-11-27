import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('Admission & Enquiry Validation (Module 2)', () => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\d{7,15}$/;

  function validateApplication({ name, email, phone, message }) {
    const errors = [];
    if (!name || name.trim().length < 2) errors.push('Invalid name');
    if (!email || !emailRegex.test(email.trim()) || email.includes('..')) errors.push('Invalid email');
    if (!message || message.trim().length < 5) errors.push('Invalid message');
    if (phone) {
      const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
      if (!phoneRegex.test(cleanPhone)) errors.push('Invalid phone');
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  test('accepts valid full application form', () => {
    const validData = {
      name: 'Aditya Verma',
      email: 'aditya.verma@example.com',
      phone: '+91 9876543210',
      message: 'Interested in the Full-Stack Web Development cohort starting next month.'
    };
    const res = validateApplication(validData);
    assert.equal(res.isValid, true);
    assert.equal(res.errors.length, 0);
  });

  test('rejects missing or too short student name', () => {
    const res = validateApplication({
      name: 'A',
      email: 'valid@example.com',
      message: 'Valid message content'
    });
    assert.equal(res.isValid, false);
    assert.ok(res.errors.includes('Invalid name'));
  });

  test('rejects malformed email formats', () => {
    const invalidEmails = ['plainaddress', '@missingusername.com', 'user@.com', 'user@domain..com'];
    for (const email of invalidEmails) {
      const res = validateApplication({
        name: 'Jane Doe',
        email,
        message: 'Valid message content'
      });
      assert.equal(res.isValid, false, `Expected ${email} to fail validation`);
      assert.ok(res.errors.includes('Invalid email'));
    }
  });

  test('validates international and national phone formats', () => {
    const validPhones = ['+91 98765 43210', '(555) 123-4567', '9876543210', '+44 20 7946 0958'];
    for (const phone of validPhones) {
      const res = validateApplication({
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone,
        message: 'Valid message'
      });
      assert.equal(res.isValid, true, `Phone ${phone} should be valid`);
    }

    const invalidPhones = ['123', 'abc1234567', 'phone#notvalid'];
    for (const phone of invalidPhones) {
      const res = validateApplication({
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone,
        message: 'Valid message'
      });
      assert.equal(res.isValid, false, `Phone ${phone} should be invalid`);
    }
  });

  test('enforces strict enquiry status transitions', () => {
    const validTransitions = {
      New: ['Contacted', 'Archived'],
      Contacted: ['Resolved', 'Archived'],
      Resolved: ['Archived'],
      Archived: []
    };

    function isValidTransition(from, to) {
      return (validTransitions[from] || []).includes(to);
    }

    assert.equal(isValidTransition('New', 'Contacted'), true);
    assert.equal(isValidTransition('Contacted', 'Resolved'), true);
    assert.equal(isValidTransition('Resolved', 'Archived'), true);
    assert.equal(isValidTransition('Resolved', 'New'), false);
    assert.equal(isValidTransition('Archived', 'Contacted'), false);
  });

  test('duplicate submission detection identifies identical recent inquiries', () => {
    const recentSubmissions = new Map();

    function isDuplicateSubmission(email, courseId, windowMs = 60000) {
      const key = `${email.toLowerCase()}_${courseId}`;
      const lastTime = recentSubmissions.get(key);
      const now = Date.now();
      if (lastTime && now - lastTime < windowMs) {
        return true;
      }
      recentSubmissions.set(key, now);
      return false;
    }

    const email = 'student@example.com';
    const course = 'full-stack-web-development';

    // First attempt is not duplicate
    assert.equal(isDuplicateSubmission(email, course), false);

    // Immediate second attempt with same email and course is detected as duplicate
    assert.equal(isDuplicateSubmission(email, course), true);

    // Attempt for different course is allowed
    assert.equal(isDuplicateSubmission(email, 'cloud-computing-devops'), false);
  });
});
