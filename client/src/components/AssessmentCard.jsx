import React from 'react';
import { Calendar, Smile, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

export const AssessmentCard = ({
  assessment,
  onViewDetails
}) => {
  const { id, date, mood, cravingLevel, stressLevel, recoveryScore } = assessment;

  const moodColors = {
    'Very Bad': 'bg-red-50 text-red-700 border-red-100',
    'Bad': 'bg-orange-50 text-orange-700 border-orange-100',
    'Okay': 'bg-amber-50 text-amber-700 border-amber-100',
    'Good': 'bg-indigo-50 text-indigo-700 border-indigo-100',
    'Great': 'bg-emerald-50 text-emerald-700 border-emerald-100'
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-emerald-700 bg-emerald-50 border-emerald-100';
    if (score >= 70) return 'text-indigo-700 bg-indigo-50 border-indigo-100';
    if (score >= 50) return 'text-amber-700 bg-amber-50 border-amber-100';
    return 'text-red-700 bg-red-50 border-red-100';
  };

  return (
    <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.005] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Main Stats */}
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex items-center gap-2 text-slate-400 font-medium text-xs">
          <Calendar size={13} />
          <span>{date}</span>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-2 items-center mt-1">
          {/* Mood Chip */}
          <span className={`px-2.5 py-1 border rounded-lg text-xs font-semibold flex items-center gap-1.5 ${moodColors[mood]}`}>
            <Smile size={12} />
            Mood: {mood}
          </span>

          {/* Craving Chip */}
          <span className="px-2.5 py-1 border border-slate-100 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <AlertTriangle size={12} className="text-amber-500" />
            Cravings: {cravingLevel}/10
          </span>

          {/* Stress Chip */}
          <span className="px-2.5 py-1 border border-slate-100 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <ShieldCheck size={12} className="text-indigo-500" />
            Stress: {stressLevel}/10
          </span>
        </div>
      </div>

      {/* Score and actions */}
      <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 shrink-0">
        <div className="flex flex-col text-left sm:text-right">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recovery Score</span>
          <div className={`px-3 py-1.5 border rounded-xl font-bold text-base mt-0.5 ${getScoreColor(recoveryScore)}`}>
            {recoveryScore} <span className="text-xs font-medium opacity-70">/ 100</span>
          </div>
        </div>

        {onViewDetails && (
          <Button
            onClick={() => onViewDetails(assessment)}
            variant="outline"
            size="sm"
            className="rounded-xl"
          >
            Results
          </Button>
        )}
      </div>
    </div>
  );
};
