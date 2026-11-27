import express from 'express';
import {
  getHackathonDetails,
  registerForHackathon,
  getHackathonRegistrations
} from '../controllers/hackathonsController.js';
import { enquiryLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

// Public: Hackathon Overview & Tracks
router.get('/details', getHackathonDetails);

// Public: Submit Registration Form (Rate limited against spam)
router.post('/register', enquiryLimiter, registerForHackathon);

// Public / Admin: View Registrations
router.get('/registrations', getHackathonRegistrations);

export default router;
