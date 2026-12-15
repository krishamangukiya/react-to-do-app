import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, ClipboardList, CheckSquare, SearchX } from 'lucide-react';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskFilter } from './components/TaskFilter';
import { TaskStats } from './components/TaskStats';
import { TaskItem } from './components/TaskItem';
import {
  loadTasksFromStorage,
  saveTasksToStorage,
  loadThemePreference,
  saveThemePreference
} from './utils/storage';

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasksFromStorage());
  const [theme, setTheme] = useState(() => loadThemePreference());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-newest');

  // Sync theme changes with DOM and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  // Sync tasks changes to localStorage
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAddTask = ({ text, priority, category, dueDate }) => {
    const newTask = {
      id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      text,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleComplete = (taskId) => {
    setTasks((prevTasks) => {
      const updated = prevTasks.map((task) => {
        if (task.id === taskId) {
          const nextCompleted = !task.completed;
          return { ...task, completed: nextCompleted };
        }
        return task;
      });

      // Check if all tasks are now completed
      const total = updated.length;
      const completedCount = updated.filter((t) => t.completed).length;
      if (total > 0 && completedCount === total) {
        // Confetti blast!
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      return updated;
    });
  };

  const handleEditTask = (taskId, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, ...updatedFields } : task))
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // Filter and sort tasks
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by tab
    if (filter === 'active') {
      result = result.filter((task) => !task.completed);
    } else if (filter === 'completed') {
      result = result.filter((task) => task.completed);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (task) =>
          task.text.toLowerCase().includes(q) ||
          (task.category && task.category.toLowerCase().includes(q))
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'date-newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'date-oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === 'priority-high') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority] || 2) - (priorityOrder[a.priority] || 2);
      }
      if (sortBy === 'alphabetical') {
        return a.text.localeCompare(b.text);
      }
      return 0;
    });

    return result;
  }, [tasks, filter, searchQuery, sortBy]);

  // Counts for tabs
  const counts = useMemo(() => {
    return {
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length
    };
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100/50 to-slate-200/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300 py-6 sm:py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          totalTasks={counts.all}
          completedTasks={counts.completed}
        />

        {/* Task Input Form */}
        <TaskInput onAddTask={handleAddTask} />

        {/* Stats & Progress */}
        <TaskStats
          total={counts.all}
          completed={counts.completed}
          onClearCompleted={handleClearCompleted}
        />

        {/* Filters & Search */}
        <TaskFilter
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          counts={counts}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Task List */}
        <main className="space-y-1">
          {filteredAndSortedTasks.length > 0 ? (
            filteredAndSortedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            ))
          ) : (
            /* Empty State */
            <div className="bg-white/60 dark:bg-slate-900/60 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-8 sm:p-12 text-center my-4 animate-fade-in">
              <div className="w-14 h-14 mx-auto mb-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-500">
                {searchQuery ? (
                  <SearchX className="w-7 h-7" />
                ) : filter === 'completed' ? (
                  <CheckSquare className="w-7 h-7" />
                ) : (
                  <ClipboardList className="w-7 h-7" />
                )}
              </div>
              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200 mb-1">
                {searchQuery
                  ? 'No matching tasks found'
                  : filter === 'active'
                  ? 'No active tasks!'
                  : filter === 'completed'
                  ? 'No completed tasks yet'
                  : 'Your task list is empty'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {searchQuery
                  ? `No tasks match "${searchQuery}". Try a different search keyword.`
                  : filter === 'active'
                  ? 'All your tasks are completed! Enjoy your day or add new ones.'
                  : filter === 'completed'
                  ? 'Tasks you check off will appear here.'
                  : 'Start your productive day by adding your first task above.'}
              </p>
            </div>
          )}
        </main>

        {/* Footer info */}
        <footer className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500 py-3 border-t border-slate-200/60 dark:border-slate-800/60">
          <p>
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300 font-semibold">Enter</kbd> to add • Double-click any task to edit
          </p>
        </footer>
      </div>
    </div>
  );
}
