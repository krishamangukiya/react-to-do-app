import React from 'react';
import { Trash2, Sparkles, CheckCircle } from 'lucide-react';

export const TaskStats = ({ total, completed, onClearCompleted }) => {
  if (total === 0) return null;

  const percentage = Math.round((completed / total) * 100);

  const getMotivationalMessage = () => {
    if (percentage === 100) return 'All tasks completed! Amazing work! 🎉';
    if (percentage >= 75) return 'Almost there, finish strong! 🔥';
    if (percentage >= 50) return 'Over halfway done, keep it up! ⚡';
    if (percentage > 0) return 'Good start, keep the momentum! 🚀';
    return "Let's accomplish some tasks today! 💪";
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 mb-5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-colors">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Progress</span>
          <span className="text-slate-400 font-normal">
            ({completed} of {total} completed)
          </span>
        </div>
        <span className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400">
          {percentage}%
        </span>
      </div>

      {/* Visual Progress Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700/60 mb-2">
        <div
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic truncate">
          {getMotivationalMessage()}
        </p>

        {completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 flex items-center gap-1 transition-colors px-2 py-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 shrink-0"
            title="Remove all completed tasks"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear completed</span>
          </button>
        )}
      </div>
    </div>
  );
};
