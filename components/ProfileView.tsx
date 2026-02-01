
import React from 'react';
import { UserProfile, Side } from '../types';
import { User, Calendar, Scissors, LogOut, ChevronRight, ShieldCheck, Sun, Moon, Palette } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile | null;
  onUpdate: (profile: UserProfile) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, onUpdate, theme, setTheme }) => {
  if (!profile) return null;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col items-center py-6">
        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-black mb-4 shadow-xl border-4 border-white dark:border-slate-800">
          {profile.name.charAt(0)}
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{profile.name}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Recovery Path</p>
      </div>

      <section className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg px-1 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-500" /> Case Details
        </h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
          <div className="p-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Diagnosis Date</span>
            </div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{profile.diagnosisDate}</span>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scissors className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Affected Side</span>
            </div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{profile.affectedSide}</span>
          </div>
        </div>
      </section>

      {/* Theme Selection Section */}
      <section className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg px-1 flex items-center gap-2">
          <Palette className="w-5 h-5 text-indigo-500" /> Display Settings
        </h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 transition-colors">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Choose Theme</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setTheme('light')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                theme === 'light'
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500 text-indigo-700 dark:text-indigo-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-500 dark:text-slate-400'
              }`}
            >
              <Sun className={`w-6 h-6 ${theme === 'light' ? 'animate-pulse' : ''}`} />
              <span className="text-sm font-bold">Light Mode</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                theme === 'dark'
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500 text-indigo-700 dark:text-indigo-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-500 dark:text-slate-400'
              }`}
            >
              <Moon className={`w-6 h-6 ${theme === 'dark' ? 'animate-pulse' : ''}`} />
              <span className="text-sm font-bold">Dark Mode</span>
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg px-1 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-500" /> Privacy & Support
        </h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
          <button className="w-full p-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Privacy Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-700" />
          </button>
          <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-red-400 dark:text-red-500" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Logout</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-700" />
          </button>
        </div>
      </section>

      <div className="bg-slate-100 dark:bg-slate-900/50 p-6 rounded-2xl text-center transition-colors">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Version 1.0.4 - Mimic Health</p>
        <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">Data is stored locally on your device for maximum privacy.</p>
      </div>
    </div>
  );
};

export default ProfileView;
