import { Page } from '../types';

const BASE = '/api';

export async function fetchPages(): Promise<Page[]> {
  const res = await fetch(`${BASE}/pages`);
  if (!res.ok) throw new Error('Failed to fetch pages');
  return res.json();
}

export async function fetchPage(id: string): Promise<Page> {
  const res = await fetch(`${BASE}/pages/${id}`);
  if (!res.ok) throw new Error('Failed to fetch page');
  return res.json();
}

export async function fetchSharedPage(token: string): Promise<Omit<Page, 'isShared' | 'shareToken'>> {
  const res = await fetch(`${BASE}/shared/${token}`);
  if (!res.ok) throw new Error('Shared page not found');
  return res.json();
}

export async function createPage(data: Partial<Page>): Promise<Page> {
  const res = await fetch(`${BASE}/pages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create page');
  return res.json();
}

export async function updatePage(id: string, data: Partial<Page>): Promise<Page> {
  const res = await fetch(`${BASE}/pages/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update page');
  return res.json();
}

export async function toggleShare(id: string): Promise<Page> {
  const res = await fetch(`${BASE}/pages/${id}/share`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to toggle share');
  return res.json();
}

export async function deletePage(id: string): Promise<void> {
  const res = await fetch(`${BASE}/pages/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete page');
}
