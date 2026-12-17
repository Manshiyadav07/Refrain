// Refrain Platform Mock Data

export const initialUser = {
  name: "Alex",
  email: "alex.wellness@refrain.com",
  memberSince: "August 1, 2026",
  daysOnJourney: 28,
  recoveryScore: 82,
  preferences: {
    checkInFrequency: "Daily",
    focusAreas: ["Tracking recovery", "Managing stress", "Building healthier habits"],
    assessmentReminder: true,
    weeklyReport: true
  },
  achievements: [
    {
      id: "ach-1",
      title: "First Step",
      description: "Completed your first behavioral assessment.",
      date: "Aug 1, 2026",
      icon: "Award"
    },
    {
      id: "ach-2",
      title: "1 Week Milestone",
      description: "Maintained progress and check-ins for 7 days straight.",
      date: "Aug 8, 2026",
      icon: "Calendar"
    },
    {
      id: "ach-3",
      title: "Mindfulness Practice",
      description: "Logged 10 daily journal reflections.",
      date: "Aug 15, 2026",
      icon: "BookOpen"
    },
    {
      id: "ach-4",
      title: "2 Weeks Milestone",
      description: "Maintained progress and check-ins for 14 days straight.",
      date: "Aug 15, 2026",
      icon: "Milestone"
    }
  ]
};

export const initialGoals = [
  {
    id: "goal-1",
    title: "Attend 3 support meetings",
    description: "Participate in local recovery or support groups to share and learn.",
    currentProgress: 2,
    targetProgress: 3,
    unit: "meetings",
    dueDate: "2026-09-03",
    priority: "High",
    status: "Active"
  },
  {
    id: "goal-2",
    title: "Exercise 4 times a week",
    description: "Daily light physical activities, walks or gym workouts.",
    currentProgress: 3,
    targetProgress: 4,
    unit: "sessions",
    dueDate: "2026-09-02",
    priority: "Medium",
    status: "Active"
  },
  {
    id: "goal-3",
    title: "Daily meditation",
    description: "10 minutes of mindfulness or breathing practice each morning.",
    currentProgress: 10,
    targetProgress: 14,
    unit: "days",
    dueDate: "2026-09-10",
    priority: "Low",
    status: "Active"
  },
  {
    id: "goal-4",
    title: "Log gratitude daily",
    description: "Write at least 3 things I am grateful for in my journal.",
    currentProgress: 7,
    targetProgress: 7,
    unit: "days",
    dueDate: "2026-08-28",
    priority: "Medium",
    status: "Completed"
  },
  {
    id: "goal-5",
    title: "Reach out to support partner",
    description: "Call or text a support buddy when craving levels rise.",
    currentProgress: 1,
    targetProgress: 1,
    unit: "contact",
    dueDate: "2026-08-27",
    priority: "High",
    status: "Completed"
  }
];

export const initialAssessments = [
  {
    id: "as-1",
    date: "Aug 29, 2026",
    mood: "Good",
    cravingLevel: 3,
    stressLevel: 4,
    recoveryScore: 84,
    sleepQuality: 8,
    confidence: 8,
    status: "Completed"
  },
  {
    id: "as-2",
    date: "Aug 27, 2026",
    mood: "Okay",
    cravingLevel: 5,
    stressLevel: 6,
    recoveryScore: 78,
    sleepQuality: 6,
    confidence: 7,
    status: "Completed"
  },
  {
    id: "as-3",
    date: "Aug 25, 2026",
    mood: "Good",
    cravingLevel: 2,
    stressLevel: 5,
    recoveryScore: 83,
    sleepQuality: 7,
    confidence: 9,
    status: "Completed"
  },
  {
    id: "as-4",
    date: "Aug 23, 2026",
    mood: "Bad",
    cravingLevel: 7,
    stressLevel: 8,
    recoveryScore: 68,
    sleepQuality: 5,
    confidence: 5,
    status: "Completed"
  },
  {
    id: "as-5",
    date: "Aug 21, 2026",
    mood: "Great",
    cravingLevel: 1,
    stressLevel: 3,
    recoveryScore: 89,
    sleepQuality: 9,
    confidence: 9,
    status: "Completed"
  },
  {
    id: "as-6",
    date: "Aug 19, 2026",
    mood: "Okay",
    cravingLevel: 4,
    stressLevel: 5,
    recoveryScore: 80,
    sleepQuality: 7,
    confidence: 8,
    status: "Completed"
  },
  {
    id: "as-7",
    date: "Aug 17, 2026",
    mood: "Good",
    cravingLevel: 3,
    stressLevel: 4,
    recoveryScore: 82,
    sleepQuality: 8,
    confidence: 8,
    status: "Completed"
  }
];

