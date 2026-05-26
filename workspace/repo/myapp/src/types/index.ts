export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export type Mood = 'great' | 'good' | 'okay' | 'bad' | 'awful';

export interface MoodEntry {
  date: string; // YYYY-MM-DD
  mood: Mood;
  note: string;
}
