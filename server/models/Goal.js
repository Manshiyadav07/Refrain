import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a goal title'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  currentProgress: {
    type: Number,
    default: 0
  },
  targetProgress: {
    type: Number,
    required: true,
    default: 1
  },
  unit: {
    type: String,
    default: 'days'
  },
  dueDate: {
    type: String,
    default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Active', 'Completed'],
    default: 'Active'
  }
}, {
  timestamps: true
});

// Transform _id to id for seamless frontend compatibility
goalSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Goal = mongoose.model('Goal', goalSchema);
