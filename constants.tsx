
import React from 'react';
import { Exercise } from './types';
import { 
  Smile, 
  Eye, 
  Wind, 
  Sun, 
  HeartPulse, 
  ShieldAlert, 
  Info,
  Activity
} from 'lucide-react';

export const EXERCISES: Exercise[] = [
  {
    id: 'eye-closure',
    title: 'Gentle Eye Closure',
    description: 'Try to close both eyes gently and slowly.',
    durationSeconds: 60,
    instructions: [
      'Slowly attempt to close both eyes.',
      'Hold for 5 seconds.',
      'Gently open them back up.',
      'Repeat 10 times.'
    ]
  },
  {
    id: 'smile-lift',
    title: 'Corner Lift (Smile)',
    description: 'Practice lifting the corner of your mouth.',
    durationSeconds: 90,
    instructions: [
      'Try to lift the corner of your mouth on the affected side.',
      'Keep your eyes relaxed while doing this.',
      'Hold the contraction for 3 seconds.',
      'Relax completely before the next rep.'
    ]
  },
  {
    id: 'brow-raise',
    title: 'Eyebrow Lift',
    description: 'Attempt to lift your eyebrows to look surprised.',
    durationSeconds: 60,
    instructions: [
      'Gently raise both eyebrows.',
      'Focus on keeping the movement symmetrical.',
      'Lower slowly.',
      'Repeat 10-12 times.'
    ]
  },
  {
    id: 'pucker-lips',
    title: 'Lip Pucker',
    description: 'Push your lips together as if to whistle or kiss.',
    durationSeconds: 60,
    instructions: [
      'Push your lips forward.',
      'Try to keep the pucker centered.',
      'Hold for 5 seconds.',
      'Release and relax.'
    ]
  }
];

export const EDUCATION_CARDS = [
  {
    title: 'What is Bell\'s Palsy?',
    icon: <Info className="w-6 h-6 text-blue-500" />,
    content: 'Bell\'s palsy is a temporary weakness or paralysis of the facial muscles. It happens when the nerve that controls your facial muscles becomes inflamed, swollen, or compressed.'
  },
  {
    title: 'Eye Care Tips',
    icon: <Eye className="w-6 h-6 text-emerald-500" />,
    content: 'If you can\'t blink, use preservative-free artificial tears during the day and lubricating ointment at night. Wear a patch or tape your eye shut at night to prevent scratches.'
  },
  {
    title: 'Recovery Timeline',
    icon: <Activity className="w-6 h-6 text-purple-500" />,
    content: 'Most people start to see improvement within 2-3 weeks. A full recovery usually takes between 3 to 6 months. Consistency with gentle exercises is key!'
  },
  {
    title: 'When to call a doctor',
    icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
    content: 'Seek immediate care if you experience: sudden weakness on one side of the body, severe headache, confusion, or vision changes. These could be signs of a stroke.'
  }
];
