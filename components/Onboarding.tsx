
import React, { useState } from 'react';
import { UserProfile, Side } from '../types';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<UserProfile>>({
    name: '',
    diagnosisDate: new Date().toISOString().split('T')[0],
    affectedSide: Side.LEFT,
    onboarded: true
  });

  const nextStep = () => setStep(step + 1);

  if (step === 1) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-slate-950 z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500 transition-colors">
        <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center mb-8">
          <Sparkles className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100 mb-4">Mimic Health</h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 max-w-xs">Your compassionate companion for Bell's palsy recovery.</p>
        
        <div className="space-y-4 w-full max-w-xs">
          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl text-left border border-indigo-100 dark:border-indigo-800/50 flex gap-4">
            <ShieldCheck className="w-6 h-6 text-indigo-500 dark:text-indigo-400 shrink-0" />
            <p className="text-xs text-indigo-800 dark:text-indigo-200 leading-relaxed font-medium">
              Important: This app is a support tool and does not provide medical diagnosis. Always follow your doctor's prescriptions and advice.
            </p>
          </div>
          <button 
            onClick={nextStep}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white dark:bg-slate-950 z-50 p-8 animate-in slide-in-from-right duration-300 transition-colors overflow-y-auto">
      <div className="max-w-md mx-auto h-full flex flex-col justify-center py-10">
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-8">Tell us about yourself</h2>
        
        <div className="space-y-8">
          <div>
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Your Name</label>
            <input 
              type="text" 
              placeholder="Alex"
              className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-lg focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/40 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition-all dark:text-slate-100"
              value={data.name}
              onChange={e => setData({...data, name: e.target.value})}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">When were you diagnosed?</label>
            <input 
              type="date" 
              className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-lg outline-none dark:text-slate-100"
              value={data.diagnosisDate}
              onChange={e => setData({...data, diagnosisDate: e.target.value})}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Which side is affected?</label>
            <div className="grid grid-cols-2 gap-4">
              {[Side.LEFT, Side.RIGHT].map(side => (
                <button
                  key={side}
                  onClick={() => setData({...data, affectedSide: side})}
                  className={`p-4 rounded-2xl border-2 font-bold transition-all ${
                    data.affectedSide === side 
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-600 dark:border-indigo-500 text-indigo-700 dark:text-indigo-300' 
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {side}
                </button>
              ))}
            </div>
          </div>

          <button 
            disabled={!data.name}
            onClick={() => onComplete(data as UserProfile)}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            Create My Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
