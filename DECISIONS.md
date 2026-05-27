# Project: Notions

A Notion-style note app with markdown rendering, slash commands, and per-page public sharing.

## Tech Stack
- Frontend: React 19 + Vite 8 + TypeScript + Tailwind CSS v4
- Backend: Express 5 (Node.js, ESM)
- Key libraries: react-markdown + remark-gfm (markdown rendering), react-router-dom v7 (routing)
- Data: pages.json flat file in project root (no database needed for single-user app)

## Architecture
- Two-process dev setup: Express API on port 3001, Vite on port 3000 (proxies /api → 3001)
- Pages stored in pages.json; Express handles CRUD + sharing toggle
- Sharing: each page can generate a unique shareToken; /shared/:token route shows read-only view
- Slash commands: triggered by typing `/` in the textarea editor, custom implementation (no library)
- Editor has two modes: raw textarea (edit) and ReactMarkdown render (preview)

## Decisions
- Chose flat JSON file over SQLite — single user, no concurrency needs, zero setup
- Slash menu implemented with a floating div + global keydown listener (no contenteditable for simplicity)
- Auto-save on 800ms debounce to avoid excessive API calls while typing
- Editor uses textarea + ReactMarkdown rather than a full rich-text library (like TipTap) to keep deps minimal and avoid complexity

## Built So Far
- Sidebar with page list, collapse, delete, shared indicator — complete
- Block editor with markdown preview toggle — complete
- Slash command menu (H1, H2, H3, bullet, numbered, quote, code block, divider, bold, italic) — complete
- Per-page sharing with public read-only link generation — complete
- Emoji icon picker per page — complete
- Auto-saving with visual indicator — complete
- Shared page route (/shared/:token) — complete
- Express REST API (GET/POST/PUT/DELETE pages, share toggle, shared page endpoint) — complete