export const initialJournalEntries = [
  {
    id: "jr-1",
    date: "2026-08-30",
    title: "A calm Sunday afternoon",
    mood: "Good",
    tags: ["Reflection", "Positive"],
    content: "Today was a peaceful day. I spent the morning reading and went for a light jog in the park. Cravings were mild, mostly triggered when I walked past the usual spot, but taking deep breaths helped. I feel confident about starting the upcoming week strong."
  },
  {
    id: "jr-2",
    date: "2026-08-29",
    title: "Handling minor work stress",
    mood: "Okay",
    tags: ["Reflection"],
    content: "Work was a bit demanding yesterday. I felt a slight build-up of stress around lunch. I practiced the 4-7-8 breathing exercise in my chair and it helped me ground myself. Looking forward to the weekend to unwind."
  },
  {
    id: "jr-3",
    date: "2026-08-27",
    title: "Challenging craving triggers",
    mood: "Challenging",
    tags: ["Challenging"],
    content: "Had a difficult evening today. Ran into an old acquaintance which brought up some strong emotional triggers. My craving level jumped to a 7. Instead of keeping it in, I texted Mike and we talked for 15 minutes. The trigger passed and I'm glad I stayed on track."
  },
  {
    id: "jr-4",
    date: "2026-08-25",
    title: "2-Week Milestone Reflection",
    mood: "Great",
    tags: ["Milestone", "Positive"],
    content: "Two weeks clean and active on Refrain! It is amazing to see my assessment charts moving in a positive direction. My sleep is improving, and writing here every day has given me a safe outlet to process my emotions. Excited for what's next."
  }
];

export const initialCommunityPosts = [
  {
    id: "post-1",
    username: "HopefulPath Finder",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    time: "2 hours ago",
    group: "Daily Motivation",
    content: "Every craving is just a temporary wave. You don't have to fight it; you just have to ride it out. Taking it one minute at a time today. Sending strength to everyone here! 💪🌟",
    likes: 18,
    hasLiked: false,
    comments: [
      { id: "c-1", username: "MindfulDave", text: "So true! Waves always peak and then subside." },
      { id: "c-2", username: "RecoveryRose", text: "Thanks, needed this reminder this morning." }
    ]
  },
  {
    id: "post-2",
    username: "HealthyHabits99",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100",
    time: "5 hours ago",
    group: "Healthy Habits",
    content: "Replacing old routines with dynamic new ones has been a game-changer. Instead of my old evening habits, I've started doing a 15-minute stretching routine followed by chamomile tea. It completely rewires my brain before sleep. What healthy habits are you guys working on?",
    likes: 24,
    hasLiked: true,
    comments: [
      { id: "c-3", username: "SoberScribe", text: "Journaling before bed has been my new anchor." },
      { id: "c-4", username: "FitFocus", text: "Light weightlifting in the afternoon works wonders for my stress levels!" }
    ]
  },
  {
    id: "post-3",
    username: "SoberScribe",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    time: "Yesterday",
    group: "Recovery Support",
    content: "Hit my 30-day milestone today! If you are in your first week and reading this: keep going. The first few days are the foggiest, but the air gets clearer as you climb. Reach out to your support system, use this app, and trust the process.",
    likes: 42,
    hasLiked: false,
    comments: [
      { id: "c-5", username: "Alex", text: "Huge congratulations! Insanely inspiring." },
      { id: "c-6", username: "HopefulPath Finder", text: "Proud of you! Way to lead the way." }
    ]
  },
  {
    id: "post-4",
    username: "SereneMind",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
    time: "2 days ago",
    group: "Mindfulness",
    content: "Sharing a small mindfulness tip: whenever you feel overwhelmed, do the 5-4-3-2-1 grounding exercise. Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. It instantly pulls you out of a panic or craving loop.",
    likes: 31,
    hasLiked: false,
    comments: []
  }
];

