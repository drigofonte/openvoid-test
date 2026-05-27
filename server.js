import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { randomUUID } from 'crypto';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;
const DATA_FILE = join(__dirname, 'pages.json');

app.use(cors());
app.use(express.json({ limit: '10mb' }));

function loadPages() {
  if (!existsSync(DATA_FILE)) {
    const defaultPages = [
      {
        id: randomUUID(),
        title: 'Welcome to Notions',
        icon: '👋',
        content: `# Welcome to Notions\n\nThis is your workspace. Start writing anything here.\n\n## Getting started\n\n- Click the **+** in the sidebar to create a new page\n- Type **/** anywhere in the editor to open the command menu\n- Use **markdown** syntax as you type — it renders live\n\n## Markdown support\n\nYou can use **bold**, *italic*, \`inline code\`, and more.\n\n> Blockquotes look like this.\n\n\`\`\`\ncode blocks too\n\`\`\`\n\n---\n\nHappy writing!`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isShared: false,
      },
    ];
    writeFileSync(DATA_FILE, JSON.stringify(defaultPages, null, 2));
    return defaultPages;
  }
  return JSON.parse(readFileSync(DATA_FILE, 'utf-8'));
}

function savePages(pages) {
  writeFileSync(DATA_FILE, JSON.stringify(pages, null, 2));
}

// Get all pages
app.get('/api/pages', (req, res) => {
  const pages = loadPages();
  res.json(pages);
});

// Get a single page by ID
app.get('/api/pages/:id', (req, res) => {
  const pages = loadPages();
  const page = pages.find(p => p.id === req.params.id);
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json(page);
});

// Get a shared page by share token (public)
app.get('/api/shared/:token', (req, res) => {
  const pages = loadPages();
  const page = pages.find(p => p.shareToken === req.params.token && p.isShared);
  if (!page) return res.status(404).json({ error: 'Shared page not found or sharing has been disabled' });
  // Return read-only view
  res.json({ id: page.id, title: page.title, icon: page.icon, content: page.content, updatedAt: page.updatedAt });
});

// Create a page
app.post('/api/pages', (req, res) => {
  const pages = loadPages();
  const newPage = {
    id: randomUUID(),
    title: req.body.title || 'Untitled',
    icon: req.body.icon || '📄',
    content: req.body.content || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isShared: false,
    parentId: req.body.parentId || null,
  };
  pages.push(newPage);
  savePages(pages);
  res.status(201).json(newPage);
});

// Update a page
app.put('/api/pages/:id', (req, res) => {
  const pages = loadPages();
  const idx = pages.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Page not found' });
  pages[idx] = { ...pages[idx], ...req.body, id: pages[idx].id, updatedAt: new Date().toISOString() };
  savePages(pages);
  res.json(pages[idx]);
});

// Toggle sharing for a page
app.post('/api/pages/:id/share', (req, res) => {
  const pages = loadPages();
  const idx = pages.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Page not found' });

  if (!pages[idx].isShared) {
    pages[idx].isShared = true;
    pages[idx].shareToken = pages[idx].shareToken || randomUUID().replace(/-/g, '');
  } else {
    pages[idx].isShared = false;
  }
  savePages(pages);
  res.json(pages[idx]);
});

// Delete a page
app.delete('/api/pages/:id', (req, res) => {
  let pages = loadPages();
  const idx = pages.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Page not found' });
  pages = pages.filter(p => p.id !== req.params.id && p.parentId !== req.params.id);
  savePages(pages);
  res.json({ success: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API server running on http://0.0.0.0:${PORT}`);
});
