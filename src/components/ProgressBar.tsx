import React from 'react';

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue?: number;
  color?: 'yellow' | 'green' | 'orange';
}

export function ProgressBar({ label, value, maxValue = 10, color = 'green' }: ProgressBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  const getColorClass = () => {
    switch (color) {
      case 'yellow':
        return 'bg-yellow-400';
      case 'orange':
        return 'bg-orange-400';
      case 'green':
      default:
        return percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-400' : 'bg-orange-400';
    }
  };

  return (
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-medium text-gray-700 min-w-20">{label}</span>
      <div className="flex items-center space-x-3 flex-1 ml-4">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${getColorClass()}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <span className="text-sm font-bold text-gray-800 min-w-6 text-right">{Math.round(value * 10)}</span>
      </div>
    </div>
  );
}