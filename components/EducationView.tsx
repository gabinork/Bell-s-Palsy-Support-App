
import React, { useState } from 'react';
import { EDUCATION_CARDS } from '../constants';
import { Search, ChevronRight, HelpCircle, MessageSquare } from 'lucide-react';
import { getRecoveryAdvice } from '../services/geminiService';

const EducationView: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setIsAsking(true);
    const answer = await getRecoveryAdvice(question);
    setAiAnswer(answer);
    setIsAsking(false);
  };

  return (
    <div className="space-y-8 pb-10">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Knowledge Hub</h2>
        <p className="text-slate-500 dark:text-slate-400">Empower your recovery with facts and expert-guided care tips.</p>

        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search symptoms, eye care..."
            className="w-full p-4 pl-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/40 focus:border-indigo-400 outline-none transition-all dark:text-slate-100"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-500" />
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="bg-indigo-600 dark:bg-indigo-700 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-white/20 rounded-xl">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg">Recovery Assistant</h3>
        </div>
        <p className="text-indigo-100 text-sm mb-4 leading-relaxed">
          Ask any question about your recovery, symptoms, or daily care routines.
        </p>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="How to tape my eye at night?"
            className="flex-1 p-3 bg-white/10 border border-white/20 rounded-xl text-sm placeholder:text-indigo-200 focus:bg-white/20 outline-none transition-all"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <button 
            onClick={handleAsk}
            disabled={isAsking}
            className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors disabled:opacity-50"
          >
            {isAsking ? '...' : 'Ask'}
          </button>
        </div>

        {aiAnswer && (
          <div className="mt-6 p-5 bg-white dark:bg-slate-800 rounded-2xl text-slate-800 dark:text-slate-100 animate-in fade-in duration-300 shadow-inner">
            <div className="flex items-start gap-3 mb-2">
              <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-sm font-medium leading-relaxed">{aiAnswer}</p>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-widest mt-4">Note: Consult your physician for medical advice.</p>
          </div>
        )}
      </section>

      <section className="grid gap-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg px-1">Essential Learning</h3>
        {EDUCATION_CARDS.map((card, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3 group hover:border-indigo-100 dark:hover:border-indigo-800 transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200">{card.title}</h4>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {card.content}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-emerald-50 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-3 flex items-center gap-2">
          <ChevronRight className="w-5 h-5" /> Recommended FAQ
        </h4>
        <div className="space-y-4">
          <details className="group">
            <summary className="list-none font-bold text-emerald-700 dark:text-emerald-400 text-sm cursor-pointer flex justify-between items-center outline-none">
              Can Bell's palsy happen twice?
              <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="text-sm text-emerald-600/80 dark:text-emerald-500/80 mt-2 pl-2 border-l-2 border-emerald-200 dark:border-emerald-800">
              It is possible, though rare. About 7-12% of people experience a recurrence. Managing stress and staying healthy can help lower risk.
            </p>
          </details>
          <details className="group">
            <summary className="list-none font-bold text-emerald-700 dark:text-emerald-400 text-sm cursor-pointer flex justify-between items-center outline-none">
              Should I use ice or heat?
              <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="text-sm text-emerald-600/80 dark:text-emerald-500/80 mt-2 pl-2 border-l-2 border-emerald-200 dark:border-emerald-800">
              Warm compresses are generally recommended to ease discomfort and improve circulation. Check with your doctor before using either.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
};

export default EducationView;
