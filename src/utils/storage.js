const STORAGE_KEY = 'taskflow_tasks_v1';
const THEME_KEY = 'taskflow_theme';

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    text: 'Welcome to TaskFlow! 🎉 Tap the checkbox to complete this task',
    completed: true,
    priority: 'low',
    category: 'Getting Started',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    dueDate: ''
  },
  {
    id: 'task-2',
    text: 'Hover or tap on a task to edit or delete it ✏️',
    completed: false,
    priority: 'medium',
    category: 'Work',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  },
  {
    id: 'task-3',
    text: 'Try filtering tasks by Active, Completed, or searching above 🔍',
    completed: false,
    priority: 'high',
    category: 'Personal',
    createdAt: new Date().toISOString(),
    dueDate: ''
  }
];

export const loadTasksFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return INITIAL_TASKS;
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch (error) {
    console.error('Error reading tasks from localStorage:', error);
    return INITIAL_TASKS;
  }
};

export const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

export const loadThemePreference = () => {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) return savedTheme;
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  } catch {
    return 'light';
  }
};

export const saveThemePreference = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme preference:', error);
  }
};
