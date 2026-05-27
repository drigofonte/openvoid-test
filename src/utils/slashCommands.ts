import { SlashCommand } from '../types';

function insertAtCursor(content: string, cursorPos: number, insertText: string, slashStart: number): { content: string; cursor: number } {
  const before = content.slice(0, slashStart);
  const after = content.slice(cursorPos);
  const newContent = before + insertText + after;
  return { content: newContent, cursor: slashStart + insertText.length };
}

export const SLASH_COMMANDS: SlashCommand[] = [
  {
    id: 'h1',
    label: 'Heading 1',
    description: 'Large section heading',
    icon: 'H1',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      const newContent = before + '# ' + after;
      return { content: newContent, cursor: lineStart + 2 };
    },
  },
  {
    id: 'h2',
    label: 'Heading 2',
    description: 'Medium section heading',
    icon: 'H2',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      return { content: before + '## ' + after, cursor: lineStart + 3 };
    },
  },
  {
    id: 'h3',
    label: 'Heading 3',
    description: 'Small section heading',
    icon: 'H3',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      return { content: before + '### ' + after, cursor: lineStart + 4 };
    },
  },
  {
    id: 'bullet',
    label: 'Bullet list',
    description: 'Create an unordered list',
    icon: '•',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      return { content: before + '- ' + after, cursor: lineStart + 2 };
    },
  },
  {
    id: 'numbered',
    label: 'Numbered list',
    description: 'Create an ordered list',
    icon: '1.',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      return { content: before + '1. ' + after, cursor: lineStart + 3 };
    },
  },
  {
    id: 'quote',
    label: 'Quote',
    description: 'Capture a quote or callout',
    icon: '"',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      return { content: before + '> ' + after, cursor: lineStart + 2 };
    },
  },
  {
    id: 'code',
    label: 'Code block',
    description: 'Capture a code snippet',
    icon: '</>',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      const insert = '```\n\n```';
      return { content: before + insert + after, cursor: lineStart + 4 };
    },
  },
  {
    id: 'divider',
    label: 'Divider',
    description: 'Visually divide sections',
    icon: '—',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      const lineStart = content.lastIndexOf('\n', slashStart - 1) + 1;
      const before = content.slice(0, lineStart);
      const after = content.slice(cursorPos);
      const insert = '---\n';
      return { content: before + insert + after, cursor: lineStart + insert.length };
    },
  },
  {
    id: 'bold',
    label: 'Bold text',
    description: 'Insert bold placeholder',
    icon: 'B',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      return insertAtCursor(content, cursorPos, '**bold text**', slashStart);
    },
  },
  {
    id: 'italic',
    label: 'Italic text',
    description: 'Insert italic placeholder',
    icon: 'I',
    action: (content, cursorPos) => {
      const slashStart = content.lastIndexOf('/', cursorPos);
      return insertAtCursor(content, cursorPos, '*italic text*', slashStart);
    },
  },
];
