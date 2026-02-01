
import React, { useState, useEffect } from 'react';
import { AppState, DailyCare } from '../types';
import { getDailyEncouragement } from '../services/geminiService';
import { Sparkles, ArrowRight, Star, Droplets, Pill, EyeOff, Wind, CheckCircle2 } from 'lucide-react';
import { EXERCISES } from '../constants';
import RelaxationTool from './RelaxationTool';

interface DashboardProps {
  state: AppState;
  onNavigate: (tab: string) => void;
  onCareToggle: (key: keyof DailyCare) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onNavigate, onCareToggle }) => {
  const [encouragement, setEncouragement] = useState<string>("Welcome back! Let's work on your recovery today.");
  const [loadingAI, setLoadingAI] = useState(false);
  const [showRelax, setShowRelax] = useState(false);

  useEffect(() => {
    if (state.profile) {
      setLoadingAI(true);
      getDailyEncouragement(state.profile, state.logs)
        .then(msg => setEncouragement(msg || "Focus on the progress you've made. Every day counts."))
        .finally(() => setLoadingAI(false));
    }
  }, [state.profile, state.logs]);

  const progressPercentage = Math.round((state.completedExercisesToday.length / EXERCISES.length) * 100);

  const checklistItems: { key: keyof DailyCare; label: string; icon: React.ReactNode }[] = [
    { key: 'eyeDropsMorning', label: 'AM Eye Drops', icon: <Droplets className="w-4 h-4" /> },
    { key: 'eyeDropsNoon', label: 'Noon Eye Drops', icon: <Droplets className="w-4 h-4" /> },
    { key: 'eyeDropsNight', label: 'PM Eye Drops', icon: <Droplets className="w-4 h-4" /> },
    { key: 'medication', label: 'Medication', icon: <Pill className="w-4 h-4" /> },
    { key: 'tapedEye', label: 'Night Eye Tape', icon: <EyeOff className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* AI Message Card */}
      <section className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 dark:shadow-none relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Star className="w-24 h-24" />
        </div>
        <h2 className="text-indigo-100 font-semibold text-sm uppercase tracking-widest mb-2">Recovery Companion</h2>
        {loadingAI ? (
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-white/20 rounded w-3/4"></div>
            <div className="h-4 bg-white/20 rounded w-1/2"></div>
          </div>
        ) : (
          <p className="text-xl font-medium leading-relaxed italic">"{encouragement}"</p>
        )}
      </section>

      {/* Progress & Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-1">Exercises</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{state.completedExercisesToday.length} of {EXERCISES.length} done</p>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mb-2 overflow-hidden">
            <div 
              className="bg-indigo-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <button 
            onClick={() => onNavigate('exercises')}
            className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1 hover:underline"
          >
            Start Now <ArrowRight className="w-3 h-3" />
          </button>
        </section>

        <section 
          onClick={() => setShowRelax(true)}
          className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-4 border border-emerald-100 dark:border-emerald-900/30 shadow-sm cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors flex flex-col items-center justify-center text-center group"
        >
          <div className="p-2 bg-white dark:bg-slate-800 rounded-xl text-emerald-500 mb-2 group-hover:scale-110 transition-transform">
            <Wind className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-emerald-800 dark:text-emerald-300 text-xs">Relaxation Moment</h3>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">Short breathing exercise</p>
        </section>
      </div>

      {/* Care Checklist */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-indigo-500" /> Daily Care Checklist
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {checklistItems.map((item) => (
            <button
              key={item.key}
              onClick={() => onCareToggle(item.key)}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                state.dailyCare[item.key] 
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300' 
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-50 dark:border-slate-800/50 text-slate-500 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${state.dailyCare[item.key] ? 'bg-indigo-200 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300' : 'bg-white dark:bg-slate-700 text-slate-400 dark:text-slate-500'}`}>
                  {item.icon}
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                state.dailyCare[item.key] ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-700'
              }`}>
                {state.dailyCare[item.key] && <CheckCircle2 className="w-4 h-4" />}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Secondary Navigation Cards */}
      <section className="space-y-3">
        <button 
          onClick={() => onNavigate('tracker')}
          className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all shadow-sm group"
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-500 group-hover:scale-110 transition-transform">
              <Star className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Symmetry Tracking</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Record your facial movement</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
        </button>
      </section>

      {showRelax && <RelaxationTool onClose={() => setShowRelax(false)} />}
    </div>
  );
};

export default Dashboard;
