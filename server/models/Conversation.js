import mongoose from 'mongoose';

const messageItemSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  },
  sender: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  time: {
    type: String,
    default: () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  },
  date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  isAI: {
    type: Boolean,
    default: false
  }
}, { _id: false });

const conversationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  contactName: {
    type: String,
    required: true
  },
  contactAvatar: {
    type: String,
    default: null
  },
  role: {
    type: String,
    required: true
  },
  isAI: {
    type: Boolean,
    default: false
  },
  online: {
    type: Boolean,
    default: true
  },
  lastSeen: {
    type: String,
    default: 'Online'
  },
  unreadCount: {
    type: Number,
    default: 0
  },
  messages: [messageItemSchema]
}, {
  timestamps: true
});

conversationSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Conversation = mongoose.model('Conversation', conversationSchema);
