import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { BreathingModal } from '../components/BreathingModal';
import {
  ShieldAlert,
  CheckCircle,
  TrendingDown,
  Moon,
  Zap,
  Smile,
  ShieldCheck,
  Award,
  ArrowRight,
  BookOpen,
  MessageSquare,
  Compass,
  Wind
} from 'lucide-react';

export default function AssessmentResults() {
  const { assessments } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);

  // Parse ID from URL query
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get('id');

  // Find target assessment, otherwise use latest
  const assessment = id
    ? assessments.find((a) => a.id === id)
    : assessments[0];

  if (!assessment) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center min-h-[60vh] select-none">
        <h3 className="font-extrabold text-slate-800 text-lg mb-2">No Assessments Logged</h3>
        <p className="text-slate-500 text-xs mb-4">Complete a checkin to see detailed logs.</p>
        <Button onClick={() => navigate('/take-assessment')}>Start New Check-in</Button>
      </div>
    );
  }

  const { date, mood, cravingLevel, stressLevel, recoveryScore, sleepQuality, confidence } = assessment;

  // Determine feedback status
  const getStatusText = (score) => {
    if (score >= 85) return { text: "You're doing exceptionally well!", desc: "Your scores reflect high stability. Maintain this routine.", color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-100', icon: CheckCircle };
    if (score >= 70) return { text: "You're doing well!", desc: "Your metrics are stable. Work on maintaining consistent sleep.", color: 'text-indigo-700', bg: 'bg-indigo-50 border-indigo-100', icon: ShieldCheck };
    if (score >= 50) return { text: "Progressing with caution", desc: "Slight build-up of stress. Review triggers and connect with sponsors.", color: 'text-amber-700', bg: 'bg-amber-50 border-amber-100', icon: Compass };
    return { text: "High stress / cravings noticed", desc: "Please reach out to Mike or Dr. Sarah Johnson. You do not have to carry this alone.", color: 'text-red-700', bg: 'bg-red-50 border-red-100', icon: ShieldAlert };
  };

  const status = getStatusText(recoveryScore);
  const StatusIcon = status.icon;

  const metrics = [
    { label: 'Mood Index', value: mood, max: 'Great', icon: Smile, color: 'bg-indigo-500' },
    { label: 'Cravings Intensity', value: cravingLevel, max: '10', icon: ShieldAlert, color: 'bg-orange-500', isInverse: true },
    { label: 'Stress Factor', value: stressLevel, max: '10', icon: Zap, color: 'bg-violet-500', isInverse: true },
    { label: 'Sleep Quality', value: sleepQuality, max: '10', icon: Moon, color: 'bg-sky-500' },
    { label: 'Confidence Score', value: confidence, max: '10', icon: Award, color: 'bg-emerald-500' }
  ];

  return (
    <div className="flex flex-col gap-6">

      {/* 1. Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 select-none">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md max-w-max uppercase tracking-wider">Assessment logged: {date}</span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Assessment Results</h2>
        </div>
        <Link to="/assessments">
          <Button variant="outline" size="sm" className="rounded-xl">All Assessments</Button>
        </Link>
      </div>

      {/* 2. Recovery Score & status */}
      <div className={`p-6 border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 ${status.bg}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white shadow-sm ${status.color}`}>
            <StatusIcon size={24} />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className={`font-extrabold text-base leading-tight ${status.color}`}>{status.text}</h3>
            <p className="text-slate-600 text-xs leading-relaxed max-w-lg">{status.desc}</p>
          </div>
        </div>

        <div className="flex flex-col md:items-end justify-center shrink-0 border-t md:border-t-0 border-slate-200/50 pt-4 md:pt-0">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Recovery Score</span>
          <div className="text-3xl font-black text-slate-900 mt-0.5">
            {recoveryScore} <span className="text-base font-semibold text-slate-400">/ 100</span>
          </div>
        </div>
      </div>

      {/* 3. Metrics Breakdown Bar charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Card: Progress Bars */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5">Metrics Breakdown</h4>

          <div className="flex flex-col gap-4 select-none">
            {metrics.map((m) => {
              const Icon = m.icon;
              // Map text to progress percentage
              let percent = 50;
              if (typeof m.value === 'number') {
                percent = (m.value / 10) * 100;
              } else {
                const maps = { 'Very Bad': 20, 'Bad': 40, 'Okay': 60, 'Good': 80, 'Great': 100 };
                percent = maps[m.value] || 60;
              }

              // If inverse, high is bad, so highlight length accordingly
              const displayPercent = percent;

              return (
                <div key={m.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Icon size={14} className="text-slate-400" />
                      {m.label}
                    </span>
                    <span className="text-slate-800">
                      {m.value} {typeof m.value === 'number' ? `/ ${m.max}` : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${m.color}`}
                      style={{ width: `${displayPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Card: Personalized Insights */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4 select-none">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2.5">Personalized Insights</h4>

          <ul className="flex flex-col gap-4 text-xs text-slate-600 leading-relaxed font-semibold">
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
              <div>
                <span>Stress correlations:</span>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {stressLevel >= 7
                    ? "Your stress index is elevated. High stress correlates with higher craving logs in your history."
                    : "Your stress level is stable, which appears to correlate with better recovery scores."
                  }
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
              <div>
                <span>Sleep efficiency:</span>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {sleepQuality <= 5
                    ? "Sub-optimal sleep detected. Sleep logs below 6.5 correlate with lower overall confidence levels."
                    : "Good sleep logged. Healthy sleep is a strong catalyst for emotional resilience."
                  }
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
              <div>
                <span>Cravings pattern:</span>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {cravingLevel >= 6
                    ? "Craving spikes noticed. Recommended action: practice the Urge Surfing technique in our Resources database."
                    : "Cravings are under steady management. Continue replacing old routines with healthy evening behaviors."
                  }
                </p>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* 4. Recommended Actions */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-slate-900 text-sm select-none">Recommended Actions</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:scale-[1.01] transition-transform flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100">
                <Wind size={18} />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-bold text-slate-800 text-xs">Breathing Exercise</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">Relax your nervous system with interactive guided box breathing.</p>
              </div>
            </div>
            <Button
              onClick={() => setIsBreathingOpen(true)}
              variant="secondary"
              size="sm"
              className="w-full rounded-xl flex items-center justify-center gap-1 font-bold"
            >
              Start Breathing Tool
              <ArrowRight size={12} />
            </Button>
          </div>

          <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:scale-[1.01] transition-transform flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 border border-emerald-100">
                <BookOpen size={18} />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-bold text-slate-800 text-xs">Write Journal Entry</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">Log your thoughts and details about today's situation tags.</p>
              </div>
            </div>
            <Link to="/journal">
              <Button variant="secondary" size="sm" className="w-full rounded-xl flex items-center justify-center gap-1">
                Open Journal
                <ArrowRight size={12} />
              </Button>
            </Link>
          </div>

          <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:scale-[1.01] transition-transform flex flex-col justify-between gap-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center shrink-0 border border-violet-100">
                <MessageSquare size={18} />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-bold text-slate-800 text-xs">Reach Out to Support</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">Send a quick check-in text to your therapist or recovery buddy.</p>
              </div>
            </div>
            <Link to="/messages">
              <Button variant="secondary" size="sm" className="w-full rounded-xl flex items-center justify-center gap-1">
                Send Message
                <ArrowRight size={12} />
              </Button>
            </Link>
          </div>

        </div>
      </div>

      <BreathingModal isOpen={isBreathingOpen} onClose={() => setIsBreathingOpen(false)} />
    </div>
  );
}
