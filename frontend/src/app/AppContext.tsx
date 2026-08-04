import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppData, MealEntry, Settings, ViewId } from '../models/types';
import {
  addMeal as apiAddMeal,
  createDefaultData,
  createMealId,
  deleteMeal as apiDeleteMeal,
  downloadJson,
  fetchData,
  importData as apiImport,
  resetData as apiReset,
  saveSettings as apiSaveSettings,
  updateWater as apiUpdateWater,
} from '../services/api';
import { dateKey } from '../utils/dates';

interface AppContextValue {
  data: AppData;
  loading: boolean;
  error: string | null;
  view: ViewId;
  mealSheetOpen: boolean;
  setView: (view: ViewId) => void;
  openMealSheet: () => void;
  closeMealSheet: () => void;
  refresh: () => Promise<void>;
  saveSettings: (settings: Settings) => Promise<void>;
  addMeal: (meal: Omit<MealEntry, 'id' | 'createdAt'>, key?: string) => Promise<void>;
  removeMeal: (mealId: string, key?: string) => Promise<void>;
  logWater: (delta: number, key?: string) => Promise<void>;
  exportBackup: () => void;
  importBackup: (payload: AppData) => Promise<void>;
  resetAll: () => Promise<void>;
  todayKey: string;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(createDefaultData());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewId>('today');
  const [mealSheetOpen, setMealSheetOpen] = useState(false);
  const todayKey = useMemo(() => dateKey(), []);

  const refresh = useCallback(async () => {
    setError(null);
    const next = await fetchData();
    setData(next);
  }, []);

  useEffect(() => {
    refresh()
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refresh]);

  const run = useCallback(async (action: () => Promise<AppData>) => {
    setError(null);
    try {
      const next = await action();
      setData(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      throw err;
    }
  }, []);

  const value: AppContextValue = {
    data,
    loading,
    error,
    view,
    mealSheetOpen,
    setView,
    openMealSheet: () => setMealSheetOpen(true),
    closeMealSheet: () => setMealSheetOpen(false),
    refresh,
    todayKey,
    saveSettings: (settings) => run(() => apiSaveSettings(settings)),
    addMeal: (meal, key = todayKey) =>
      run(() =>
        apiAddMeal(key, {
          ...meal,
          id: createMealId(),
          createdAt: new Date().toISOString(),
        })
      ),
    removeMeal: (mealId, key = todayKey) => run(() => apiDeleteMeal(key, mealId)),
    logWater: (delta, key = todayKey) => run(() => apiUpdateWater(key, delta)),
    exportBackup: () => downloadJson(data),
    importBackup: (payload) => run(() => apiImport(payload)),
    resetAll: () => run(() => apiReset()),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
