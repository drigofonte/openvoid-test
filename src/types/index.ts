export type Category = {
  id: string;
  name: string;
  color: string;
};

export type Todo = {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  dueDate: string | null; // ISO date string YYYY-MM-DD
  completed: boolean;
  createdAt: string;
};

export type Filter = 'all' | 'active' | 'completed' | 'overdue';
