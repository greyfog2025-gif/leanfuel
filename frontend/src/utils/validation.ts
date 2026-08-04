import type { AppData } from '../models/types';

export interface MealFormInput {
  foodName: string;
  caloriesPerServing: number;
  proteinPerServing: number;
  quantity: number;
}

export function validateMealInput(input: MealFormInput): string | null {
  if (!input.foodName.trim()) return 'Enter a food name.';
  if (!Number.isFinite(input.quantity) || input.quantity <= 0) return 'Quantity must be greater than zero.';
  if (!Number.isFinite(input.caloriesPerServing) || input.caloriesPerServing < 0) {
    return 'Calories per serving cannot be negative.';
  }
  if (!Number.isFinite(input.proteinPerServing) || input.proteinPerServing < 0) {
    return 'Protein per serving cannot be negative.';
  }
  return null;
}

export function validateImportPayload(payload: unknown): payload is AppData {
  if (!payload || typeof payload !== 'object') return false;
  const data = payload as AppData;
  if (!data.settings || typeof data.settings !== 'object') return false;
  const s = data.settings;
  const values = [s.caloriesGoal, s.proteinGoal, s.waterGoal, s.currentWeight, s.targetWeight];
  if (values.some((v) => typeof v !== 'number' || Number.isNaN(v) || v <= 0)) return false;
  if (!data.days || typeof data.days !== 'object') return false;
  return true;
}

export function validateSettings(values: number[]): string | null {
  if (values.some((v) => !Number.isFinite(v) || v <= 0)) {
    return 'All goal values must be positive numbers.';
  }
  return null;
}
