import { useMemo } from 'react';
import { useApp } from '../app/AppContext';
import { dayTotals } from '../utils/calculations';
import { dateKey, formatShortDate, lastNDays } from '../utils/dates';

export function HistoryPage() {
  const { data } = useApp();

  const rows = useMemo(() => {
    return lastNDays(28)
      .map((date) => {
        const key = dateKey(date);
        const day = data.days[key];
        if (!day) return null;
        const totals = dayTotals(day);
        return {
          key,
          label: formatShortDate(date),
          calories: Math.round(totals.calories),
          protein: totals.protein.toFixed(0),
        };
      })
      .filter(Boolean);
  }, [data.days]);

  return (
    <>
      <header>
        <div>
          <h1 className="brand">LeanFuel</h1>
          <div className="date">28-day history</div>
        </div>
      </header>

      <section className="card">
        <div className="section-title" style={{ marginTop: 0 }}>
          <h2>Recent days</h2>
        </div>
        <div className="history-row head">
          <span>Date</span>
          <span>Calories</span>
          <span>Protein</span>
        </div>
        {rows.length ? (
          rows.map((row) =>
            row ? (
              <div className="history-row" key={row.key}>
                <span>{row.label}</span>
                <span>{row.calories}</span>
                <span>{row.protein}g</span>
              </div>
            ) : null
          )
        ) : (
          <div className="empty" style={{ paddingTop: 12 }}>
            No history yet.
          </div>
        )}
      </section>
    </>
  );
}
