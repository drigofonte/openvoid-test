export interface Page {
  id: string
  title: string
  content: string
  shareId: string | null
  shareEnabled: boolean
  createdAt: string
  updatedAt: string
}

export interface PageSummary {
  id: string
  title: string
  shareId: string | null
  shareEnabled: boolean
  createdAt: string
  updatedAt: string
}

export interface SlashCommand {
  id: string
  label: string
  description: string
  icon: string
  insert: string
}
