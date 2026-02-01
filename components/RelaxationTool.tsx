
import React, { useState, useEffect } from 'react';
import { X, Wind } from 'lucide-react';

interface RelaxationToolProps {
  onClose: () => void;
}

const RelaxationTool: React.FC<RelaxationToolProps> = ({ onClose }) => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Pause'>('Inhale');
  const [timer, setTimer] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          switch (phase) {
            case 'Inhale': setPhase('Hold'); return 4;
            case 'Hold': setPhase('Exhale'); return 4;
            case 'Exhale': setPhase('Pause'); return 4;
            case 'Pause': setPhase('Inhale'); return 4;
            default: return 4;
          }
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const circleScale = phase === 'Inhale' ? 'scale-150' : phase === 'Exhale' ? 'scale-100' : phase === 'Hold' ? 'scale-150' : 'scale-100';

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[40px] p-8 relative overflow-hidden shadow-2xl transition-colors">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center space-y-8 py-10">
          <div className="flex flex-col items-center">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl text-emerald-500 mb-4 transition-colors">
              <Wind className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Box Breathing</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Relax your face and mind</p>
          </div>

          <div className="relative flex items-center justify-center h-48">
            <div className={`absolute w-32 h-32 bg-emerald-100 dark:bg-emerald-900/30 rounded-full transition-transform duration-[4000ms] ease-linear ${circleScale}`}></div>
            <div className={`absolute w-24 h-24 bg-emerald-500/20 dark:bg-emerald-500/10 rounded-full transition-transform duration-[4000ms] ease-linear ${circleScale}`}></div>
            <div className="z-10 flex flex-col items-center">
              <span className="text-2xl font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest transition-colors">{phase}</span>
              <span className="text-4xl font-black text-emerald-800 dark:text-emerald-200 tabular-nums transition-colors">{timer}</span>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium leading-relaxed italic transition-colors">
              "Breathe slowly and try to keep your facial muscles loose and relaxed. Do not strain."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelaxationTool;
