export interface Page {
  id: string;
  title: string;
  icon: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  shareToken?: string;
  isShared: boolean;
  parentId?: string;
}

export interface SlashCommand {
  id: string;
  label: string;
  description: string;
  icon: string;
  action: (content: string, cursorPos: number) => { content: string; cursor: number };
}
