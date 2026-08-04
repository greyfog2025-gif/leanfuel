import type { AppData, DayRecord, MealEntry, Settings } from '../models/types';
import { createDefaultData } from '../data/defaults';

const API_BASE = `${import.meta.env.VITE_API_URL || ''}/api`;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}

export async function fetchData(): Promise<AppData> {
  return request<AppData>('/data');
}

export async function saveSettings(settings: Settings): Promise<AppData> {
  return request<AppData>('/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

export async function addMeal(dateKey: string, meal: MealEntry): Promise<AppData> {
  return request<AppData>('/meals', {
    method: 'POST',
    body: JSON.stringify({ dateKey, meal }),
  });
}

export async function deleteMeal(dateKey: string, mealId: string): Promise<AppData> {
  return request<AppData>(`/meals/${dateKey}/${mealId}`, { method: 'DELETE' });
}

export async function updateWater(dateKey: string, delta: number): Promise<AppData> {
  return request<AppData>('/water', {
    method: 'PATCH',
    body: JSON.stringify({ dateKey, delta }),
  });
}

export async function importData(payload: AppData): Promise<AppData> {
  return request<AppData>('/import', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function resetData(): Promise<AppData> {
  return request<AppData>('/reset', { method: 'POST' });
}

export function getDayOrDefault(data: AppData, key: string): DayRecord {
  return (
    data.days[key] ?? {
      dateKey: key,
      meals: [],
      waterLitres: 0,
      weight: data.settings.currentWeight,
    }
  );
}

export function exportBackupFilename() {
  const today = new Date().toISOString().slice(0, 10);
  return `leanfuel-backup-${today}.json`;
}

export function downloadJson(data: AppData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = exportBackupFilename();
  a.click();
  URL.revokeObjectURL(url);
}

export function createMealId() {
  return crypto.randomUUID();
}

export { createDefaultData };
