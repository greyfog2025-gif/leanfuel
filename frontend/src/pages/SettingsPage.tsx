import { useEffect, useState } from 'react';
import { useApp } from '../app/AppContext';
import type { AppData, Settings } from '../models/types';
import { validateImportPayload, validateSettings } from '../utils/validation';

export function SettingsPage() {
  const { data, saveSettings, exportBackup, importBackup, resetAll } = useApp();
  const [form, setForm] = useState<Settings>(data.settings);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(data.settings);
  }, [data.settings]);

  function updateField<K extends keyof Settings>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: Number(value) }));
  }

  async function handleSaveGoals() {
    const validationError = validateSettings([
      form.caloriesGoal,
      form.proteinGoal,
      form.waterGoal,
      form.currentWeight,
      form.targetWeight,
    ]);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await saveSettings(form);
      setMessage('Goals saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save goals');
    } finally {
      setSaving(false);
    }
  }

  async function handleImport(file: File) {
    setError(null);
    setMessage(null);
    const text = await file.text();
    try {
      const payload = JSON.parse(text) as AppData;
      if (!validateImportPayload(payload)) {
        setError('Invalid backup file.');
        return;
      }
      await importBackup(payload);
      setForm(payload.settings);
      setMessage('Backup imported.');
    } catch {
      setError('Invalid backup file.');
    }
  }

  async function handleReset() {
    if (!window.confirm('Delete all LeanFuel data?')) return;
    setError(null);
    try {
      await resetAll();
      setMessage('All data reset.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset data');
    }
  }

  return (
    <>
      <header>
        <div>
          <h1 className="brand">LeanFuel</h1>
          <div className="date">Settings</div>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}
      {message && <div className="notice" style={{ marginBottom: 12 }}>{message}</div>}

      <section className="card">
        <div className="section-title" style={{ marginTop: 0 }}>
          <h2>Your goals</h2>
        </div>
        <div className="goal-grid">
          <div>
            <label htmlFor="caloriesGoal">Calories</label>
            <input
              id="caloriesGoal"
              type="number"
              value={form.caloriesGoal}
              onChange={(e) => updateField('caloriesGoal', e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="proteinGoal">Protein (g)</label>
            <input
              id="proteinGoal"
              type="number"
              value={form.proteinGoal}
              onChange={(e) => updateField('proteinGoal', e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="waterGoal">Water (L)</label>
            <input
              id="waterGoal"
              type="number"
              step="0.1"
              value={form.waterGoal}
              onChange={(e) => updateField('waterGoal', e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="currentWeight">Current weight (kg)</label>
            <input
              id="currentWeight"
              type="number"
              step="0.1"
              value={form.currentWeight}
              onChange={(e) => updateField('currentWeight', e.target.value)}
            />
          </div>
        </div>
        <label htmlFor="targetWeight">Target weight (kg)</label>
        <input
          id="targetWeight"
          type="number"
          step="0.1"
          value={form.targetWeight}
          onChange={(e) => updateField('targetWeight', e.target.value)}
        />
        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: 16 }}
          onClick={handleSaveGoals}
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save goals'}
        </button>
      </section>

      <section className="card">
        <div className="section-title" style={{ marginTop: 0 }}>
          <h2>Your data</h2>
        </div>
        <button type="button" className="btn btn-secondary" style={{ width: '100%', marginBottom: 10 }} onClick={exportBackup}>
          Export backup
        </button>
        <label className="btn btn-secondary" style={{ display: 'block', textAlign: 'center', margin: 0 }}>
          Import backup
          <input
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImport(file);
              e.target.value = '';
            }}
          />
        </label>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%', marginTop: 10, color: 'var(--red)' }}
          onClick={handleReset}
        >
          Reset all data
        </button>
        <p className="notice">Your records are stored in MongoDB via the LeanFuel API.</p>
      </section>
    </>
  );
}
