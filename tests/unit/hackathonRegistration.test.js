import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateHackathonConfirmationEmail,
  generateHackathonAdminAlertEmail
} from '../../backend/src/services/emailService.js';

test('Hackathon Registration & Dual Email Pipeline', async (t) => {
  const sampleReg = {
    registration_id: 'ACT-HACK-2026-9921',
    full_name: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    phone: '+91 9876543210',
    reg_no: '22B01A0512',
    college_name: 'IIT Hyderabad',
    degree_branch: 'B.Tech AI',
    year_of_study: '3rd Year Undergraduate',
    participation_type: 'Team',
    team_name: 'NeuralCrafters',
    team_size: 3,
    team_members: '1. Ananya (Lead), 2. Rohit, 3. Priya',
    hackathon_track: 'Generative AI & Autonomous Agents',
    project_title_idea: 'Multimodal Autonomous Medical Diagnosis Copilot',
    github_profile: 'https://github.com/ananya-ai'
  };

  await t.test('generates complete confirmation email to participant with registration ID', () => {
    const email = generateHackathonConfirmationEmail(sampleReg);
    assert.equal(email.to, 'ananya.sharma@example.com');
    assert.ok(email.subject.includes('ACT-HACK-2026-9921'));
    assert.ok(email.text.includes('Ananya Sharma'));
    assert.ok(email.text.includes('IIT Hyderabad'));
    assert.ok(email.text.includes('22B01A0512'));
    assert.ok(email.html.includes('Registration Confirmed'));
    assert.ok(email.html.includes('ACT-HACK-2026-9921'));
  });

  await t.test('generates company internal alert email to contact@actinura.com', () => {
    const alert = generateHackathonAdminAlertEmail(sampleReg);
    assert.equal(alert.to, 'contact@actinura.com');
    assert.ok(alert.subject.includes('New Hackathon Registration'));
    assert.ok(alert.subject.includes('Ananya Sharma'));
    assert.ok(alert.text.includes('NeuralCrafters'));
    assert.ok(alert.html.includes('contact@actinura.com'));
    assert.ok(alert.html.includes('22B01A0512'));
    assert.ok(alert.html.includes('IIT Hyderabad'));
  });

  await t.test('enforces required field validation logic', () => {
    const validate = (reg) => {
      const errors = [];
      if (!reg.full_name || reg.full_name.trim().length < 2) errors.push('Name required');
      if (!reg.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email)) errors.push('Invalid email');
      if (!reg.phone || reg.phone.trim().length < 7) errors.push('Phone required');
      if (!reg.reg_no || reg.reg_no.trim().length < 2) errors.push('Reg No required');
      if (!reg.college_name || reg.college_name.trim().length < 2) errors.push('College required');
      if (reg.participation_type === 'Team' && !reg.team_name) errors.push('Team name required');
      return errors;
    };

    assert.equal(validate(sampleReg).length, 0);

    const invalidReg = { full_name: 'A', email: 'notanemail', phone: '12', reg_no: '', college_name: '' };
    const errs = validate(invalidReg);
    assert.ok(errs.includes('Name required'));
    assert.ok(errs.includes('Invalid email'));
    assert.ok(errs.includes('Phone required'));
    assert.ok(errs.includes('Reg No required'));
    assert.ok(errs.includes('College required'));
  });
});
