
import React, { useState } from 'react';
import { SymptomLog } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, ChevronDown, Camera, Check, Smile, Eye, Activity, Save, ClipboardList } from 'lucide-react';
import { analyzeFaceImage } from '../services/geminiService';

interface TrackerViewProps {
  logs: SymptomLog[];
  onAddLog: (log: Omit<SymptomLog, 'id'>) => void;
}

const TrackerView: React.FC<TrackerViewProps> = ({ logs, onAddLog }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLog, setNewLog] = useState({
    date: new Date().toISOString().split('T')[0],
    smileScore: 5,
    eyeClosureScore: 5,
    painLevel: 0,
    movementScore: 5,
    notes: '',
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog(newLog);
    setShowAddForm(false);
    setNewLog({
      date: new Date().toISOString().split('T')[0],
      smileScore: 5,
      eyeClosureScore: 5,
      painLevel: 0,
      movementScore: 5,
      notes: '',
    });
    setAiAnalysis(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(',')[1];
      const analysis = await analyzeFaceImage(base64);
      setAiAnalysis(analysis || "Analysis completed.");
      setIsAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const chartData = logs.slice().reverse().map(log => ({
    date: new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    smile: log.smileScore,
    eye: log.eyeClosureScore,
    movement: log.movementScore,
  }));

  const isDarkMode = document.documentElement.classList.contains('dark');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 transition-colors">Progress Tracker</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 dark:bg-indigo-500 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors"
        >
          {showAddForm ? <ChevronDown className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-900/40 shadow-md animate-in slide-in-from-top-4 duration-300 space-y-6 transition-colors">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-500" /> New Recovery Entry
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Date</label>
                <input 
                  type="date" 
                  value={newLog.date}
                  onChange={e => setNewLog({...newLog, date: e.target.value})}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg text-sm dark:text-slate-100 outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Pain Level (0-10)</label>
                <input 
                  type="number" min="0" max="10"
                  value={newLog.painLevel}
                  onChange={e => setNewLog({...newLog, painLevel: parseInt(e.target.value)})}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg text-sm dark:text-slate-100 outline-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">
                  <span>Smile Symmetry</span>
                  <span className="text-indigo-600 dark:text-indigo-400">{newLog.smileScore}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" 
                  value={newLog.smileScore}
                  onChange={e => setNewLog({...newLog, smileScore: parseInt(e.target.value)})}
                  className="w-full accent-indigo-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">
                  <span>Eye Closure</span>
                  <span className="text-indigo-600 dark:text-indigo-400">{newLog.eyeClosureScore}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" 
                  value={newLog.eyeClosureScore}
                  onChange={e => setNewLog({...newLog, eyeClosureScore: parseInt(e.target.value)})}
                  className="w-full accent-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Recovery Notes</label>
              <textarea 
                placeholder="How do you feel today? Any new movements?"
                className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-sm h-24 resize-none dark:text-slate-100 outline-none"
                value={newLog.notes}
                onChange={e => setNewLog({...newLog, notes: e.target.value})}
              />
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl transition-colors">
               <label className="flex flex-col items-center justify-center cursor-pointer gap-2">
                  <Camera className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">AI Symmetry Analysis (Optional)</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
               </label>
            </div>

            {isAnalyzing && (
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-xl animate-pulse text-xs text-center">
                AI is analyzing your photo for symmetry...
              </div>
            )}

            {aiAnalysis && (
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs italic leading-relaxed border border-indigo-100 dark:border-indigo-900/40">
                <strong>AI Analysis:</strong> {aiAnalysis}
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" /> Save Daily Entry
            </button>
          </div>
        </form>
      )}

      {logs.length > 0 ? (
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm h-64 transition-colors">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-500" /> Recovery Trends
            </h3>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tick={{fontSize: 10, fill: isDarkMode ? '#94a3b8' : '#64748b'}} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 10]} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', 
                    backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                    color: isDarkMode ? '#f8fafc' : '#1e293b'
                  }}
                  itemStyle={{ fontSize: '12px' }}
                  labelStyle={{ fontWeight: 'bold', marginBottom: '4px', color: isDarkMode ? '#f8fafc' : '#1e293b' }}
                />
                <Line type="monotone" dataKey="smile" stroke="#6366f1" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                <Line type="monotone" dataKey="eye" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Smile
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Eye Closure
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg px-1">Past Entries</h3>
            {logs.map((log) => (
              <div key={log.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3 transition-colors">
                <div className="flex justify-between items-center border-b pb-3 border-slate-50 dark:border-slate-800">
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {new Date(log.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                  </span>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-[10px] font-bold uppercase tracking-tight">Pain: {log.painLevel}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                    <Smile className="w-4 h-4 text-indigo-500 mx-auto mb-1" />
                    <div className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 uppercase">Smile</div>
                    <div className="font-black text-indigo-900 dark:text-indigo-100">{log.smileScore}</div>
                  </div>
                  <div className="text-center p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <Eye className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                    <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">Eye</div>
                    <div className="font-black text-emerald-900 dark:text-emerald-100">{log.eyeClosureScore}</div>
                  </div>
                  <div className="text-center p-2 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                    <Activity className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                    <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300 uppercase">Overall</div>
                    <div className="font-black text-amber-900 dark:text-amber-100">{log.movementScore}</div>
                  </div>
                </div>
                {log.notes && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed pt-2">
                    "{log.notes}"
                  </p>
                )}
              </div>
            ))}
          </section>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center px-6">
          <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-4 text-indigo-400 dark:text-indigo-500">
            <ClipboardList className="w-10 h-10" />
          </div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Start Your Log</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Track your daily progress to see how far you've come over the weeks.</p>
        </div>
      )}
    </div>
  );
};

export default TrackerView;
