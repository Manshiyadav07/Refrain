import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Wind, Heart, Sparkles } from 'lucide-react';
import { Button } from './Button';

const TECHNIQUES = {
  box: {
    name: 'Box Breathing (4-4-4-4)',
    description: 'Used by first responders to immediately calm anxiety, cravings, and physiological stress.',
    phases: [
      { name: 'Inhale deeply', duration: 4, action: 'expand' },
      { name: 'Hold gently', duration: 4, action: 'hold' },
      { name: 'Exhale slowly', duration: 4, action: 'contract' },
      { name: 'Hold empty', duration: 4, action: 'hold-empty' }
    ]
  },
  relax: {
    name: '4-7-8 Relaxation Breath',
    description: 'Activates the parasympathetic nervous system to release muscle tension and calm racing thoughts.',
    phases: [
      { name: 'Inhale through nose', duration: 4, action: 'expand' },
      { name: 'Hold breath gently', duration: 7, action: 'hold' },
      { name: 'Exhale completely through mouth', duration: 8, action: 'contract' }
    ]
  }
};

export const BreathingModal = ({ isOpen, onClose }) => {
  const [techniqueKey, setTechniqueKey] = useState('box');
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  const currentTechnique = TECHNIQUES[techniqueKey];
  const currentPhase = currentTechnique.phases[phaseIndex];

  // Reset when modal opens or technique changes
  useEffect(() => {
    if (isOpen) {
      setIsActive(false);
      setPhaseIndex(0);
      setSecondsRemaining(currentTechnique.phases[0].duration);
      setCyclesCompleted(0);
    }
  }, [isOpen, techniqueKey]);

  // Main countdown & phase progression timer
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSecondsRemaining((prevSec) => {
          if (prevSec > 1) {
            return prevSec - 1;
          }

          // Move to next phase
          const nextIndex = (phaseIndex + 1) % currentTechnique.phases.length;
          if (nextIndex === 0) {
            setCyclesCompleted((c) => c + 1);
          }
          setPhaseIndex(nextIndex);
          return currentTechnique.phases[nextIndex].duration;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, phaseIndex, currentTechnique]);

  if (!isOpen) return null;

  const toggleActive = () => setIsActive(!isActive);

  const handleReset = () => {
    setIsActive(false);
    setPhaseIndex(0);
    setSecondsRemaining(currentTechnique.phases[0].duration);
    setCyclesCompleted(0);
  };

  // Determine circle scale and background styling
  const isExpanding = currentPhase.action === 'expand';
  const isContracting = currentPhase.action === 'contract';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative animate-scale-in">

        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between select-none bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Wind size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Guided Breathing Tool</h3>
              <p className="text-[11px] text-slate-400 font-medium">Pause, center yourself, and overcome urges</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Technique Selector */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex gap-2 select-none">
          {Object.entries(TECHNIQUES).map(([key, item]) => (
            <button
              key={key}
              onClick={() => {
                setTechniqueKey(key);
                setIsActive(false);
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all text-center ${
                techniqueKey === key
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:bg-white/50'
              }`}
            >
              {item.name.split(' ')[0]} {item.name.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Breathing Animation Canvas */}
        <div className="py-10 px-6 flex flex-col items-center justify-center relative select-none overflow-hidden min-h-[300px]">
          {/* Subtle background glow */}
          <div className="absolute w-72 h-72 rounded-full bg-indigo-50/60 blur-3xl pointer-events-none" />

          {/* Animated Circle Container */}
          <div className="relative flex items-center justify-center w-56 h-56 my-2">

            {/* Outer expanding ring */}
            <div
              className={`absolute inset-0 rounded-full border-2 border-dashed border-indigo-200 transition-all duration-1000 ${
                isActive && isExpanding ? 'scale-110 opacity-100' : 'scale-95 opacity-40'
              }`}
            />

            {/* Core Animated Bubble */}
            <div
              className={`w-44 h-44 rounded-full flex flex-col items-center justify-center text-center p-4 transition-all duration-1000 ease-in-out shadow-inner ${
                !isActive
                  ? 'bg-gradient-to-tr from-slate-100 to-indigo-50 scale-95 border border-slate-200'
                  : isExpanding
                  ? 'bg-gradient-to-tr from-indigo-500 to-violet-500 scale-110 text-white shadow-xl shadow-indigo-200'
                  : isContracting
                  ? 'bg-gradient-to-tr from-teal-500 to-indigo-600 scale-90 text-white shadow-md'
                  : 'bg-gradient-to-tr from-violet-600 to-indigo-700 scale-105 text-white shadow-lg'
              }`}
            >
              <span className={`text-3xl font-black transition-all ${!isActive ? 'text-slate-800' : 'text-white'}`}>
                {isActive ? secondsRemaining : 'Start'}
              </span>
              <span className={`text-xs font-semibold tracking-wide mt-1 transition-all ${!isActive ? 'text-slate-500' : 'text-indigo-100'}`}>
                {isActive ? currentPhase.name : 'Ready when you are'}
              </span>
            </div>
          </div>

          {/* Cycle counter & tip */}
          <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500">
            <span>Completed cycles: <strong className="text-slate-900">{cyclesCompleted}</strong></span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="flex items-center gap-1 text-indigo-600">
              <Sparkles size={12} />
              Breathe at your own pace
            </span>
          </div>

          <p className="text-[11px] text-slate-400 text-center max-w-xs mt-3 leading-relaxed">
            {currentTechnique.description}
          </p>
        </div>

        {/* Controls Bar */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <Button
            onClick={handleReset}
            variant="outline"
            size="sm"
            className="rounded-xl flex items-center gap-1.5 text-xs text-slate-600"
          >
            <RotateCcw size={13} />
            Reset
          </Button>

          <Button
            onClick={toggleActive}
            size="md"
            className="flex-1 rounded-xl flex items-center justify-center gap-2 font-bold shadow-md shadow-indigo-100"
          >
            {isActive ? (
              <>
                <Pause size={15} />
                Pause Exercise
              </>
            ) : (
              <>
                <Play size={15} />
                {cyclesCompleted > 0 ? 'Resume Breathing' : 'Begin Breathing'}
              </>
            )}
          </Button>

          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="rounded-xl text-xs text-slate-500"
          >
            Done
          </Button>
        </div>

      </div>
    </div>
  );
};
