import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  icon: { type: String, default: 'Award' }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'Please use a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false
  },
  memberSince: {
    type: String,
    default: () => new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  },
  recoveryScore: {
    type: Number,
    default: 80,
    min: 0,
    max: 100
  },
  daysOnJourney: {
    type: Number,
    default: 1
  },
  avatar: {
    type: String,
    default: ''
  },
  emergencyContact: {
    name: { type: String, default: '' },
    phone: { type: String, default: '' }
  },
  preferences: {
    checkInFrequency: { type: String, default: 'Daily' },
    focusAreas: { type: [String], default: ['Tracking recovery', 'Managing stress'] },
    assessmentReminder: { type: Boolean, default: true },
    weeklyReport: { type: Boolean, default: true }
  },
  achievements: {
    type: [achievementSchema],
    default: [
      {
        id: 'ach-welcome',
        title: 'New Beginning',
        description: 'Joined the Refrain recovery & wellness community.',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        icon: 'Award'
      }
    ]
  }
}, {
  timestamps: true
});

userSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret.password;
    delete ret.__v;
  }
});

export const User = mongoose.model('User', userSchema);
