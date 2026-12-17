import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Goal } from '../models/Goal.js';
import { protect, getJwtSecret } from '../middleware/auth.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: '30d'
  });
};

// @route   POST /api/auth/signup
// @desc    Register a new user
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'A user with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    const userResponse = await User.findById(user._id).select('-password');
    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: error.message || 'Server error during signup' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);
    const userResponse = await User.findById(user._id).select('-password');

    res.json({
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message || 'Server error during login' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

// @route   PUT /api/auth/profile
// @desc    Update user profile & preferences
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, email, preferences, recoveryScore, avatar, emergencyContact } = req.body;
    const user = req.user;

    if (name) user.name = name;
    if (email && email.toLowerCase() !== user.email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(400).json({ message: 'Email is already in use by another account' });
      }
      user.email = email.toLowerCase();
    }
    if (avatar !== undefined) user.avatar = avatar;
    if (emergencyContact !== undefined) {
      user.emergencyContact = {
        name: emergencyContact.name || '',
        phone: emergencyContact.phone || ''
      };
    }
    if (preferences) user.preferences = { ...user.preferences, ...preferences };
    if (typeof recoveryScore === 'number') user.recoveryScore = recoveryScore;

    await user.save();
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to update profile' });
  }
});

// @route   POST /api/auth/onboarding
// @desc    Save onboarding choices & initial goal
router.post('/onboarding', protect, async (req, res) => {
  try {
    const { focusAreas, checkInFrequency, firstGoal } = req.body;
    const user = req.user;

    user.preferences = {
      ...user.preferences,
      focusAreas: focusAreas || user.preferences.focusAreas,
      checkInFrequency: checkInFrequency || user.preferences.checkInFrequency
    };

    await user.save();

    let createdGoal = null;
    if (firstGoal) {
      createdGoal = await Goal.create({
        user: user._id,
        title: firstGoal,
        description: 'My primary focus set during onboarding.',
        currentProgress: 0,
        targetProgress: 7,
        unit: 'days',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'High',
        status: 'Active'
      });
    }

    res.json({ user, goal: createdGoal });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to save onboarding settings' });
  }
});

export default router;
