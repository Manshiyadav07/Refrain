import express from 'express';
import { Conversation } from '../models/Conversation.js';
import { protect } from '../middleware/auth.js';
import { generateCompanionReply } from '../services/aiCompanion.js';

const router = express.Router();

router.use(protect);

function buildDefaultConversations(userId, userName = 'friend') {
  const today = new Date().toISOString().split('T')[0];
  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return [
    {
      user: userId,
      contactName: 'Refrain AI Coach',
      contactAvatar: null,
      role: 'AI Care Companion • 24/7',
      isAI: true,
      online: true,
      lastSeen: 'Always available',
      unreadCount: 1,
      messages: [
        {
          id: `m-ai-${Date.now()}`,
          sender: 'contact',
          text: `Welcome to your private Care Coach, ${userName}. Whether you're navigating a sudden craving, unpacking stress, or celebrating a daily win, I'm here 24/7. How are you feeling right now?`,
          time: nowTime,
          date: today,
          isAI: true
        }
      ]
    },
    {
      user: userId,
      contactName: 'Dr. Sarah Johnson',
      contactAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100',
      role: 'Therapist / Counselor',
      isAI: false,
      online: true,
      lastSeen: 'Online',
      unreadCount: 0,
      messages: [
        {
          id: 'm-1',
          sender: 'contact',
          text: `Hi ${userName}, how have you been managing the triggers we discussed recently?`,
          time: '10:15 AM',
          date: today
        },
        {
          id: 'm-2',
          sender: 'contact',
          text: 'Our next check-in is scheduled for Wednesday at 3:00 PM. Feel free to drop notes here anytime.',
          time: '10:36 AM',
          date: today
        }
      ]
    },
    {
      user: userId,
      contactName: 'Mike',
      contactAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
      role: 'Support Sponsor',
      isAI: false,
      online: false,
      lastSeen: 'Active 1h ago',
      unreadCount: 1,
      messages: [
        {
          id: 'm-3',
          sender: 'contact',
          text: `Checking in, ${userName}. You doing good today? Reach out anytime if cravings spike.`,
          time: '9:15 AM',
          date: today
        }
      ]
    },
    {
      user: userId,
      contactName: 'Recovery Group Chat',
      contactAvatar: null,
      role: 'Support Circle',
      isAI: false,
      online: true,
      lastSeen: '4 members active',
      unreadCount: 2,
      messages: [
        {
          id: 'm-4',
          sender: 'Dave',
          text: 'Anyone joining the evening mindfulness & recovery circle tonight?',
          time: 'Yesterday',
          date: today
        },
        {
          id: 'm-5',
          sender: 'Rose',
          text: "Yes! I'll be there at 7:00 PM—glad to have everyone staying accountable.",
          time: 'Yesterday',
          date: today
        }
      ]
    },
    {
      user: userId,
      contactName: 'Emily',
      contactAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
      role: 'Recovery Buddy',
      isAI: false,
      online: true,
      lastSeen: 'Online',
      unreadCount: 0,
      messages: [
        {
          id: 'm-6',
          sender: 'contact',
          text: 'Hey! Loved seeing your progress lately. How are your weekly goals going?',
          time: 'Friday',
          date: today
        }
      ]
    }
  ];
}

// @route   GET /api/messages
// @desc    Get all conversations for authenticated user (auto-seeds Care Circle on first visit)
router.get('/', async (req, res) => {
  try {
    let conversations = await Conversation.find({ user: req.user._id }).sort({ createdAt: 1 });

    if (conversations.length === 0) {
      const defaults = buildDefaultConversations(req.user._id, req.user.name);
      conversations = await Conversation.insertMany(defaults);
    }

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to load conversations' });
  }
});

// @route   POST /api/messages/:id
// @desc    Send a message in a conversation and generate a contextual/AI reply persisted in MongoDB
router.post('/:id', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text cannot be empty' });
    }

    const conversation = await Conversation.findOne({ _id: req.params.id, user: req.user._id });
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const today = new Date().toISOString().split('T')[0];

    const userMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      time: nowTime,
      date: today,
      isAI: false
    };

    const reply = await generateCompanionReply({
      conversation,
      userMessage: text.trim(),
      user: req.user
    });

    const replyMessage = {
      id: `m-reply-${Date.now() + 1}`,
      sender: reply.sender,
      text: reply.text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: today,
      isAI: reply.aiPowered || conversation.isAI
    };

    conversation.messages.push(userMessage, replyMessage);
    conversation.unreadCount = 0;
    await conversation.save();

    res.status(201).json({
      conversation,
      userMessage,
      replyMessage,
      aiPowered: reply.aiPowered
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: error.message || 'Failed to send message' });
  }
});

// @route   POST /api/messages/:id/read
// @desc    Mark all messages in a conversation as read
router.post('/:id/read', async (req, res) => {
  try {
    const conversation = await Conversation.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { unreadCount: 0 } },
      { new: true }
    );

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to mark conversation as read' });
  }
});

export default router;
