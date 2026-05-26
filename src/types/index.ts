export interface Contact {
  id: string
  name: string
  email: string
  role: string
  department: string
  location: string
  status: 'Active' | 'Inactive' | 'On Leave'
  joined: string
}

export type SortDirection = 'asc' | 'desc' | null
export type SortKey = keyof Contact | null
