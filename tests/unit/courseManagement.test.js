import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('Course Management & Publishing Eligibility (Module 2)', () => {
  const VALID_STATUSES = ['Upcoming', 'Open for Enquiries', 'Currently Running', 'Closed'];
  const VALID_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
  const VALID_FORMATS = ['Online', 'Offline', 'Hybrid'];

  function checkPublishingEligibility(course) {
    const issues = [];
    if (!course.title || course.title.trim().length < 3) issues.push('Title must be at least 3 chars');
    if (!course.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.slug)) issues.push('Invalid slug format');
    if (!VALID_STATUSES.includes(course.status)) issues.push('Invalid course status');
    if (!VALID_LEVELS.includes(course.level)) issues.push('Invalid level');
    if (!VALID_FORMATS.includes(course.format)) issues.push('Invalid format');
    if (typeof course.fees !== 'number' || course.fees < 0) issues.push('Fees must be a non-negative number');
    if (!course.duration || course.duration.trim().length === 0) issues.push('Duration is required');
    if (!Array.isArray(course.modules) || course.modules.length === 0) issues.push('At least one syllabus module is required to publish');

    return {
      canPublish: issues.length === 0,
      issues
    };
  }

  test('approves course with complete data for publishing', () => {
    const validCourse = {
      title: 'Full-Stack Web Development',
      slug: 'full-stack-web-development',
      status: 'Open for Enquiries',
      level: 'Intermediate',
      format: 'Hybrid',
      fees: 45000,
      duration: '16 Weeks',
      modules: [{ title: 'Module 1: React Fundamentals' }]
    };

    const result = checkPublishingEligibility(validCourse);
    assert.equal(result.canPublish, true);
    assert.equal(result.issues.length, 0);
  });

  test('blocks publishing if syllabus modules are missing', () => {
    const incompleteCourse = {
      title: 'Data Science & AI',
      slug: 'data-science-ai',
      status: 'Open for Enquiries',
      level: 'Intermediate',
      format: 'Online',
      fees: 55000,
      duration: '18 Weeks',
      modules: [] // empty modules
    };

    const result = checkPublishingEligibility(incompleteCourse);
    assert.equal(result.canPublish, false);
    assert.ok(result.issues.includes('At least one syllabus module is required to publish'));
  });

  test('blocks publishing if fees are negative', () => {
    const invalidFeeCourse = {
      title: 'Cybersecurity',
      slug: 'cybersecurity',
      status: 'Open for Enquiries',
      level: 'Advanced',
      format: 'Offline',
      fees: -500,
      duration: '12 Weeks',
      modules: [{ title: 'Module 1' }]
    };

    const result = checkPublishingEligibility(invalidFeeCourse);
    assert.equal(result.canPublish, false);
    assert.ok(result.issues.includes('Fees must be a non-negative number'));
  });

  test('verifies course capacity and enrolment limit availability', () => {
    function checkSeatAvailability(capacity, currentEnrolments) {
      if (currentEnrolments >= capacity) {
        return { isAvailable: false, seatsLeft: 0, status: 'Batch Full' };
      }
      return {
        isAvailable: true,
        seatsLeft: capacity - currentEnrolments,
        status: 'Seats Available'
      };
    }

    assert.deepEqual(checkSeatAvailability(30, 25), {
      isAvailable: true,
      seatsLeft: 5,
      status: 'Seats Available'
    });

    assert.deepEqual(checkSeatAvailability(30, 30), {
      isAvailable: false,
      seatsLeft: 0,
      status: 'Batch Full'
    });

    assert.deepEqual(checkSeatAvailability(30, 31), {
      isAvailable: false,
      seatsLeft: 0,
      status: 'Batch Full'
    });
  });
});
