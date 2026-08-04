import { useMemo, useState, type FormEvent } from 'react';
import type { MealType } from '../models/types';
import { CUSTOM_FOOD_ID, PRESET_FOODS } from '../data/presetFoods';
import { calculateMealTotals } from '../utils/calculations';
import { validateMealInput } from '../utils/validation';

const MEAL_TYPES: MealType[] = ['Breakfast', 'Lunch', 'Evening Snack', 'Dinner'];

interface MealFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (meal: {
    mealType: MealType;
    foodName: string;
    servingLabel: string;
    quantity: number;
    caloriesPerServing: number;
    proteinPerServing: number;
    totalCalories: number;
    totalProtein: number;
  }) => Promise<void>;
}

export function MealForm({ open, onClose, onSave }: MealFormProps) {
  const [mealType, setMealType] = useState<MealType>('Breakfast');
  const [foodId, setFoodId] = useState(PRESET_FOODS[0].id);
  const [customName, setCustomName] = useState('');
  const [customCalories, setCustomCalories] = useState('');
  const [customProtein, setCustomProtein] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const isCustom = foodId === CUSTOM_FOOD_ID;
  const selectedFood = PRESET_FOODS.find((f) => f.id === foodId) ?? PRESET_FOODS[0];

  const preview = useMemo(() => {
    const q = Number(quantity);
    const calories = isCustom ? Number(customCalories) : selectedFood.caloriesPerServing;
    const protein = isCustom ? Number(customProtein) : selectedFood.proteinPerServing;
    if (!Number.isFinite(q) || q <= 0) return null;
    return calculateMealTotals(calories, protein, q);
  }, [customCalories, customProtein, isCustom, quantity, selectedFood]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = Number(quantity);
    const input = {
      foodName: isCustom ? customName.trim() : selectedFood.name,
      caloriesPerServing: isCustom ? Number(customCalories) : selectedFood.caloriesPerServing,
      proteinPerServing: isCustom ? Number(customProtein) : selectedFood.proteinPerServing,
      quantity: q,
    };

    const validationError = validateMealInput(input);
    if (validationError) {
      setError(validationError);
      return;
    }

    const totals = calculateMealTotals(
      input.caloriesPerServing,
      input.proteinPerServing,
      input.quantity
    );

    setSaving(true);
    setError(null);
    try {
      await onSave({
        mealType,
        foodName: input.foodName,
        servingLabel: isCustom ? 'custom serving' : selectedFood.servingLabel,
        quantity: input.quantity,
        caloriesPerServing: input.caloriesPerServing,
        proteinPerServing: input.proteinPerServing,
        totalCalories: totals.totalCalories,
        totalProtein: totals.totalProtein,
      });
      setCustomName('');
      setCustomCalories('');
      setCustomProtein('');
      setQuantity('1');
      setMealType('Breakfast');
      setFoodId(PRESET_FOODS[0].id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save meal');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Add meal">
        <div className="sheet-head">
          <div>
            <h2 style={{ margin: 0 }}>Add Meal</h2>
            <div className="notice">Fast logging for your usual foods.</div>
          </div>
          <button type="button" className="close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-banner">{error}</div>}

          <label htmlFor="mealType">Meal</label>
          <select id="mealType" value={mealType} onChange={(e) => setMealType(e.target.value as MealType)}>
            {MEAL_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <label htmlFor="foodPreset">Food</label>
          <select
            id="foodPreset"
            value={foodId}
            onChange={(e) => setFoodId(e.target.value)}
          >
            {PRESET_FOODS.map((food) => (
              <option key={food.id} value={food.id}>
                {food.name}
              </option>
            ))}
            <option value={CUSTOM_FOOD_ID}>Custom Food</option>
          </select>

          {isCustom && (
            <>
              <label htmlFor="customName">Food name</label>
              <input
                id="customName"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Idli"
              />
              <div className="row">
                <div>
                  <label htmlFor="customCalories">Calories / serving</label>
                  <input
                    id="customCalories"
                    type="number"
                    value={customCalories}
                    onChange={(e) => setCustomCalories(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="customProtein">Protein / serving</label>
                  <input
                    id="customProtein"
                    type="number"
                    step="0.1"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <label htmlFor="quantity">
            {isCustom ? 'Quantity / servings' : `Quantity (${selectedFood.servingLabel} each)`}
          </label>
          <input
            id="quantity"
            type="number"
            step="0.1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          {preview && (
            <p className="notice">
              Preview: {Math.round(preview.totalCalories)} kcal · {preview.totalProtein.toFixed(1)}g protein
            </p>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} disabled={saving}>
            {saving ? 'Saving…' : 'Save meal'}
          </button>
        </form>
      </div>
    </div>
  );
}
