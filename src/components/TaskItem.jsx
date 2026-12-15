import React, { useState, useRef, useEffect } from 'react';
import { Check, Trash2, Edit3, Calendar, Clock, X, CheckCheck } from 'lucide-react';

export const TaskItem = ({
  task,
  onToggleComplete,
  onDeleteTask,
  onEditTask
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority || 'medium');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSaveEdit = (e) => {
    if (e) e.preventDefault();
    if (editText.trim()) {
      onEditTask(task.id, {
        text: editText.trim(),
        priority: editPriority
      });
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setEditPriority(task.priority || 'medium');
      setIsEditing(false);
    }
  };

  // Due date check
  const isOverdue =
    task.dueDate &&
    !task.completed &&
    new Date(task.dueDate).setHours(23, 59, 59, 999) < Date.now();

  const priorityConfig = {
    low: {
      label: 'Low',
      badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
    },
    medium: {
      label: 'Medium',
      badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
    },
    high: {
      label: 'High',
      badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800/60'
    }
  };

  const currentPriority = priorityConfig[task.priority] || priorityConfig.medium;

  return (
    <div
      className={`group relative rounded-2xl p-3.5 sm:p-4 mb-2.5 transition-all duration-200 border ${
        task.completed
          ? 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/50 opacity-80'
          : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-slate-700'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox Button */}
        <button
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-200 shrink-0 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
            task.completed
              ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-500/30 animate-check'
              : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-800/50'
          }`}
        >
          {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        {/* Task Content / Edit Field */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <input
                ref={inputRef}
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-indigo-400 dark:border-indigo-500 rounded-lg px-2.5 py-1.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] text-slate-400">Priority:</span>
                  {(['low', 'medium', 'high']).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEditPriority(lvl)}
                      className={`text-[11px] capitalize px-2 py-0.5 rounded border ${
                        editPriority === lvl
                          ? 'bg-indigo-600 text-white font-semibold border-indigo-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleSaveEdit}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Save
                  </button>
                  <button
                    onClick={() => {
                      setEditText(task.text);
                      setIsEditing(false);
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div
                onDoubleClick={() => setIsEditing(true)}
                className={`text-sm sm:text-base font-normal leading-relaxed break-words cursor-pointer select-text transition-all ${
                  task.completed
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
                title="Double click to edit"
              >
                {task.text}
              </div>

              {/* Task Metadata: Priority, Category, Due Date */}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {/* Priority Badge */}
                <span
                  className={`inline-flex items-center text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full border ${currentPriority.badgeClass}`}
                >
                  {currentPriority.label}
                </span>

                {/* Category Badge */}
                {task.category && (
                  <span className="text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700/60">
                    {task.category}
                  </span>
                )}

                {/* Due Date Indicator */}
                {task.dueDate && (
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                      isOverdue
                        ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/60 animate-pulse-subtle'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border-slate-200/60 dark:border-slate-700/60'
                    }`}
                  >
                    <Calendar className="w-3 h-3" />
                    {isOverdue ? 'Overdue: ' : 'Due: '}
                    {new Date(task.dueDate + 'T00:00:00').toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {!isEditing && (
          <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              aria-label="Edit task"
              className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Edit task"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDeleteTask(task.id)}
              aria-label="Delete task"
              className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
