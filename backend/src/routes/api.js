import { Router } from 'express';
import {
  UserData,
  defaultSettings,
  getOrCreateUserData,
  toClientPayload,
} from '../models/UserData.js';

function validateImportPayload(payload) {
  if (!payload || typeof payload !== 'object') return false;
  if (!payload.settings || typeof payload.settings !== 'object') return false;
  const s = payload.settings;
  const goals = [s.caloriesGoal, s.proteinGoal, s.waterGoal, s.currentWeight, s.targetWeight];
  if (goals.some((v) => typeof v !== 'number' || Number.isNaN(v) || v <= 0)) return false;
  if (!payload.days || typeof payload.days !== 'object') return false;
  return true;
}

export function createApiRouter(userId) {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'leanfuel-api' });
  });

  router.get('/data', async (_req, res) => {
    try {
      const doc = await getOrCreateUserData(userId);
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to load data' });
    }
  });

  router.put('/settings', async (req, res) => {
    try {
      const { caloriesGoal, proteinGoal, waterGoal, currentWeight, targetWeight } = req.body;
      const values = [caloriesGoal, proteinGoal, waterGoal, currentWeight, targetWeight];
      if (values.some((v) => typeof v !== 'number' || Number.isNaN(v) || v <= 0)) {
        return res.status(400).json({ error: 'All goal values must be positive numbers' });
      }

      const doc = await getOrCreateUserData(userId);
      doc.settings = { caloriesGoal, proteinGoal, waterGoal, currentWeight, targetWeight };
      doc.markModified('settings');
      await doc.save();
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to save settings' });
    }
  });

  router.post('/meals', async (req, res) => {
    try {
      const { dateKey, meal } = req.body;
      if (!dateKey || !meal?.id) {
        return res.status(400).json({ error: 'dateKey and meal are required' });
      }

      const doc = await getOrCreateUserData(userId);
      const existing = doc.days.get(dateKey) || {
        dateKey,
        meals: [],
        waterLitres: 0,
        weight: doc.settings.currentWeight,
      };

      existing.meals.push(meal);
      doc.days.set(dateKey, existing);
      doc.markModified('days');
      await doc.save();
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to add meal' });
    }
  });

  router.delete('/meals/:dateKey/:mealId', async (req, res) => {
    try {
      const { dateKey, mealId } = req.params;
      const doc = await getOrCreateUserData(userId);
      const day = doc.days.get(dateKey);
      if (!day) return res.status(404).json({ error: 'Day not found' });

      day.meals = day.meals.filter((m) => m.id !== mealId);
      doc.days.set(dateKey, day);
      doc.markModified('days');
      await doc.save();
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to delete meal' });
    }
  });

  router.patch('/water', async (req, res) => {
    try {
      const { dateKey, delta } = req.body;
      if (!dateKey || typeof delta !== 'number' || Number.isNaN(delta)) {
        return res.status(400).json({ error: 'dateKey and numeric delta are required' });
      }

      const doc = await getOrCreateUserData(userId);
      const day = doc.days.get(dateKey) || {
        dateKey,
        meals: [],
        waterLitres: 0,
        weight: doc.settings.currentWeight,
      };

      day.waterLitres = Math.max(0, Math.round((day.waterLitres + delta) * 100) / 100);
      doc.days.set(dateKey, day);
      doc.markModified('days');
      await doc.save();
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to update water' });
    }
  });

  router.get('/export', async (_req, res) => {
    try {
      const doc = await getOrCreateUserData(userId);
      const payload = toClientPayload(doc);
      const filename = `leanfuel-backup-${new Date().toISOString().slice(0, 10)}.json`;
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.json(payload);
    } catch (err) {
      res.status(500).json({ error: 'Failed to export data' });
    }
  });

  router.post('/import', async (req, res) => {
    try {
      const payload = req.body;
      if (!validateImportPayload(payload)) {
        return res.status(400).json({ error: 'Invalid backup file' });
      }

      const doc = await getOrCreateUserData(userId);
      doc.schemaVersion = payload.schemaVersion || 1;
      doc.settings = { ...defaultSettings, ...payload.settings };
      doc.days = new Map(Object.entries(payload.days));
      doc.markModified('settings');
      doc.markModified('days');
      await doc.save();
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to import data' });
    }
  });

  router.post('/reset', async (_req, res) => {
    try {
      await UserData.deleteOne({ userId });
      const doc = await getOrCreateUserData(userId);
      res.json(toClientPayload(doc));
    } catch (err) {
      res.status(500).json({ error: 'Failed to reset data' });
    }
  });

  return router;
}
