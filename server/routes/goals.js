import express from 'express';
import { Goal } from '../models/Goal.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply auth protection to all goal routes
router.use(protect);

// @route   GET /api/goals
// @desc    Get all goals for current user
router.get('/', async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch goals' });
  }
});

// @route   POST /api/goals
// @desc    Create a new goal
router.post('/', async (req, res) => {
  try {
    const { title, description, targetProgress, unit, dueDate, priority } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Goal title is required' });
    }

    const goal = await Goal.create({
      user: req.user._id,
      title,
      description: description || '',
      currentProgress: 0,
      targetProgress: Number(targetProgress) || 1,
      unit: unit || 'days',
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: priority || 'Medium',
      status: 'Active'
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create goal' });
  }
});

// @route   PUT /api/goals/:id
// @desc    Update a goal's progress or fields
router.patch('/:id', async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    const allowedUpdates = ['title', 'description', 'currentProgress', 'targetProgress', 'unit', 'dueDate', 'priority', 'status'];
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        goal[field] = req.body[field];
      }
    });

    // Auto-mark completed if progress meets target
    if (goal.currentProgress >= goal.targetProgress) {
      goal.status = 'Completed';
    }

    await goal.save();
    res.json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to update goal' });
  }
});

// Also support PUT
router.put('/:id', async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    const allowedUpdates = ['title', 'description', 'currentProgress', 'targetProgress', 'unit', 'dueDate', 'priority', 'status'];
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        goal[field] = req.body[field];
      }
    });

    if (goal.currentProgress >= goal.targetProgress) {
      goal.status = 'Completed';
    }

    await goal.save();
    res.json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to update goal' });
  }
});

// @route   DELETE /api/goals/:id
// @desc    Delete a goal
router.delete('/:id', async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }
    res.json({ message: 'Goal removed successfully', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to delete goal' });
  }
});

export default router;
