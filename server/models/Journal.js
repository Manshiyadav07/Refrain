import mongoose from 'mongoose';

const journalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  title: {
    type: String,
    required: [true, 'Please add an entry title'],
    trim: true
  },
  mood: {
    type: String,
    default: 'Neutral'
  },
  tags: {
    type: [String],
    default: []
  },
  content: {
    type: String,
    required: [true, 'Please write some thoughts in your journal']
  }
}, {
  timestamps: true
});

journalSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Journal = mongoose.model('Journal', journalSchema);
