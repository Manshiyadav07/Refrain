import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  TrendingUp,
  Award,
  TrendingDown,
  Calendar,
  Smile,
  AlertTriangle,
  Zap,
  Moon,
  Printer,
  FileText,
  CheckCircle,
  Download
} from 'lucide-react';
import { Button } from '../components/Button';

export default function Progress() {
  const { assessments, user } = useApp();
  const [range, setRange] = useState('30 Days');

  // Dynamic calculations or mock averages based on time filter
  const getStats = () => {
    if (range === '7 Days') {
      return { scoreChange: '+4%', cravingsChange: '-8%', stressChange: '-4%', sleepChange: '+6%' };
    }
    if (range === '30 Days') {
      return { scoreChange: '+12%', cravingsChange: '-18%', stressChange: '-9%', sleepChange: '+14%' };
    }
    // 3 Months or 1 Year
    return { scoreChange: '+24%', cravingsChange: '-32%', stressChange: '-21%', sleepChange: '+28%' };
  };

  const stats = getStats();

  // Create chart datasets depending on the range selected
  const getChartData = () => {
    // base assessments
    const base = [...assessments].reverse();
    if (range === '7 Days') {
      return base.slice(-7);
    }
    if (range === '30 Days') {
      // return all history (we have 7 in mock data, let's pad it with some extra points if needed, or just map all)
      return base;
    }
    // 3 Months or 1 Year: pad with historical mock details
    return [
      { date: 'Jul 15', recoveryScore: 65, cravingLevel: 7, stressLevel: 8, sleepQuality: 5, confidence: 6 },
      { date: 'Jul 22', recoveryScore: 70, cravingLevel: 6, stressLevel: 7, sleepQuality: 6, confidence: 6 },
      { date: 'Jul 29', recoveryScore: 72, cravingLevel: 5, stressLevel: 6, sleepQuality: 7, confidence: 7 },
      { date: 'Aug 05', recoveryScore: 75, cravingLevel: 4, stressLevel: 5, sleepQuality: 7, confidence: 8 },
      ...base
    ];
  };

  const chartData = getChartData().map(d => ({
    name: d.date ? d.date.split(',')[0] : d.name,
    Score: d.recoveryScore,
    Cravings: d.cravingLevel,
    Stress: d.stressLevel,
    Sleep: d.sleepQuality,
    Confidence: d.confidence
  }));

  // Calculate mood counts for Mood Distribution Bar Chart
  const getMoodDistribution = () => {
    const counts = { 'Very Bad': 0, 'Bad': 1, 'Okay': 2, 'Good': 3, 'Great': 1 };
    // adjust slightly on range
    if (range === '7 Days') {
      counts['Good'] = 4;
      counts['Okay'] = 2;
    }
    return Object.keys(counts).map(key => ({
      name: key,
      Frequency: counts[key]
    }));
  };

  const moodData = getMoodDistribution();

  return (
    <div className="flex flex-col gap-6">

      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <TrendingUp className="text-indigo-600" size={24} />
            Your Progress
          </h2>
          <p className="text-slate-500 text-xs font-semibold">Monitor habit trends, cravings correlation, and milestone records.</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          {/* Range Select */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/50">
            {['7 Days', '30 Days', '3 Months', '1 Year'].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all outline-none ${range === r
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Print Report Trigger */}
          <Button
            onClick={() => window.print()}
            variant="outline"
            size="sm"
            className="rounded-xl flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white shadow-sm"
          >
            <Printer size={13} />
            <span className="hidden sm:inline">Export / Print Report</span>
            <span className="sm:hidden">Print</span>
          </Button>
        </div>
      </div>

      {/* 2. Comparison metrics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <TrendingUp size={16} />
          </div>
          <div className="flex flex-col min-w-0 select-none">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Recovery Score</span>
            <span className="text-xs font-extrabold text-emerald-600">{stats.scoreChange} Increase</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <TrendingDown size={16} />
          </div>
          <div className="flex flex-col min-w-0 select-none">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Cravings Index</span>
            <span className="text-xs font-extrabold text-rose-600">{stats.cravingsChange} Decrease</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
            <TrendingDown size={16} />
          </div>
          <div className="flex flex-col min-w-0 select-none">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Stress Levels</span>
            <span className="text-xs font-extrabold text-violet-600">{stats.stressChange} Decrease</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <TrendingUp size={16} />
          </div>
          <div className="flex flex-col min-w-0 select-none">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Sleep Quality</span>
            <span className="text-xs font-extrabold text-indigo-600">{stats.sleepChange} Increase</span>
          </div>
        </div>
      </div>

      {/* 3. Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Line Chart: Recovery Score */}
        <div className="lg:col-span-8 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-2 select-none">
            <TrendingUp size={15} className="text-indigo-600" />
            Recovery Score Over Time
          </h4>
          <div className="h-64 text-xs font-bold text-slate-400">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <YAxis domain={[40, 100]} stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="Score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Mood distribution */}
        <div className="lg:col-span-4 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-2 select-none">
            <Smile size={15} className="text-indigo-600" />
            Mood Distribution
          </h4>
          <div className="h-64 text-xs font-bold text-slate-400">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moodData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <YAxis stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <Tooltip />
                <Bar dataKey="Frequency" fill="#818cf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dual Line Chart: Stress vs Cravings correlation */}
        <div className="lg:col-span-12 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-2 select-none">
            <AlertTriangle size={15} className="text-indigo-600" />
            Stress vs. Cravings Correlation
          </h4>
          <div className="h-64 text-xs font-bold text-slate-400">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <YAxis domain={[0, 10]} stroke="#cbd5e1" strokeWidth={1} tickLine={false} />
                <Tooltip />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="Stress" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="Cravings" stroke="#f97316" strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 4. Milestones Timeline */}
      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4 select-none">
        <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-2">
          <Award size={16} className="text-indigo-600" />
          Journey Milestones
        </h3>

        <div className="relative border-l-2 border-slate-100 ml-4 py-2 flex flex-col gap-6">
          {user.achievements.map((ach) => (
            <div key={ach.id} className="relative pl-6 flex items-start gap-4">
              {/* Dot Icon marker */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-50 border-2 border-indigo-600 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{ach.date}</span>
                <h5 className="font-bold text-slate-800 text-xs">{ach.title}</h5>
                <p className="text-[10px] text-slate-500">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Provider / Therapist Summary Report */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <FileText size={20} />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">Clinical & Provider Summary</h4>
              <p className="text-xs text-slate-500">Official recovery record for doctors, therapists, or sponsors.</p>
            </div>
          </div>
          <Button
            onClick={() => window.print()}
            variant="outline"
            size="sm"
            className="no-print rounded-xl flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100"
          >
            <Download size={13} />
            Save as PDF / Print
          </Button>
        </div>

        {/* Printable Data Table */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs select-none">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Client Name</span>
            <span className="font-black text-slate-900 text-sm">{user.name}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Days on Journey</span>
            <span className="font-black text-slate-900 text-sm">{user.daysOnJourney} Days</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Composite Score</span>
            <span className="font-black text-indigo-600 text-sm">{user.recoveryScore} / 100</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Generated Date</span>
            <span className="font-bold text-slate-700 text-sm">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 italic">
          * Notice: Refrain health summaries are designed for personal behavioral tracking and shared clinical context. They are confidential and protected by your account credentials.
        </p>
      </div>

    </div>
  );
}