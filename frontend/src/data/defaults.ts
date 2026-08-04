import type { AppData, Settings } from '../models/types';

export const defaultSettings: Settings = {
  caloriesGoal: 2000,
  proteinGoal: 135,
  waterGoal: 3.5,
  currentWeight: 86,
  targetWeight: 68,
};

export function createDefaultData(): AppData {
  return {
    schemaVersion: 1,
    settings: { ...defaultSettings },
    days: {},
  };
}
