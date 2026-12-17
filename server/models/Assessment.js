import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    default: () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  mood: {
    type: String,
    required: true
  },
  cravingLevel: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  stressLevel: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  recoveryScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  sleepQuality: {
    type: Number,
    default: 7,
    min: 0,
    max: 10
  },
  confidence: {
    type: Number,
    default: 7,
    min: 0,
    max: 10
  },
  status: {
    type: String,
    default: 'Completed'
  }
}, {
  timestamps: true
});

assessmentSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Assessment = mongoose.model('Assessment', assessmentSchema);
