import express from 'express';
import { Journal } from '../models/Journal.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// @route   GET /api/journal
// @desc    Get all journal entries for current user
router.get('/', async (req, res) => {
  try {
    const entries = await Journal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch journal entries' });
  }
});

// @route   POST /api/journal
// @desc    Create a new journal entry
router.post('/', async (req, res) => {
  try {
    const { title, mood, tags, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const entry = await Journal.create({
      user: req.user._id,
      date: new Date().toISOString().split('T')[0],
      title,
      mood: mood || 'Neutral',
      tags: Array.isArray(tags) ? tags : [],
      content
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create journal entry' });
  }
});

// @route   DELETE /api/journal/:id
// @desc    Delete a journal entry
router.delete('/:id', async (req, res) => {
  try {
    const entry = await Journal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found' });
    }
    res.json({ message: 'Entry removed successfully', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to delete journal entry' });
  }
});

export default router;
