# TaskFlow — Modern React To-Do List App

A clean, modern, and responsive To-Do List web application built with **React 19**, **Vite 6**, **Tailwind CSS**, and **Lucide React**. TaskFlow helps you organize daily tasks with priorities, categories, due dates, instant search, sorting, progress tracking, dark/light mode, and automatic `localStorage` persistence.

---

## Features

### Task Management
- **Create Tasks**: Quickly add tasks via the input bar (`Enter` to submit) with empty-input validation.
- **Task Options**: Expandable options panel in `TaskInput` to assign:
  - **Priority**: `low`, `medium` (default), or `high`
  - **Category**: `General` (default), `Work`, `Personal`, `Shopping`, or `Health`
  - **Due Date**: Optional calendar date picker with automatic overdue highlighting
- **Inline Editing**: Double-click a task's text or click the edit icon to update its text and priority inline (`Enter` to save, `Esc` to cancel).
- **Complete & Delete**: Toggle task completion with a bounce-animated circular checkbox and strikethrough text, delete individual tasks, or remove all completed tasks at once with **Clear completed**.

### Filtering, Search & Sorting
- **Status Filters**: Switch between **All**, **Active**, and **Completed** views with live item counts on each tab.
- **Live Search**: Filter tasks in real time by task text or category name, with a quick clear button.
- **Sorting**: Sort the task list by:
  - `Newest First` (`date-newest`)
  - `Oldest First` (`date-oldest`)
  - `Priority (High to Low)` (`priority-high`)
  - `A-Z` (`alphabetical`)

### Progress & UX Polish
- **Progress Tracker**: Visual gradient progress bar showing completion percentage, completed/total counts, and dynamic motivational messages.
- **Completion Celebration**: Fires a `canvas-confetti` burst when every task in your list is marked completed.
- **Dark & Light Mode**: Theme toggle in the header that respects your OS preference (`prefers-color-scheme: dark`) on first visit and persists your choice.
- **Local Storage Persistence**: Tasks and theme preferences are automatically saved in the browser's `localStorage`, with starter tasks preloaded on first launch.
- **Mobile-Friendly Design**: Responsive layout, touch-friendly controls, custom scrollbars, and smooth Tailwind transitions.

---

## Tech Stack

| Technology | Version / Package | Purpose |
| :--- | :--- | :--- |
| **React** | `^19.0.0` | Component-based UI and state management |
| **Vite** | `^6.2.0` | Fast development server and production bundler |
| **Tailwind CSS** | `^3.4.17` | Utility-first styling, responsive layout, and dark mode (`class`) |
| **Lucide React** | `^1.16.0` | Crisp UI icons |
| **canvas-confetti** | `^1.9.4` | Confetti animation when all tasks are completed |
| **PostCSS & Autoprefixer** | `^8.4.49` / `^10.4.20` | CSS processing and vendor prefixing |

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended; tested with Node `v24.16.0`)
- **npm** (tested with npm `11.13.0`)

### Installation

1. Navigate to the project directory:
   ```bash
   cd "react to do app"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the Vite development server:
```bash
npm run dev
```
The app will be served at `http://localhost:5173/` (configured in `vite.config.js`).

### Building for Production

Create an optimized production build in `dist/`:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## Available Scripts

Defined in `package.json`:

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `vite` | Starts the local development server on port `5173` |
| `build` | `vite build` | Bundles the application for production into `dist/` |
| `preview` | `vite preview` | Serves the production build locally for testing |

---

## Project Structure

```text
react to do app/
├── index.html                  # HTML entry point, viewport meta tags, and Inter Google Font
├── package.json                # Project metadata, dependencies, and npm scripts
├── postcss.config.js           # PostCSS plugins (tailwindcss, autoprefixer)
├── tailwind.config.js          # Tailwind config (class dark mode, Inter font, custom animations & shadows)
├── vite.config.js              # Vite configuration (React plugin, port 5173)
└── src/
    ├── main.jsx                # React DOM root mount
    ├── App.jsx                 # Root state (tasks, theme, filter, search, sort) & layout
    ├── index.css               # Tailwind directives, custom scrollbar, glass-panel, and checkBounce animation
    ├── utils/
    │   └── storage.js          # localStorage helpers and initial starter tasks
    └── components/
        ├── Header.jsx          # App title, current date, completion summary, and theme toggle
        ├── TaskInput.jsx       # New task form with expandable priority, category, and due date options
        ├── TaskStats.jsx       # Progress bar, motivational message, and Clear completed button
        ├── TaskFilter.jsx      # Search input, sort dropdown, and All / Active / Completed tabs
        └── TaskItem.jsx        # Task card with checkbox, inline editor, badges, overdue alert, and delete
```

---

## Data Model & Local Storage

### Storage Keys (`src/utils/storage.js`)
- **`taskflow_tasks_v1`**: Stores the JSON array of task objects. If absent or invalid, the app falls back to `INITIAL_TASKS` (3 sample onboarding tasks).
- **`taskflow_theme`**: Stores `'light'` or `'dark'`. Defaults to the browser's `prefers-color-scheme` media query if unset.

### Task Object Schema
```json
{
  "id": "task_1700000000000_abc12",
  "text": "Example task description",
  "completed": false,
  "priority": "medium",
  "category": "General",
  "dueDate": "2026-12-20",
  "createdAt": "2026-12-13T05:25:00.000Z"
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier generated on creation |
| `text` | `string` | Task title/description |
| `completed` | `boolean` | Completion state |
| `priority` | `'low' \| 'medium' \| 'high'` | Priority badge level |
| `category` | `string` | Category label (`General`, `Work`, `Personal`, `Shopping`, `Health`, or starter category) |
| `dueDate` | `string` | Optional `YYYY-MM-DD` due date string (or `""`) |
| `createdAt` | `string` | ISO-8601 timestamp used for sorting |

---

## Keyboard Shortcuts & Tips
- **Add Task**: Press `Enter` in the main input field.
- **Edit Task**: Double-click any task text (or click the edit button).
- **Save / Cancel Edit**: Press `Enter` to save changes or `Esc` to discard them.
