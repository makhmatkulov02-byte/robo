// src/api.ts
export type Theme = 'light' | 'dark';

const API_BASE = (import.meta as any).env?.VITE_API_BASE ?? 'http://localhost:8000';

async function jsonFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    let detail = '';
    try {
      const data = await res.json();
      detail = data?.detail ? String(data.detail) : JSON.stringify(data);
    } catch {
      detail = await res.text();
    }
    throw new Error(detail || `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export function getSessionId(): string | null {
  return localStorage.getItem('session_id');
}

export function setSessionId(sessionId: string) {
  localStorage.setItem('session_id', sessionId);
}

export function clearSessionId() {
  localStorage.removeItem('session_id');
}

export async function ensureSession(): Promise<string> {
  const existing = getSessionId();
  if (existing) return existing;

  const data = await jsonFetch<{ session_id: string }>('/session/new', { method: 'POST' });
  setSessionId(data.session_id);
  return data.session_id;
}

export async function chat(sessionId: string, message: string): Promise<{ reply: string }> {
  return await jsonFetch<{ reply: string; session_id: string }>('/chat', {
    method: 'POST',
    body: JSON.stringify({ session_id: sessionId, message }),
  });
}

export async function updateProfile(
  sessionId: string,
  payload: { grade?: number; interests?: string[] }
): Promise<{ profile: any }> {
  return await jsonFetch<{ session_id: string; profile: any }>('/profile/update', {
    method: 'POST',
    body: JSON.stringify({ session_id: sessionId, ...payload }),
  });
}
