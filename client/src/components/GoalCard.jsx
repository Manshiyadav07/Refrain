import React, { useState } from 'react';
import { Calendar, AlertCircle, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

export const GoalCard = ({
  goal,
  onToggleComplete,
  onEdit,
  onDelete
}) => {
  const { id, title, description, currentProgress, targetProgress, unit, dueDate, priority, status } = goal;
  const isCompleted = status === 'Completed';

  // Calculate percentage
  const percentage = Math.min(
    Math.round((currentProgress / targetProgress) * 100),
    100
  );

  const priorityColors = {
    High: 'bg-red-50 text-red-700 border-red-100',
    Medium: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    Low: 'bg-slate-50 text-slate-600 border-slate-100'
  };

  return (
    <div className={`p-5 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-4 relative group ${
      isCompleted ? 'border-indigo-100 bg-indigo-50/10' : 'border-slate-100'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          {/* Complete Checkbox Button */}
          <button
            onClick={() => onToggleComplete(id)}
            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
              isCompleted
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'border-slate-300 hover:border-indigo-500 text-transparent'
            }`}
          >
            <CheckCircle2 size={13} strokeWidth={3} className="fill-current" />
          </button>
          <div className="flex flex-col gap-0.5">
            <h4 className={`font-semibold text-slate-900 text-sm leading-snug ${
              isCompleted ? 'line-through text-slate-500 font-medium' : ''
            }`}>
              {title}
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>
        </div>

        {/* Priority badge */}
        <span className={`px-2 py-0.5 text-[10px] font-semibold border rounded-full uppercase tracking-wider ${priorityColors[priority]}`}>
          {priority}
        </span>
      </div>

      {/* Progress Section */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-500">Progress</span>
          <span className="text-slate-800">
            {currentProgress} / {targetProgress} {unit} ({percentage}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isCompleted ? 'bg-indigo-600' : 'bg-indigo-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400 font-medium">
        <div className="flex items-center gap-1.5 select-none">
          <Calendar size={13} />
          <span>Due: {new Date(dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
        </div>

        {/* Hover Action Controls */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={() => onEdit(goal)}
            variant="ghost"
            size="sm"
            className="p-1.5 h-auto text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
          >
            <Edit2 size={13} />
          </Button>
          <Button
            onClick={() => onDelete(id)}
            variant="ghost"
            size="sm"
            className="p-1.5 h-auto text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </div>
    </div>
  );
};
