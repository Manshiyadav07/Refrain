import express from 'express';
import { Assessment } from '../models/Assessment.js';
import { User } from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// @route   GET /api/assessments
// @desc    Get all assessments for current user
router.get('/', async (req, res) => {
  try {
    const assessments = await Assessment.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch assessments' });
  }
});

// @route   POST /api/assessments
// @desc    Submit a new behavioral assessment
router.post('/', async (req, res) => {
  try {
    const { mood, cravingLevel, stressLevel, sleepQuality, confidence } = req.body;

    const moodValues = { "Very Bad": 20, "Bad": 40, "Okay": 60, "Good": 80, "Great": 100 };
    const moodScore = moodValues[mood] || 60;
    const cravingScore = (10 - (Number(cravingLevel) || 5)) * 10;
    const stressScore = (10 - (Number(stressLevel) || 5)) * 10;
    const sleepScore = (Number(sleepQuality) || 7) * 10;
    const confidenceScore = (Number(confidence) || 7) * 10;

    const recoveryScore = Math.round(
      (moodScore * 0.25) +
      (cravingScore * 0.25) +
      (stressScore * 0.20) +
      (sleepScore * 0.15) +
      (confidenceScore * 0.15)
    );

    const assessment = await Assessment.create({
      user: req.user._id,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      mood: mood || 'Okay',
      cravingLevel: Number(cravingLevel) || 0,
      stressLevel: Number(stressLevel) || 0,
      recoveryScore,
      sleepQuality: Number(sleepQuality) || 7,
      confidence: Number(confidence) || 7,
      status: 'Completed'
    });

    // Update user's recovery score in database
    await User.findByIdAndUpdate(req.user._id, { recoveryScore });

    res.status(201).json(assessment);
  } catch (error) {
    console.error('Assessment creation error:', error);
    res.status(500).json({ message: error.message || 'Failed to record assessment' });
  }
});

export default router;
