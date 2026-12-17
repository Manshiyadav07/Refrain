import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AssessmentCard } from '../components/AssessmentCard';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ClipboardCheck, Sparkles, Filter, Calendar } from 'lucide-react';

export default function Assessments() {
  const { assessments } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const filteredAssessments = assessments.filter((as) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Completed') return as.status === 'Completed';
    if (activeTab === 'Drafts') return as.status === 'Draft';
    return true;
  });

  const handleStartNewAssessment = () => {
    navigate('/take-assessment');
  };

  const handleViewDetails = (assessment) => {
    navigate(`/assessment-results?id=${assessment.id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardCheck className="text-indigo-600" size={24} />
            Assessments
          </h2>
          <p className="text-slate-500 text-xs font-semibold">
            Understand your feelings, behaviors, and progress.
          </p>
        </div>

        <Button
          onClick={handleStartNewAssessment}
          className="rounded-xl flex items-center justify-center gap-1.5 py-2.5 font-bold"
        >
          <Sparkles size={14} />
          Start New Assessment
        </Button>
      </div>

      {/* Tabs Menu */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 select-none pb-0.5">
        {['All', 'Completed', 'Drafts'].map((tab) => {
          const isActive = activeTab === tab;
          let count = 0;
          if (tab === 'All') count = assessments.length;
          else if (tab === 'Completed') count = assessments.filter(a => a.status === 'Completed').length;
          else if (tab === 'Drafts') count = assessments.filter(a => a.status === 'Draft').length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
              className={`px-4 py-2 border-b-2 font-bold text-xs transition-all flex items-center gap-1.5 outline-none ${
                isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
              <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* List Container */}
      <div className="flex flex-col gap-3">
        {filteredAssessments.length === 0 ? (
          <EmptyState
            icon="ClipboardCheck"
            title={`No ${activeTab.toLowerCase()} assessments found`}
            description={
              activeTab === 'Drafts'
                ? "You don't have any saved drafts. Start a check-in and save it later."
                : "You haven't logged any wellness check-ins yet. Take your first one today."
            }
            actionText={activeTab !== 'Drafts' ? 'Start Assessment' : null}
            onActionClick={activeTab !== 'Drafts' ? handleStartNewAssessment : null}
          />
        ) : (
          filteredAssessments.map((as) => (
            <AssessmentCard
              key={as.id}
              assessment={as}
              onViewDetails={handleViewDetails}
            />
          ))
        )}
      </div>

      {/* Extra helper tip card */}
      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-start gap-3 select-none">
        <div className="p-1 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
          <Filter size={15} />
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <strong>How scores work:</strong> Your Recovery Score is dynamically calculated based on craving levels, stress factors, emotional mood logs, sleep quality, and confidence indicators. Keeping your average score above 80 indicates high resilience.
        </p>
      </div>

    </div>
  );
}
