
import React, { useState, useEffect, useRef } from 'react';
import { EXERCISES } from '../constants';
import { Exercise } from '../types';
import { Timer, Play, Pause, RotateCcw, CheckCircle2, ChevronLeft, Info, Plus, Minus, Settings2 } from 'lucide-react';
import ExerciseAnimation from './ExerciseAnimation';

interface ExerciseViewProps {
  completedIds: string[];
  onComplete: (id: string) => void;
  customDurations: Record<string, number>;
  onUpdateDuration: (id: string, seconds: number) => void;
}

const ExerciseView: React.FC<ExerciseViewProps> = ({ 
  completedIds, 
  onComplete, 
  customDurations, 
  onUpdateDuration 
}) => {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isEditingDuration, setIsEditingDuration] = useState(false);
  const timerRef = useRef<number | null>(null);

  const getCurrentDuration = (exId: string) => {
    return customDurations[exId] || EXERCISES.find(e => e.id === exId)?.durationSeconds || 60;
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (selectedExercise) onComplete(selectedExercise.id);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, selectedExercise, onComplete]);

  const startExercise = (ex: Exercise) => {
    setSelectedExercise(ex);
    const duration = getCurrentDuration(ex.id);
    setTimeLeft(duration);
    setIsActive(false);
    setIsEditingDuration(false);
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    if (selectedExercise) {
      const duration = getCurrentDuration(selectedExercise.id);
      setTimeLeft(duration);
    }
    setIsActive(false);
  };

  const adjustDuration = (delta: number) => {
    if (!selectedExercise) return;
    const current = getCurrentDuration(selectedExercise.id);
    const next = Math.max(10, Math.min(600, current + delta));
    onUpdateDuration(selectedExercise.id, next);
    if (!isActive) {
      setTimeLeft(next);
    }
  };

  if (selectedExercise) {
    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const maxDuration = getCurrentDuration(selectedExercise.id);

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => setSelectedExercise(null)}
            className="flex items-center text-slate-500 dark:text-slate-400 font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" /> Back to list
          </button>
          <button
            onClick={() => setIsEditingDuration(!isEditingDuration)}
            className={`p-2 rounded-xl transition-all ${
              isEditingDuration 
                ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }`}
            title="Adjust duration"
          >
            <Settings2 className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xl text-center flex flex-col items-center transition-colors">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">{selectedExercise.title}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{selectedExercise.description}</p>

          <div className="mb-8 relative flex items-center justify-center">
            <ExerciseAnimation id={selectedExercise.id} isActive={isActive} />
            
            <div className="absolute -inset-4">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  className="text-slate-100 dark:text-slate-800"
                  strokeWidth="6"
                  stroke="currentColor"
                  fill="transparent"
                  r="88"
                  cx="96"
                  cy="96"
                />
                <circle
                  className="text-indigo-500 transition-all duration-1000 ease-linear"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 88}
                  strokeDashoffset={2 * Math.PI * 88 * (1 - timeLeft / maxDuration)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="88"
                  cx="96"
                  cy="96"
                />
              </svg>
            </div>
          </div>

          {isEditingDuration ? (
            <div className="mb-8 flex flex-col items-center space-y-3 animate-in fade-in duration-200">
              <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">Adjust Duration</span>
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => adjustDuration(-10)}
                  className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-90 transition-all"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-slate-800 dark:text-slate-100 tabular-nums">
                    {formatTime(maxDuration)}
                  </span>
                </div>
                <button 
                  onClick={() => adjustDuration(10)}
                  className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-90 transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-8">
              <span className="text-4xl font-black text-slate-800 dark:text-slate-100 tabular-nums">
                {formatTime(timeLeft)}
              </span>
            </div>
          )}

          <div className="flex justify-center gap-4">
            <button 
              onClick={resetTimer}
              className="p-4 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            <button 
              onClick={toggleTimer}
              disabled={isEditingDuration && !isActive}
              className={`p-6 rounded-full shadow-lg transition-all transform active:scale-95 ${
                isActive ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'
              } disabled:opacity-50`}
              aria-label={isActive ? "Pause exercise" : "Start exercise"}
            >
              {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-4">Instructions</h3>
          <ul className="space-y-4">
            {selectedExercise.instructions.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="flex-shrink-0 w-6 h-6 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </span>
                <span className="text-slate-600 dark:text-slate-400">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 transition-colors">Daily Exercises</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-6 transition-colors">Perform these movements twice daily. Move slowly and avoid straining.</p>
      
      <div className="grid gap-4">
        {EXERCISES.map((ex) => {
          const isDone = completedIds.includes(ex.id);
          const duration = getCurrentDuration(ex.id);
          return (
            <button
              key={ex.id}
              onClick={() => startExercise(ex)}
              className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${
                isDone 
                ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30' 
                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800'
              } shadow-sm group`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors ${
                  isDone ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'
                }`}>
                  <Timer className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className={`font-bold transition-colors ${isDone ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-200'}`}>{ex.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{Math.round(duration / 60)}m {duration % 60 > 0 ? `${duration % 60}s` : ''} session</p>
                </div>
              </div>
              {isDone ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-700" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 p-6 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30 transition-colors">
        <h3 className="font-bold text-amber-800 dark:text-amber-300 mb-2 flex items-center gap-2">
          <Info className="w-5 h-5" /> 
          Reminder
        </h3>
        <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">
          Do not force the movements. If your eye closes automatically when you smile (synkinesis), stop and relax. Smaller, controlled movements are better than large, forced ones.
        </p>
      </div>
    </div>
  );
};

export default ExerciseView;
