import express from 'express';
import { CommunityPost } from '../models/CommunityPost.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/community
// @desc    Get all community posts
router.get('/', async (req, res) => {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch community feed' });
  }
});

// @route   POST /api/community
// @desc    Create a new community post
router.post('/', protect, async (req, res) => {
  try {
    const { content, group } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    const post = await CommunityPost.create({
      user: req.user._id,
      username: req.user.name,
      avatar: req.user.avatar || '',
      time: 'Just now',
      group: group || 'General Support',
      content,
      likes: 0,
      likedBy: [],
      comments: []
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create post' });
  }
});

// @route   POST /api/community/:id/like
// @desc    Toggle like on a community post
router.post('/:id/like', protect, async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userIdStr = req.user._id.toString();
    const alreadyLiked = post.likedBy.some(id => id.toString() === userIdStr);

    if (alreadyLiked) {
      post.likedBy = post.likedBy.filter(id => id.toString() !== userIdStr);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(req.user._id);
      post.likes += 1;
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to update like' });
  }
});

// @route   POST /api/community/:id/comment
// @desc    Add comment to a post
router.post('/:id/comment', protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const post = await CommunityPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const newComment = {
      id: `c-${Date.now()}`,
      username: req.user.name,
      text: text.trim(),
      createdAt: new Date()
    };

    post.comments.push(newComment);
    await post.save();

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to add comment' });
  }
});

export default router;
