import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Smile, Zap, Coffee, Activity, ShieldCheck, Heart, AlertTriangle, Compass } from 'lucide-react';

export default function TakeAssessment() {
  const { addAssessment } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Assessment State
  const [mood, setMood] = useState('Okay');
  const [cravingLevel, setCravingLevel] = useState(3);
  const [sleepQuality, setSleepQuality] = useState(7);
  const [stressLevel, setStressLevel] = useState(4);
  const [situations, setSituations] = useState([]);
  const [confidence, setConfidence] = useState(8);

  const totalSteps = 6;

  const toggleSituation = (sit) => {
    if (situations.includes(sit)) {
      setSituations(situations.filter(s => s !== sit));
    } else {
      setSituations([...situations, sit]);
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    setLoading(true);

    // Mock processing logic
    setTimeout(() => {
      const answers = {
        mood,
        cravingLevel,
        sleepQuality,
        stressLevel,
        situations,
        confidence
      };
      const newAssessment = addAssessment(answers);
      setLoading(false);
      navigate(`/assessment-results?id=${newAssessment.id}`);
    }, 1500);
  };

  const progressPercentage = Math.round((step / totalSteps) * 100);

  const moodOptions = [
    { label: 'Very Bad', emoji: '😢', style: 'border-red-100 hover:bg-red-50 hover:text-red-700 bg-red-50/10' },
    { label: 'Bad', emoji: '😕', style: 'border-orange-100 hover:bg-orange-50 hover:text-orange-700 bg-orange-50/10' },
    { label: 'Okay', emoji: '😐', style: 'border-amber-100 hover:bg-amber-50 hover:text-amber-700 bg-amber-50/10' },
    { label: 'Good', emoji: '🙂', style: 'border-indigo-100 hover:bg-indigo-50 hover:text-indigo-700 bg-indigo-50/10' },
    { label: 'Great', emoji: '😃', style: 'border-emerald-100 hover:bg-emerald-50 hover:text-emerald-700 bg-emerald-50/10' }
  ];

  const situationOptions = [
    'Work stress', 'Social situations', 'Family events', 'Financial worries',
    'Exhaustion', 'Loneliness', 'Boredom', 'Physical pain', 'Positive milestones',
    'Routine changes'
  ];

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-6 select-none">
      {loading ? (
        // Loading State
        <div className="w-full max-w-md bg-white border border-slate-100 shadow-xl rounded-3xl p-10 flex flex-col items-center justify-center gap-6 text-center animate-scale-in">
          <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-slate-800 text-base">Analyzing answers...</h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
              Calculating recovery score and drafting personalized recommended steps.
            </p>
          </div>
        </div>
      ) : (
        // Wizard panel
        <div className="w-full max-w-xl bg-white border border-slate-100 shadow-xl rounded-3xl p-6 md:p-10 flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>Wellness Assessment</span>
              <span className="text-indigo-600 font-black">Step {step} of {totalSteps}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-grow min-h-[220px] flex flex-col justify-center">
            {/* STEP 1: Mood */}
            {step === 1 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Smile size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">How would you describe your mood today?</h3>
                    <p className="text-slate-400 text-xs">Select the smiley that fits closest.</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {moodOptions.map((opt) => {
                    const isSelected = mood === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setMood(opt.label)}
                        className={`flex items-center justify-center p-3 border rounded-xl flex-1 min-w-[90px] transition-all outline-none ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white scale-[1.03] shadow-md shadow-indigo-100 hover:bg-indigo-600 hover:text-white'
                            : `text-slate-600 border-slate-200 ${opt.style}`
                        }`}
                      >
                        <span className="text-lg mr-2">{opt.emoji}</span>
                        <span className="text-xs font-bold">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Cravings */}
            {step === 2 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <AlertTriangle size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">How strong are your cravings today?</h3>
                    <p className="text-slate-400 text-xs">Rate the intensity on a scale of 0 (none) to 10 (intense).</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4 px-1">
                  <div className="flex justify-between items-center text-xs font-extrabold text-slate-400 select-none">
                    <span>0 - NONE</span>
                    <span className="text-2xl font-black text-indigo-600">{cravingLevel}</span>
                    <span>10 - INTENSE</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={cravingLevel}
                    onChange={(e) => setCravingLevel(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Sleep */}
            {step === 3 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                    <Coffee size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">How well did you sleep last night?</h3>
                    <p className="text-slate-400 text-xs">Rate your sleep quality from 0 (poor) to 10 (excellent).</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4 px-1">
                  <div className="flex justify-between items-center text-xs font-extrabold text-slate-400 select-none">
                    <span>0 - POOR</span>
                    <span className="text-2xl font-black text-indigo-600">{sleepQuality} / 10</span>
                    <span>10 - EXCELLENT</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={sleepQuality}
                    onChange={(e) => setSleepQuality(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {/* STEP 4: Stress */}
            {step === 4 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                    <Zap size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">How would you rate your stress today?</h3>
                    <p className="text-slate-400 text-xs">Rate your stress level from 0 (very calm) to 10 (extremely stressed).</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4 px-1">
                  <div className="flex justify-between items-center text-xs font-extrabold text-slate-400 select-none">
                    <span>0 - CALM</span>
                    <span className="text-2xl font-black text-indigo-600">{stressLevel}</span>
                    <span>10 - STRESSED</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={stressLevel}
                    onChange={(e) => setStressLevel(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {/* STEP 5: Situations Chips */}
            {step === 5 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Compass size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">What situations affected you today?</h3>
                    <p className="text-slate-400 text-xs">Select all that apply.</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {situationOptions.map((sit) => {
                    const isSelected = situations.includes(sit);
                    return (
                      <button
                        key={sit}
                        type="button"
                        onClick={() => toggleSituation(sit)}
                        className={`px-3 py-2 border rounded-xl text-xs font-semibold transition-all outline-none ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-200 text-slate-500 bg-slate-50/20 hover:border-slate-300'
                        }`}
                      >
                        {sit}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: Confidence */}
            {step === 6 && (
              <div className="flex flex-col gap-5 animate-scale-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base">How confident are you about maintaining progress?</h3>
                    <p className="text-slate-400 text-xs">Rate your resilience level from 0 (shaky) to 10 (very strong).</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4 px-1">
                  <div className="flex justify-between items-center text-xs font-extrabold text-slate-400 select-none">
                    <span>0 - SHAKY</span>
                    <span className="text-2xl font-black text-indigo-600">{confidence}</span>
                    <span>10 - SECURE</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={confidence}
                    onChange={(e) => setConfidence(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            )}

          </div>

          {/* Controls */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-5">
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
              {step === totalSteps ? 'Complete Assessment' : 'Next'}
            </Button>
          </div>

        </div>
      )}
    </div>
  );
}
