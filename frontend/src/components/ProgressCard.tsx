import type { Settings } from '../models/types';
import {
  caloriesRemaining,
  isOverCalorieGoal,
  progressPercent,
} from '../utils/calculations';

interface ProgressCardProps {
  consumedCalories: number;
  consumedProtein: number;
  waterLitres: number;
  settings: Settings;
}

export function ProgressCard({ consumedCalories, consumedProtein, waterLitres, settings }: ProgressCardProps) {
  const remaining = caloriesRemaining(settings, consumedCalories);
  const over = isOverCalorieGoal(settings, consumedCalories);

  return (
    <>
      <section className="card">
        <div className="summary">
          <div>
            <div className="label">Calories</div>
            <div className="hero-number">{Math.round(consumedCalories)}</div>
            <div className="hero-unit">of {settings.caloriesGoal} kcal</div>
          </div>
          <div className={`remaining${over ? ' over' : ''}`}>
            <b>{over ? Math.abs(Math.round(remaining)) : Math.max(0, Math.round(remaining))}</b>
            <span>{over ? 'kcal over' : 'kcal left'}</span>
          </div>
        </div>
        <div className="progress">
          <div
            className="fill"
            style={{ width: `${progressPercent(consumedCalories, settings.caloriesGoal)}%` }}
          />
        </div>
      </section>

      <section className="metrics">
        <div className="card metric">
          <div className="label">Protein</div>
          <div className="value">{consumedProtein.toFixed(1)}g</div>
          <div className="small">Goal {settings.proteinGoal}g</div>
          <div className="progress">
            <div
              className="fill"
              style={{ width: `${progressPercent(consumedProtein, settings.proteinGoal)}%` }}
            />
          </div>
        </div>
        <div className="card metric">
          <div className="label">Water</div>
          <div className="value">{waterLitres.toFixed(2).replace(/\.00$/, '')}L</div>
          <div className="small">Goal {settings.waterGoal}L</div>
          <div className="progress">
            <div
              className="fill"
              style={{ width: `${progressPercent(waterLitres, settings.waterGoal)}%` }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
