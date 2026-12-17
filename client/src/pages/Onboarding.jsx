import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Check, Target, Compass, Heart, Calendar } from 'lucide-react';

export default function Onboarding() {
  const { completeOnboarding } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [focusAreas, setFocusAreas] = useState([]);
  const [checkInFrequency, setCheckInFrequency] = useState('Daily');
  const [firstGoal, setFirstGoal] = useState('');

  const focusOptions = [
    'Building healthier habits',
    'Managing cravings',
    'Managing stress',
    'Improving emotional wellbeing',
    'Tracking recovery'
  ];

  const handleToggleFocus = (option) => {
    if (focusAreas.includes(option)) {
      setFocusAreas(focusAreas.filter((item) => item !== option));
    } else {
      setFocusAreas([...focusAreas, option]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      completeOnboarding(focusAreas, checkInFrequency, firstGoal);
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progressPercentage = Math.round((step / 4) * 100);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 font-sans text-indigo-950">
      {/* Container */}
      <div className="w-full max-w-xl bg-white border border-slate-100 shadow-xl rounded-3xl p-6 md:p-10 flex flex-col gap-8">
        {/* Top Progress bar */}
        <div className="flex flex-col gap-2 select-none">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Progress</span>
            <span className="text-indigo-600 font-black">Step {step} of 4</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step Contents */}
        <div className="flex-1 min-h-[300px] flex flex-col justify-center">
          {/* STEP 1: Welcome */}
          {step === 1 && (
            <div className="flex flex-col gap-5 text-center items-center animate-scale-in">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner">
                <Compass size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Welcome to Refrain
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-sm">
                We're glad you're here. Refrain is a private, secure dashboard that helps you understand your behavior, track daily moods, and lock in healthy habits.
              </p>
              <p className="text-slate-400 text-[10px] font-semibold tracking-wider uppercase select-none">
                Let's customize your profile.
              </p>
            </div>
          )}

          {/* STEP 2: Focus Areas */}
          {step === 2 && (
            <div className="flex flex-col gap-5 animate-scale-in">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  What would you like to focus on?
                </h2>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Choose the key areas where you would like to track habits or receive tips.
                </p>
              </div>

              {/* Multi select list */}
              <div className="flex flex-col gap-2 select-none">
                {focusOptions.map((option) => {
                  const isSelected = focusAreas.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleToggleFocus(option)}
                      className={`flex items-center justify-between p-3.5 border rounded-xl font-semibold text-xs transition-all text-left ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 shadow-sm shadow-indigo-100'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <span>{option}</span>
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <Check size={11} strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Frequency choice */}
          {step === 3 && (
            <div className="flex flex-col gap-5 animate-scale-in">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  How often would you like to check in?
                </h2>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  We'll send gentle reminders to log assessments based on your choice.
                </p>
              </div>

              {/* Checkin Radios */}
              <div className="grid grid-cols-1 gap-3 select-none">
                {['Daily', 'Several times a week', 'Weekly'].map((freq) => {
                  const isSelected = checkInFrequency === freq;
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setCheckInFrequency(freq)}
                      className={`p-4 border rounded-xl flex items-center gap-4 text-xs font-semibold transition-all text-left ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/20 text-indigo-950 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-indigo-600 text-indigo-600' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span>{freq} Check-ins</span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {freq === 'Daily' && 'Best for keeping close track of craving levels and sleep changes.'}
                          {freq === 'Several times a week' && 'Good balance to watch trends without checking in daily.'}
                          {freq === 'Weekly' && 'Check in once a week to summarize overall feelings.'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: First Goal Setting */}
          {step === 4 && (
            <div className="flex flex-col gap-5 animate-scale-in">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  Set your first personal goal
                </h2>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Goals help you stay accountable. You can write a habit or action you'd like to commit to this week.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Input
                  label="Your First Recovery Goal"
                  placeholder="e.g. Exercise 3 times a week, Write in journal daily"
                  value={firstGoal}
                  onChange={(e) => setFirstGoal(e.target.value)}
                />
                {/* Suggestions */}
                <div className="flex flex-col gap-2 mt-2 select-none">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Popular goals:</span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Daily 10-minute meditation',
                      'Walk 10,000 steps daily',
                      'Attend 2 support meetings',
                      'Read recovery guides weekly'
                    ].map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => setFirstGoal(sug)}
                        className="px-2.5 py-1 border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 text-slate-600 rounded-lg text-[10px] font-bold"
                      >
                        + {sug}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wizard Controls */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-5 select-none">
          <Button
            onClick={handleBack}
            disabled={step === 1}
            variant="ghost"
            className="rounded-xl px-5 text-slate-400 hover:text-slate-700"
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            className="rounded-xl px-6 font-bold"
          >
            {step === 4 ? 'Complete Onboarding' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
}
