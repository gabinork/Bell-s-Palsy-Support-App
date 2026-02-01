
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ExerciseView from './components/ExerciseView';
import TrackerView from './components/TrackerView';
import EducationView from './components/EducationView';
import ProfileView from './components/ProfileView';
import Onboarding from './components/Onboarding';
import { AppState, UserProfile, SymptomLog, DailyCare } from './types';

const STORAGE_KEY = 'mimic_health_v1_state';

const initialDailyCare: DailyCare = {
  eyeDropsMorning: false,
  eyeDropsNoon: false,
  eyeDropsNight: false,
  medication: false,
  tapedEye: false
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    return {
      profile: parsed?.profile || null,
      logs: parsed?.logs || [],
      completedExercisesToday: parsed?.completedExercisesToday || [],
      dailyCare: parsed?.dailyCare || initialDailyCare,
      theme: parsed?.theme || 'light',
      customDurations: parsed?.customDurations || {}
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    // Update the HTML class for Tailwind dark mode
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  // Reset daily exercises and checklist if it's a new day
  useEffect(() => {
    const lastCheck = localStorage.getItem('last_exercise_reset');
    const today = new Date().toDateString();
    
    if (lastCheck !== today) {
      setState(prev => ({ 
        ...prev, 
        completedExercisesToday: [],
        dailyCare: initialDailyCare
      }));
      localStorage.setItem('last_exercise_reset', today);
    }
  }, []);

  const handleOnboarding = (profile: UserProfile) => {
    setState(prev => ({ ...prev, profile }));
  };

  const handleExerciseComplete = (id: string) => {
    setState(prev => ({
      ...prev,
      completedExercisesToday: prev.completedExercisesToday.includes(id) 
        ? prev.completedExercisesToday 
        : [...prev.completedExercisesToday, id]
    }));
  };

  const handleUpdateDuration = (id: string, seconds: number) => {
    setState(prev => ({
      ...prev,
      customDurations: {
        ...prev.customDurations,
        [id]: seconds
      }
    }));
  };

  const handleAddLog = (newLog: Omit<SymptomLog, 'id'>) => {
    const logWithId: SymptomLog = {
      ...newLog,
      id: Date.now().toString()
    };
    setState(prev => ({
      ...prev,
      logs: [logWithId, ...prev.logs]
    }));
  };

  const handleCareToggle = (key: keyof DailyCare) => {
    setState(prev => ({
      ...prev,
      dailyCare: {
        ...prev.dailyCare,
        [key]: !prev.dailyCare[key]
      }
    }));
  };

  const handleProfileUpdate = (profile: UserProfile) => {
    setState(prev => ({ ...prev, profile }));
  };

  const toggleTheme = () => {
    setState(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const setTheme = (theme: 'light' | 'dark') => {
    setState(prev => ({ ...prev, theme }));
  };

  if (!state.profile?.onboarded) {
    return (
      <div className={state.theme === 'dark' ? 'dark' : ''}>
        <Onboarding onComplete={handleOnboarding} />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} onNavigate={setActiveTab} onCareToggle={handleCareToggle} />;
      case 'exercises':
        return (
          <ExerciseView 
            completedIds={state.completedExercisesToday} 
            onComplete={handleExerciseComplete}
            customDurations={state.customDurations}
            onUpdateDuration={handleUpdateDuration}
          />
        );
      case 'tracker':
        return <TrackerView logs={state.logs} onAddLog={handleAddLog} />;
      case 'education':
        return <EducationView />;
      case 'profile':
        return (
          <ProfileView 
            profile={state.profile} 
            onUpdate={handleProfileUpdate} 
            theme={state.theme}
            setTheme={setTheme}
          />
        );
      default:
        return <Dashboard state={state} onNavigate={setActiveTab} onCareToggle={handleCareToggle} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} theme={state.theme} toggleTheme={toggleTheme}>
      <div className="animate-in fade-in duration-500">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
