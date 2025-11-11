export type Analysis = {
  distortions: Array<{
    type: string;
    severity: string;
    confidence: number;
    excerpt: string;
    explanation?: string;
    reframe?: string;
  }>;
  overallScore: number;
  positivePatterns: string[];
  model?: Record<string, unknown>;
};

export type Entry = {
  id?: string;
  text?: string;
  createdAt?: string;
  score?: number;
  summary?: string;
  analysis?: Analysis;
  [k: string]: unknown;
};

const API_BASE = import.meta.env.VITE_API_BASE || "";

async function request<T = unknown>(path: string, opts: RequestInit = {}): Promise<{ status: number; data: T | undefined }> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, opts);
  const text = await res.text();
  let data: T | undefined;
  try {
    data = text ? (JSON.parse(text) as T) : undefined;
  } catch (e) {
    data = undefined;
  }
  if (!res.ok) {
    const err = new Error(`API error ${res.status}: ${res.statusText}`);
    (err as any).status = res.status;
    (err as any).body = data ?? text;
    throw err;
  }
  return { status: res.status, data };
}

export async function analyzeText(text: string): Promise<Analysis> {
  const { data } = await request<Analysis>(`/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return data as Analysis;
}

export async function createEntry(text: string, mood?: string, meta?: unknown): Promise<Entry> {
  const { data } = await request<Entry>(`/api/entries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, mood, meta }),
  });
  return data as Entry;
}

export async function listEntries(): Promise<Entry[]> {
  const { data } = await request<Entry[]>(`/api/entries`);
  return (data as Entry[]) || [];
}

export async function getAnalysis(entryId: string): Promise<{ status: number; data?: Analysis | { status?: string } }> {
  return request(`/api/analysis/${encodeURIComponent(entryId)}`);
}

const api = { analyzeText, createEntry, listEntries, getAnalysis };
export default api;