export const initialConversations = [
  {
    id: "conv-1",
    contactName: "Dr. Sarah Johnson",
    contactAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100",
    role: "Therapist / Counselor",
    online: true,
    lastSeen: "Online",
    unreadCount: 0,
    messages: [
      { id: "m-1", sender: "contact", text: "Hi Alex, how have you been managing the triggers we discussed last Tuesday?", time: "10:15 AM", date: "2026-08-30" },
      { id: "m-2", sender: "user", text: "Hi Dr. Johnson. They were a bit tough on Thursday, but I followed the breathing techniques and reached out to my support buddy.", time: "10:30 AM", date: "2026-08-30" },
      { id: "m-3", sender: "contact", text: "That is excellent progress. Acknowledging the trigger and acting intentionally is a huge victory. Keep journaling those moments.", time: "10:35 AM", date: "2026-08-30" },
      { id: "m-4", sender: "contact", text: "Our next check-in is scheduled for Wednesday at 3:00 PM. Let me know if you need to adjust.", time: "10:36 AM", date: "2026-08-30" }
    ]
  },
  {
    id: "conv-2",
    contactName: "Mike",
    contactAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
    role: "Support Sponsor",
    online: false,
    lastSeen: "Active 1h ago",
    unreadCount: 1,
    messages: [
      { id: "m-5", sender: "user", text: "Hey Mike, had a strong trigger tonight. Just wanted to talk it out.", time: "8:10 PM", date: "2026-08-27" },
      { id: "m-6", sender: "contact", text: "Hey! I'm here. Give me a call, or let's text. What's triggering it?", time: "8:12 PM", date: "2026-08-27" },
      { id: "m-7", sender: "user", text: "Ran into an old group. Made me feel quite anxious.", time: "8:15 PM", date: "2026-08-27" },
      { id: "m-8", sender: "contact", text: "Got it. Remember why you started, Alex. You're in control. Take 5 deep breaths and focus on where you are right now. Proud of you for texting me.", time: "8:20 PM", date: "2026-08-27" },
      { id: "m-9", sender: "contact", text: "Checking in. You doing good today, buddy?", time: "9:15 PM", date: "2026-08-30" }
    ]
  },
  {
    id: "conv-3",
    contactName: "Recovery Group Chat",
    contactAvatar: null, // represents a group icon
    role: "Support Circle",
    online: true,
    lastSeen: "4 members active",
    unreadCount: 3,
    messages: [
      { id: "m-10", sender: "Dave", text: "Anyone going to the evening support meeting in downtown?", time: "Yesterday", date: "2026-08-29" },
      { id: "m-11", sender: "Rose", text: "Yes, I will be there! I can drive if anyone needs a ride.", time: "Yesterday", date: "2026-08-29" },
      { id: "m-12", sender: "Dave", text: "That would be awesome, Rose. Can you pick me up at 6:30?", time: "Yesterday", date: "2026-08-29" },
      { id: "m-13", sender: "Rose", text: "Perfect. See you then.", time: "Yesterday", date: "2026-08-29" },
      { id: "m-14", sender: "Emily", text: "I might join as well, depending on how traffic is.", time: "4:30 PM", date: "2026-08-30" }
    ]
  },
  {
    id: "conv-4",
    contactName: "Emily",
    contactAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
    role: "Recovery Buddy",
    online: true,
    lastSeen: "Online",
    unreadCount: 0,
    messages: [
      { id: "m-15", sender: "contact", text: "Hey! Loved your post in the Healthy Habits group. Chamomile tea is a lifesaver.", time: "Friday", date: "2026-08-28" },
      { id: "m-16", sender: "user", text: "Thanks Emily! It really helps with sleep. How are your goals going?", time: "Friday", date: "2026-08-28" },
      { id: "m-17", sender: "contact", text: "Completed 3 goals already this week! Feeling really positive.", time: "Friday", date: "2026-08-28" }
    ]
  }
];

