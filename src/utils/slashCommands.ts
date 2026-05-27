import type { SlashCommand } from '../types'

export const SLASH_COMMANDS: SlashCommand[] = [
  {
    id: 'h1',
    label: 'Heading 1',
    description: 'Large section heading',
    icon: 'H1',
    insert: '# ',
  },
  {
    id: 'h2',
    label: 'Heading 2',
    description: 'Medium section heading',
    icon: 'H2',
    insert: '## ',
  },
  {
    id: 'h3',
    label: 'Heading 3',
    description: 'Small section heading',
    icon: 'H3',
    insert: '### ',
  },
  {
    id: 'bold',
    label: 'Bold',
    description: 'Bold text',
    icon: 'B',
    insert: '**bold text**',
  },
  {
    id: 'italic',
    label: 'Italic',
    description: 'Italic text',
    icon: 'I',
    insert: '*italic text*',
  },
  {
    id: 'code',
    label: 'Code Block',
    description: 'Multi-line code block',
    icon: '<>',
    insert: '```\ncode here\n```',
  },
  {
    id: 'inline-code',
    label: 'Inline Code',
    description: 'Code inline',
    icon: '`',
    insert: '`code`',
  },
  {
    id: 'quote',
    label: 'Blockquote',
    description: 'Quoted text block',
    icon: '"',
    insert: '> ',
  },
  {
    id: 'bullet',
    label: 'Bullet List',
    description: 'Unordered list',
    icon: '•',
    insert: '- ',
  },
  {
    id: 'numbered',
    label: 'Numbered List',
    description: 'Ordered list',
    icon: '1.',
    insert: '1. ',
  },
  {
    id: 'divider',
    label: 'Divider',
    description: 'Horizontal separator',
    icon: '—',
    insert: '\n---\n',
  },
  {
    id: 'table',
    label: 'Table',
    description: 'Simple table',
    icon: '⊞',
    insert: '| Column 1 | Column 2 | Column 3 |\n|----------|----------|----------|\n| Cell 1   | Cell 2   | Cell 3   |',
  },
  {
    id: 'link',
    label: 'Link',
    description: 'Hyperlink',
    icon: '🔗',
    insert: '[link text](https://example.com)',
  },
]

export function filterCommands(query: string): SlashCommand[] {
  const q = query.toLowerCase()
  return SLASH_COMMANDS.filter(
    cmd => cmd.label.toLowerCase().includes(q) || cmd.description.toLowerCase().includes(q)
  )
}
