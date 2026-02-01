
import React from 'react';

interface ExerciseAnimationProps { id: string; isActive: boolean; }

const ExerciseAnimation: React.FC<ExerciseAnimationProps> = ({ id, isActive }) => {
  const containerClasses = "w-40 h-40 flex items-center justify-center relative";
  const featureColor = "stroke-indigo-600 dark:stroke-indigo-400";
  const strokeWidth = 3;

  const renderAnimation = () => {
    switch (id) {
      case 'eye-closure':
        return (
          <svg viewBox="0 0 100 100" className="w-32 h-32">
            <path
              d={isActive ? "M 20 50 Q 35 50 50 50" : "M 20 50 Q 35 30 50 50"}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
            />
            <path
              d={isActive ? "M 60 50 Q 75 50 90 50" : "M 60 50 Q 75 30 90 50"}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
            />
          </svg>
        );
      case 'smile-lift':
        return (
          <svg viewBox="0 0 100 100" className="w-32 h-32">
            <path
              d={isActive ? "M 25 60 Q 50 85 75 60" : "M 25 65 Q 50 65 75 65"}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
            />
          </svg>
        );
      case 'brow-raise':
        return (
          <svg viewBox="0 0 100 100" className="w-32 h-32">
            <path
              d="M 20 40 Q 35 35 50 40"
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
              style={{ transform: isActive ? 'translateY(-15px)' : 'translateY(0)' }}
            />
            <path
              d="M 60 40 Q 75 35 90 40"
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
              style={{ transform: isActive ? 'translateY(-15px)' : 'translateY(0)' }}
            />
          </svg>
        );
      case 'pucker-lips':
        return (
          <svg viewBox="0 0 100 100" className="w-32 h-32">
            <ellipse
              cx="50" cy="50" rx={isActive ? "10" : "25"} ry={isActive ? "10" : "15"}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className={`${featureColor} transition-all duration-1000 ease-in-out`}
            />
          </svg>
        );
      default: return null;
    }
  };

  return (
    <div className={containerClasses}>
      <div className="absolute inset-0 bg-indigo-50 dark:bg-indigo-900/20 rounded-full opacity-50 scale-110"></div>
      <div className="relative z-10">
        {renderAnimation()}
      </div>
    </div>
  );
};

export default ExerciseAnimation;
