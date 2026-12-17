import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from './models/User.js';
import { Goal } from './models/Goal.js';
import { Assessment } from './models/Assessment.js';
import { Journal } from './models/Journal.js';
import { CommunityPost } from './models/CommunityPost.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });
if (!process.env.MONGO_URI) {
  dotenv.config(); // fallback to cwd .env
}

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB Atlas for seeding...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected! Starting data seeding...');

    // 1. Check or Create Demo User
    let demoUser = await User.findOne({ email: 'alex.wellness@refrain.com' });
    if (!demoUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);

      demoUser = await User.create({
        name: 'Alex',
        email: 'alex.wellness@refrain.com',
        password: hashedPassword,
        memberSince: 'August 1, 2026',
        daysOnJourney: 28,
        recoveryScore: 82,
        preferences: {
          checkInFrequency: 'Daily',
          focusAreas: ['Tracking recovery', 'Managing stress', 'Building healthier habits'],
          assessmentReminder: true,
          weeklyReport: true
        },
        achievements: [
          {
            id: 'ach-1',
            title: 'First Step',
            description: 'Completed your first behavioral assessment.',
            date: 'Aug 1, 2026',
            icon: 'Award'
          },
          {
            id: 'ach-2',
            title: '1 Week Milestone',
            description: 'Maintained progress and check-ins for 7 days straight.',
            date: 'Aug 8, 2026',
            icon: 'Calendar'
          },
          {
            id: 'ach-3',
            title: 'Mindfulness Practice',
            description: 'Logged 10 daily journal reflections.',
            date: 'Aug 15, 2026',
            icon: 'BookOpen'
          }
        ]
      });
      console.log('✅ Demo user seeded: alex.wellness@refrain.com (Password: password123)');
    } else {
      console.log('ℹ️ Demo user already exists.');
    }

    // 2. Check or Create Goals
    const existingGoals = await Goal.countDocuments({ user: demoUser._id });
    if (existingGoals === 0) {
      await Goal.insertMany([
        {
          user: demoUser._id,
          title: 'Attend 3 support meetings',
          description: 'Participate in local recovery or support groups to share and learn.',
          currentProgress: 2,
          targetProgress: 3,
          unit: 'meetings',
          dueDate: '2026-09-12',
          priority: 'High',
          status: 'Active'
        },
        {
          user: demoUser._id,
          title: 'Exercise 4 times a week',
          description: 'Daily light physical activities, walks or gym workouts.',
          currentProgress: 3,
          targetProgress: 4,
          unit: 'sessions',
          dueDate: '2026-09-10',
          priority: 'Medium',
          status: 'Active'
        },
        {
          user: demoUser._id,
          title: 'Daily meditation',
          description: '10 minutes of mindfulness or breathing practice each morning.',
          currentProgress: 10,
          targetProgress: 14,
          unit: 'days',
          dueDate: '2026-09-18',
          priority: 'Low',
          status: 'Active'
        },
        {
          user: demoUser._id,
          title: 'Log gratitude daily',
          description: 'Write at least 3 things I am grateful for in my journal.',
          currentProgress: 7,
          targetProgress: 7,
          unit: 'days',
          dueDate: '2026-08-28',
          priority: 'Medium',
          status: 'Completed'
        }
      ]);
      console.log('✅ Sample recovery goals seeded.');
    }

    // 3. Check or Create Assessments
    const existingAssessments = await Assessment.countDocuments({ user: demoUser._id });
    if (existingAssessments === 0) {
      await Assessment.insertMany([
        {
          user: demoUser._id,
          date: 'Sep 6, 2026',
          mood: 'Good',
          cravingLevel: 2,
          stressLevel: 3,
          recoveryScore: 84,
          sleepQuality: 8,
          confidence: 8,
          status: 'Completed'
        },
        {
          user: demoUser._id,
          date: 'Sep 4, 2026',
          mood: 'Okay',
          cravingLevel: 4,
          stressLevel: 4,
          recoveryScore: 78,
          sleepQuality: 7,
          confidence: 7,
          status: 'Completed'
        },
        {
          user: demoUser._id,
          date: 'Sep 2, 2026',
          mood: 'Good',
          cravingLevel: 2,
          stressLevel: 3,
          recoveryScore: 86,
          sleepQuality: 9,
          confidence: 8,
          status: 'Completed'
        }
      ]);
      console.log('✅ Sample assessments seeded.');
    }

    // 4. Check or Create Journal Entries
    const existingJournals = await Journal.countDocuments({ user: demoUser._id });
    if (existingJournals === 0) {
      await Journal.insertMany([
        {
          user: demoUser._id,
          date: '2026-09-06',
          title: 'Four weeks clean and feeling clarity',
          mood: 'Grateful',
          tags: ['Milestone', 'Reflection', 'Clarity'],
          content: 'Hitting 28 days today. My thoughts are much clearer and I woke up feeling rested for the first time in months. Remembering why I started this journey.'
        },
        {
          user: demoUser._id,
          date: '2026-09-03',
          title: 'Handling a stressful afternoon',
          mood: 'Calm',
          tags: ['Stress', 'Coping'],
          content: 'Work was intense today. The old urge to escape crept up, but I took a 15-minute walk outside and did box breathing. The urge passed.'
        }
      ]);
      console.log('✅ Sample journal entries seeded.');
    }

    // 5. Check or Create Community Posts
    const existingPosts = await CommunityPost.countDocuments();
    if (existingPosts === 0) {
      await CommunityPost.insertMany([
        {
          username: 'Sarah M.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
          time: '2 hours ago',
          group: 'Milestones & Wins',
          content: 'Today marks 90 days sober! If you are on day 1 or day 5, please keep going. The mental fog really does lift and you start noticing the beauty in normal mornings.',
          likes: 24,
          likedBy: [],
          comments: [
            { id: 'c-1', username: 'Alex', text: 'Huge congratulations Sarah! So inspiring.' }
          ]
        },
        {
          username: 'Marcus K.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
          time: '5 hours ago',
          group: 'Coping Strategies',
          content: 'Whenever cravings peak in the evening, I found that making chamomile tea and turning on lo-fi audio gives my brain the pause it needs. What physical habits work for you all?',
          likes: 18,
          likedBy: [],
          comments: [
            { id: 'c-2', username: 'Elena R.', text: 'Cold showers and journaling have been my anchor.' }
          ]
        }
      ]);
      console.log('✅ Community feed seeded.');
    }

    console.log('🎉 Seeding complete successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