export const initialResources = [
  {
    id: "res-1",
    title: "Understanding Triggers & Cravings",
    description: "Learn what triggers are, how to identify your personal environmental triggers, and clinical techniques to manage strong cravings in the moment.",
    category: "Articles",
    duration: "6 min read",
    content: `### What are Triggers?
A trigger is any stimulus—an event, place, person, or emotion—that sparks a sudden urge or craving. In the recovery journey, identifying your personal triggers is crucial for long-term wellness.

### Visualizing Triggers
Triggers are generally categorized into two main groups:
1. **External Triggers**: People, places, things, or times of day associated with old habits.
2. **Internal Triggers**: Emotional states such as stress, anger, loneliness, exhaustion, or even excitement.

### The Urge Surfing Technique
Craving triggers can feel like huge ocean waves. They build in intensity, reach a peak, and eventually break. The goal of "Urge Surfing" is not to fight the wave, but to ride it:
- **Acknowledge**: Accept that you are feeling a craving. Do not judge it.
- **Breathe**: Focus on deep, slow breaths. Ground yourself in your body.
- **Observe**: Notice where the physical sensation of the craving resides (e.g., tight chest, dry throat). Watch it shift and decrease over 10-15 minutes.
- **Redirect**: Pivot to a safe activity once the peak passes.`,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "res-2",
    title: "10-Minute Mindfulness Meditation",
    description: "A guided audio meditation focusing on breathing patterns, centering thoughts, and releasing muscle tension to reduce stress levels.",
    category: "Audio",
    duration: "10 min audio",
    content: `### Guided Breath Session
This 10-minute audio mindfulness meditation helps calm the nervous system and anchor your awareness in the present moment.

### How to Practice:
1. **Find a Quiet Space**: Sit comfortably with your spine tall and shoulders relaxed.
2. **Close Your Eyes**: Let your eyelids drop gently to block visual distractions.
3. **Follow the Breath**:
   - Inhale deeply through your nose for a count of 4.
   - Hold the breath gently for a count of 4.
   - Exhale slowly through your mouth for a count of 6.
4. **Return on Wandering**: When your mind inevitably wanders, simply note it without judgment and return your attention to the rhythm of your breathing.`,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "res-3",
    title: "Building Healthy Habits That Last",
    description: "How to replace old behaviors with positive, health-focused habits using habit-loop psychology (cue, routine, reward).",
    category: "Guides",
    duration: "8 min read",
    content: `### The Power of Habit Loops
According to behavioral psychology, every habit is driven by a simple three-step loop:
1. **The Cue**: A trigger that tells your brain to go into automatic mode.
2. **The Routine**: The physical, mental, or emotional behavior that follows.
3. **The Reward**: The positive feedback that helps your brain remember this loop for the future.

### Rewiring the Routine
To break a negative habit, you shouldn't try to extinguish the cue. Instead, keep the same cue and the same reward, but **insert a new routine**:
- **Old Loop**: Stress (Cue) -> Old Unhealthy Habit (Routine) -> Relaxation (Reward).
- **New Loop**: Stress (Cue) -> 15-Minute Jog or Chamomile Tea (Routine) -> Relaxation (Reward).

### Golden Rules of Habit Building:
- **Start Ridiculously Small**: Focus on consistency first, intensity second. Do 1 minute of stretching instead of committing to an hour-long gym workout.
- **Habit Stacking**: Attach your new habit to an existing one. For example: "After I brew my morning tea (existing), I will write down three items of gratitude (new)."`,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "res-4",
    title: "Relapse Prevention Strategies",
    description: "An educational video outlining the stages of relapse (emotional, mental, physical) and how to deploy early intervention protocols.",
    category: "Videos",
    duration: "15 min video",
    content: `### The Stages of Relapse
Relapse is not an isolated event; it is a process that develops in three distinct phases:

#### 1. Emotional Relapse
You are not thinking about using, but your emotions and behaviors are setting you up.
*   **Signs**: Isolating, skipping support meetings, poor sleep/eating habits, bottle-necking feelings.
*   **Intervention**: Self-care focus, sharing emotions, establishing sleep routines.

#### 2. Mental Relapse
A battle is raging in your mind. Part of you wants to stay clean, part of you wants to escape.
*   **Signs**: Glamorizing past usage, lying, thinking about trigger spots, planning escape routes.
*   **Intervention**: Play the tape through (visualize the negative consequences), reach out to Mike or Dr. Johnson immediately, wait 30 minutes.

#### 3. Physical Relapse
The transition from thinking to action.
*   **Intervention**: Immediate removal from the environment, active calling of emergency support network.`,
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=300"
  }
];

export const initialNotifications = [
  {
    id: "notif-1",
    text: "Your daily behavioral assessment is due. Keep your streak active!",
    time: "30 min ago",
    read: false,
    type: "assessment"
  },
  {
    id: "notif-2",
    text: "Congratulations! You completed your 2-Week Milestone achievement.",
    time: "2 hours ago",
    read: false,
    type: "milestone"
  },
  {
    id: "notif-3",
    text: "Dr. Sarah Johnson sent you a message: 'That is excellent progress...'",
    time: "4 hours ago",
    read: true,
    type: "message"
  },
  {
    id: "notif-4",
    text: "You successfully completed 3 personal goals this week. Nice work!",
    time: "1 day ago",
    read: true,
    type: "goal"
  }
];
