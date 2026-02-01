
export enum Side {
  LEFT = 'Left',
  RIGHT = 'Right',
  BOTH = 'Both'
}

export interface UserProfile {
  name: string;
  diagnosisDate: string;
  affectedSide: Side;
  onboarded: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  durationSeconds: number;
  instructions: string[];
  animationUrl?: string;
}

export interface SymptomLog {
  id: string;
  date: string;
  smileScore: number; // 1-10
  eyeClosureScore: number; // 1-10
  painLevel: number; // 0-10
  movementScore: number; // 1-10
  notes: string;
  photoUrl?: string;
}

export interface DailyCare {
  eyeDropsMorning: boolean;
  eyeDropsNoon: boolean;
  eyeDropsNight: boolean;
  medication: boolean;
  tapedEye: boolean;
}

export interface AppState {
  profile: UserProfile | null;
  logs: SymptomLog[];
  completedExercisesToday: string[];
  dailyCare: DailyCare;
  theme: 'light' | 'dark';
  customDurations: Record<string, number>;
}
