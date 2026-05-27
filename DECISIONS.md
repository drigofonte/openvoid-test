# Project: Todo App

A clean, minimal todo app with filtering, inline editing, and persistent storage.

## Tech Stack
- Frontend: React + Vite + TypeScript + Tailwind CSS (v4 via @tailwindcss/vite)
- Data: localStorage (browser-native, no backend needed for a todo app)

## Architecture
- Single-page app — no routing needed
- `useTodos` hook handles all state and localStorage persistence
- Components: `AddTodo`, `TodoItem`, `FilterBar`
- Types in `src/types/index.ts`

## Decisions
- localStorage over a JSON file backend: todos are low-stakes, no server needed, keeps the stack minimal
- Tailwind v4 with the `@tailwindcss/vite` plugin (new API — no tailwind.config.js needed)

## Built So Far
- Add todos — complete
- Toggle complete/incomplete — complete
- Inline edit (double-click or edit button) — complete
- Delete todos — complete
- Filter: All / Active / Completed — complete
- Clear completed — complete
- Toggle all — complete
- Empty state — complete
- Persistent storage via localStorage — complete
