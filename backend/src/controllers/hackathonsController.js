import { query } from '../config/db.js';
import {
  sendEmail,
  generateHackathonConfirmationEmail,
  generateHackathonAdminAlertEmail
} from '../services/emailService.js';

export const HACKATHON_INFO = {
  id: 'actinura-national-hackathon-2026',
  title: 'ACTINURA National Hackathon 2026',
  tagline: 'Code. Innovate. Deploy. Build Next-Generation AI & Enterprise Systems.',
  mode: 'Hybrid (Online Preliminary + Grand Finale at Actinura Campus)',
  date: 'March 20 – 22, 2026',
  duration: '48 Hours Hackathon',
  prize_pool: '₹5,00,000 Cash Prizes + Direct Job/Internship Offers',
  registration_deadline: 'March 15, 2026',
  entry_fee: 'Free (0 INR)',
  tracks: [
    {
      id: 'gen-ai',
      name: 'Generative AI & Autonomous Agents',
      description: 'Build production-ready LLM agents, RAG architectures, and multimodal intelligence systems.'
    },
    {
      id: 'fullstack-cloud',
      name: 'Full-Stack Web & Cloud Infrastructure',
      description: 'Architect scalable distributed SaaS applications, microservices, and automated DevOps workflows.'
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity & Zero-Trust Defense',
      description: 'Develop automated threat detection, penetration testing tools, and secure authentication models.'
    },
    {
      id: 'iot-smart',
      name: 'Smart Systems & Edge Computing',
      description: 'Next-generation connected hardware, real-time telemetry, and smart city automation solutions.'
    }
  ],
  perks: [
    '₹5,00,000 in Cash Prizes across Track Winners & Runners Up',
    'Direct Tech Interview & Internship Opportunities with top engineering firms',
    'Official Certificate of Participation & Excellence from Actinura Tech Academy',
    'Mentorship sessions with Silicon Valley & Bangalore industry tech leaders',
    'Free AWS/Cloud Credits & Developer Tooling API Access'
  ],
  schedule: [
    { phase: 'Registrations Open', date: 'Open Now until March 15, 2026' },
    { phase: 'Problem Statements Released', date: 'March 18, 2026' },
    { phase: 'Opening Ceremony & 48-Hour Hackathon Begins', date: 'March 20, 2026 - 10:00 AM IST' },
    { phase: 'Mid-Point Mentor Evaluation', date: 'March 21, 2026 - 4:00 PM IST' },
    { phase: 'Code Freeze & Final Demo Submission', date: 'March 22, 2026 - 10:00 AM IST' },
    { phase: 'Jury Evaluation & Grand Awards Ceremony', date: 'March 22, 2026 - 4:00 PM IST' }
  ]
};

// GET /api/hackathons/details
export const getHackathonDetails = (req, res) => {
  res.json(HACKATHON_INFO);
};

// POST /api/hackathons/register
export const registerForHackathon = async (req, res, next) => {
  try {
    const {
      full_name,
      email,
      phone,
      reg_no,
      college_name,
      degree_branch,
      year_of_study,
      participation_type = 'Individual',
      team_name,
      team_size = 1,
      team_members,
      hackathon_track,
      project_title_idea,
      github_profile
    } = req.body;

    // Strict Validation
    if (!full_name || full_name.trim().length < 2) {
      return res.status(400).json({ error: { message: 'Please provide your full name.' } });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim()) || email.includes('..')) {
      return res.status(400).json({ error: { message: 'Please enter a valid email address.' } });
    }

    if (!phone || phone.trim().length < 7) {
      return res.status(400).json({ error: { message: 'Please provide a valid phone number.' } });
    }

    if (!reg_no || reg_no.trim().length < 2) {
      return res.status(400).json({ error: { message: 'Please enter your College Registration / Roll Number.' } });
    }

    if (!college_name || college_name.trim().length < 2) {
      return res.status(400).json({ error: { message: 'Please provide your College or Institution name.' } });
    }

    if (!hackathon_track) {
      return res.status(400).json({ error: { message: 'Please select a Hackathon Track / Domain.' } });
    }

    if (participation_type === 'Team' && (!team_name || team_name.trim().length < 2)) {
      return res.status(400).json({ error: { message: 'Team Name is required for team participation.' } });
    }

    // Generate Unique Registration ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const regId = `ACT-HACK-${new Date().getFullYear()}-${randomSuffix}`;

    const insertSql = `
      INSERT INTO hackathon_registrations (
        registration_id, full_name, email, phone, reg_no, college_name,
        degree_branch, year_of_study, participation_type, team_name,
        team_size, team_members, hackathon_track, project_title_idea,
        github_profile
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *;
    `;

    const params = [
      regId,
      full_name.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      reg_no.trim(),
      college_name.trim(),
      degree_branch ? degree_branch.trim() : null,
      year_of_study ? year_of_study.trim() : null,
      participation_type,
      team_name ? team_name.trim() : null,
      parseInt(team_size, 10) || 1,
      team_members ? team_members.trim() : null,
      hackathon_track.trim(),
      project_title_idea ? project_title_idea.trim() : null,
      github_profile ? github_profile.trim() : null
    ];

    let savedRecord = null;
    try {
      const dbRes = await query(insertSql, params);
      savedRecord = dbRes.rows[0];
    } catch (dbErr) {
      console.error('[Hackathon Registration DB Error]:', dbErr.message);
      // Fallback object if offline store
      savedRecord = {
        registration_id: regId,
        full_name: full_name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        reg_no: reg_no.trim(),
        college_name: college_name.trim(),
        degree_branch,
        year_of_study,
        participation_type,
        team_name,
        team_size,
        team_members,
        hackathon_track,
        project_title_idea,
        github_profile,
        status: 'Registered',
        created_at: new Date().toISOString()
      };
    }

    // 1. Dispatch confirmation email to participant
    try {
      const participantMail = generateHackathonConfirmationEmail(savedRecord);
      await sendEmail(participantMail);
    } catch (mailErr) {
      console.warn('[Email Warning] Failed to dispatch participant confirmation:', mailErr.message);
    }

    // 2. Dispatch internal company alert email to contact@actinura.com
    try {
      const companyMail = generateHackathonAdminAlertEmail(savedRecord);
      await sendEmail(companyMail);
    } catch (mailErr) {
      console.warn('[Email Warning] Failed to dispatch company alert:', mailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful! Confirmation has been sent to your email and the Actinura organizing committee.',
      registration: savedRecord
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/hackathons/registrations (Admin inspection)
export const getHackathonRegistrations = async (req, res, next) => {
  try {
    const result = await query(
      'SELECT * FROM hackathon_registrations ORDER BY created_at DESC;'
    );
    res.json(result.rows || []);
  } catch (err) {
    next(err);
  }
};
