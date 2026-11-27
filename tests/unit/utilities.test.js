import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('Utility Functions (Module 2)', () => {
  // Slug generator utility
  function generateSlug(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/&/g, '-and-')
      .replace(/[\s\W-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  // Reference / Receipt code generator utility
  function generateReference(prefix = 'ACT') {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }

  // Date formatter utility
  function formatDate(isoString) {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  test('slug generator transforms title into clean URL slug', () => {
    assert.equal(generateSlug('Full-Stack Web Development'), 'full-stack-web-development');
    assert.equal(generateSlug('Data Science & AI! (2026 Batch)'), 'data-science-and-ai-2026-batch');
    assert.equal(generateSlug('   Cloud Computing -- DevOps   '), 'cloud-computing-devops');
  });

  test('reference generator produces unique, formatted reference IDs', () => {
    const ref1 = generateReference('ENQ');
    const ref2 = generateReference('ENQ');
    
    assert.ok(ref1.startsWith('ENQ-'));
    assert.ok(ref2.startsWith('ENQ-'));
    assert.notEqual(ref1, ref2, 'Consecutive references must be unique');
  });

  test('date formatter renders localized standard date string', () => {
    const formatted = formatDate('2026-11-09T18:00:00Z');
    assert.ok(formatted.includes('2026'));
    assert.ok(formatted.includes('Nov'));
    
    assert.equal(formatDate('invalid-date-string'), 'Invalid Date');
  });
});
