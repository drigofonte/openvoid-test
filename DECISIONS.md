# Project: TableApp

A polished team directory / data table app with search, sort, filter, CRUD, and CSV export.

## Tech Stack
- Frontend: React 18 + Vite 5 + TypeScript + Tailwind CSS 3
- No backend — data lives in React state (in-memory, preloaded with 20 sample contacts)

## Architecture
- Single-page app with no routing needed
- `App.tsx` — root, owns all state (contacts, search, filters, modal state)
- `DataTable.tsx` — sortable, paginated table (10 rows/page) with inline edit/delete
- `ContactForm.tsx` — add/edit form with validation (React Hook Form-free, manual)
- `Modal.tsx` — reusable overlay wrapper
- `utils/data.ts` — seed data + CSV export helper

## Decisions
- In-memory state chosen over localStorage/SQLite because data doesn't need to persist across sessions for a demo/starter app. Can be swapped out trivially.
- Manual form validation instead of React Hook Form to keep dependencies minimal.
- Pagination at 10 rows to keep the table readable without virtualization.

## Built So Far
- Main table view with avatar initials, status badges, department chips — complete
- Column sorting (click header to cycle asc/desc/none) — complete
- Search bar (filters across name, email, role, location, department) — complete
- Department + status dropdown filters — complete
- Add contact modal with form validation — complete
- Edit contact modal — complete
- Delete with inline confirmation — complete
- CSV export of current filtered view — complete
- Summary stats cards (total, active, departments) — complete
- Pagination — complete
