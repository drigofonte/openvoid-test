import express from 'express'
import cors from 'cors'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { randomUUID } from 'crypto'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_FILE = join(__dirname, 'data.json')

const app = express()
app.use(cors())
app.use(express.json())

function readData() {
  if (!existsSync(DATA_FILE)) {
    const defaultData = {
      pages: [
        {
          id: 'welcome',
          title: 'Welcome to NoteFlow',
          content: `# Welcome to NoteFlow\n\nThis is your Notion-style note app. Here's what you can do:\n\n## Features\n\n- **Markdown support** — write in markdown, see it rendered\n- **Slash commands** — type \`/\` to insert headings, code blocks, quotes, and more\n- **Sharing** — generate a read-only share link for any page\n- **Multiple pages** — use the sidebar to create and manage pages\n\n## Slash Commands\n\nType \`/\` anywhere in the editor to open the command palette:\n\n- \`/h1\` — Heading 1\n- \`/h2\` — Heading 2\n- \`/h3\` — Heading 3\n- \`/code\` — Code block\n- \`/quote\` — Blockquote\n- \`/bullet\` — Bullet list\n- \`/numbered\` — Numbered list\n- \`/divider\` — Horizontal rule\n\n## Tips\n\n> Use **bold**, *italic*, and \`inline code\` for emphasis.\n\nHappy writing! ✨`,
          shareId: null,
          shareEnabled: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ]
    }
    writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2))
    return defaultData
  }
  return JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
}

function writeData(data) {
  writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
}

// Get all pages (summary)
app.get('/api/pages', (req, res) => {
  const data = readData()
  const summary = data.pages.map(({ id, title, createdAt, updatedAt, shareEnabled, shareId }) => ({
    id, title, createdAt, updatedAt, shareEnabled, shareId
  }))
  res.json(summary)
})

// Get single page
app.get('/api/pages/:id', (req, res) => {
  const data = readData()
  const page = data.pages.find(p => p.id === req.params.id)
  if (!page) return res.status(404).json({ error: 'Page not found' })
  res.json(page)
})

// Create page
app.post('/api/pages', (req, res) => {
  const data = readData()
  const page = {
    id: randomUUID(),
    title: req.body.title || 'Untitled',
    content: req.body.content || '',
    shareId: null,
    shareEnabled: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  data.pages.push(page)
  writeData(data)
  res.status(201).json(page)
})

// Update page
app.patch('/api/pages/:id', (req, res) => {
  const data = readData()
  const idx = data.pages.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Page not found' })
  const allowed = ['title', 'content', 'shareEnabled']
  for (const key of allowed) {
    if (key in req.body) data.pages[idx][key] = req.body[key]
  }
  data.pages[idx].updatedAt = new Date().toISOString()
  writeData(data)
  res.json(data.pages[idx])
})

// Delete page
app.delete('/api/pages/:id', (req, res) => {
  const data = readData()
  const idx = data.pages.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Page not found' })
  data.pages.splice(idx, 1)
  writeData(data)
  res.json({ success: true })
})

// Enable sharing — generates a shareId
app.post('/api/pages/:id/share', (req, res) => {
  const data = readData()
  const idx = data.pages.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Page not found' })
  if (!data.pages[idx].shareId) {
    data.pages[idx].shareId = randomUUID()
  }
  data.pages[idx].shareEnabled = true
  data.pages[idx].updatedAt = new Date().toISOString()
  writeData(data)
  res.json(data.pages[idx])
})

// Disable sharing
app.delete('/api/pages/:id/share', (req, res) => {
  const data = readData()
  const idx = data.pages.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Page not found' })
  data.pages[idx].shareEnabled = false
  data.pages[idx].updatedAt = new Date().toISOString()
  writeData(data)
  res.json(data.pages[idx])
})

// Public share endpoint — by shareId
app.get('/api/share/:shareId', (req, res) => {
  const data = readData()
  const page = data.pages.find(p => p.shareId === req.params.shareId && p.shareEnabled)
  if (!page) return res.status(404).json({ error: 'Share link not found or disabled' })
  res.json({ title: page.title, content: page.content })
})

app.listen(3001, '0.0.0.0', () => {
  console.log('API server running on port 3001')
})
