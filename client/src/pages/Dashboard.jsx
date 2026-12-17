import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { Button } from '../components/Button';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Smile, Award, ArrowRight, CheckCircle2, ChevronRight, Activity, Calendar, ClipboardCheck, Wind } from 'lucide-react';
import { BreathingModal } from '../components/BreathingModal';

export default function Dashboard() {
  const {
    user,
    goals,
    assessments,
    showToast
  } = useApp();

  const navigate = useNavigate();

  const [selectedMood, setSelectedMood] = useState(null);
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);

  // Determine greeting based on local time
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const activeGoals = goals.filter(g => g.status === 'Active');
  const completedGoalsThisMonth = goals.filter(g => g.status === 'Completed').length;
  // First upcoming/active goal
  const upcomingGoal = activeGoals[0] || null;

  // Assessments count
  const assessmentsCount = assessments.length;

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    showToast(`Logged mood: "${mood}". Keep up the mindfulness!`, 'success');
  };

  // Recharts Chart Data (Latest 7 assessments for recovery trend)
  const chartData = [...assessments]
    .reverse()
    .map((as) => ({
      name: as.date.split(',')[0], // just Month Day
      Score: as.recoveryScore
    }));

  const moodOptions = [
    { label: 'Very Bad', emoji: '😢', color: 'hover:bg-red-50 hover:text-red-700 hover:border-red-200 border-red-100 bg-red-50/10' },
    { label: 'Bad', emoji: '😕', color: 'hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 border-orange-100 bg-orange-50/10' },
    { label: 'Okay', emoji: '😐', color: 'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 border-amber-100 bg-amber-50/10' },
    { label: 'Good', emoji: '🙂', color: 'hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 border-indigo-100 bg-indigo-50/10' },
    { label: 'Great', emoji: '😃', color: 'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border-emerald-100 bg-emerald-50/10' }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Header greeting */}
      <div className="flex flex-col gap-1 select-none">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          {getGreeting()}, {user.name} 👋
        </h2>
        <p className="text-slate-500 text-xs font-semibold">You’re one step closer to a stronger you.</p>
      </div>

      {/* 2. Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="Activity"
          title="Recovery Score"
          value={`${user.recoveryScore} / 100`}
          description="Great progress!"
          trend="up"
          sparklineData={[70, 68, 72, 75, 78, 80, 82]}
        />
        <StatCard
          icon="Calendar"
          title="Days on Journey"
          value={user.daysOnJourney}
          description="Keep it up!"
          trend="up"
          sparklineData={[22, 23, 24, 25, 26, 27, 28]}
        />
        <StatCard
          icon="ClipboardCheck"
          title="Assessments"
          value={assessmentsCount}
          description="This month"
          trend="neutral"
          sparklineData={[3, 4, 3, 5, 4, 6, 6]}
        />
        <StatCard
          icon="Target"
          title="Goals Completed"
          value={`${completedGoalsThisMonth} / ${goals.length}`}
          description="This month"
          trend="up"
          sparklineData={[2, 3, 3, 4, 4, 5, completedGoalsThisMonth]}
        />
      </div>

      {/* 3. Main content columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (Charts) */}
        <div className="lg:col-span-8 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Activity size={16} className="text-indigo-600" />
              Recovery Progress
            </h3>
            <span className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg select-none">LATEST CHECK-INS</span>
          </div>

          {/* Area Chart wrapper */}
          <div className="h-64 w-full text-xs font-semibold text-slate-400">
            {chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center">Take your first assessment to build data.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                  <YAxis domain={[40, 100]} stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#fff',
                      border: '1px solid #ede9fe',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px 0 rgba(99, 102, 241, 0.05)',
                      fontFamily: 'sans-serif'
                    }}
                  />
                  <Area type="monotone" dataKey="Score" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right Column (Mood & Goal preview) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Mood Checkin */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 select-none">
              <Smile size={16} className="text-indigo-600" />
              How are you feeling today?
            </h3>
            <div className="flex justify-between items-center gap-1.5 py-1">
              {moodOptions.map((mood) => {
                const isSelected = selectedMood === mood.label;
                return (
                  <button
                    key={mood.label}
                    onClick={() => handleMoodSelect(mood.label)}
                    type="button"
                    className={`flex flex-col items-center justify-center p-2 border rounded-xl flex-1 transition-all outline-none ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600 text-white scale-105 shadow-sm shadow-indigo-100 hover:bg-indigo-600 hover:text-white'
                        : `border-slate-100 text-slate-500 bg-slate-50/20 ${mood.color}`
                    }`}
                  >
                    <span className="text-xl select-none">{mood.emoji}</span>
                    <span className="text-[9px] font-bold mt-1 tracking-tighter truncate w-full text-center">
                      {mood.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <Button
              onClick={() => navigate('/take-assessment')}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold border border-transparent"
            >
              Take Assessment
              <ArrowRight size={14} />
            </Button>
          </div>

          {/* Upcoming Goal Card */}
          {upcomingGoal ? (
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-3.5 relative group">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 select-none">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Upcoming Goal</span>
                <Link to="/goals" className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center">
                  All Goals
                  <ChevronRight size={11} />
                </Link>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-bold text-slate-900 text-sm leading-snug">{upcomingGoal.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-1">{upcomingGoal.description}</p>
              </div>

              {/* Goal Progress bar */}
              <div className="flex flex-col gap-1.5 mt-1">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 uppercase">
                  <span>Progress</span>
                  <span>{upcomingGoal.currentProgress} / {upcomingGoal.targetProgress} {upcomingGoal.unit}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${Math.round((upcomingGoal.currentProgress / upcomingGoal.targetProgress) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center py-6 text-xs text-slate-400">
              No active goals. <Link to="/goals" className="text-indigo-600 font-bold hover:underline">Create one</Link>
            </div>
          )}

          {/* Recent Achievement Card */}
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex items-center gap-3.5 select-none">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-inner">
              <Award size={20} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Recent Achievement</span>
              <h4 className="font-bold text-slate-900 text-xs">2 Weeks Milestone</h4>
              <p className="text-[10px] text-slate-500">14 days of consecutive check-ins logged!</p>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Guided Breathing Tool Banner */}
      <div className="bg-gradient-to-r from-indigo-50/80 via-white to-violet-50/70 border border-indigo-100/70 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm select-none">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-200">
            <Wind size={20} />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm">Need a pause or feeling cravings?</h4>
            <p className="text-xs text-slate-500">Practice guided 4-4-4-4 box breathing to restore physiological balance.</p>
          </div>
        </div>
        <Button
          onClick={() => setIsBreathingOpen(true)}
          size="sm"
          className="rounded-xl shrink-0 font-bold flex items-center gap-1.5 shadow-sm"
        >
          <Wind size={14} />
          Start Breathing
        </Button>
      </div>

      {/* 5. Bottom motivational banner */}
      <div className="p-4 bg-gradient-to-r from-indigo-50 to-violet-50/50 border border-indigo-100/50 rounded-2xl flex items-center justify-center text-center font-bold text-xs md:text-sm text-indigo-700 tracking-wide select-none shadow-sm shadow-indigo-100/30">
        "Progress, not perfection, is the goal."
      </div>

      {/* Breathing Exercise Modal */}
      <BreathingModal isOpen={isBreathingOpen} onClose={() => setIsBreathingOpen(false)} />
    </div>
  );
}
