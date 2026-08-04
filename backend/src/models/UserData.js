import mongoose from 'mongoose';

const mealEntrySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    createdAt: { type: String, required: true },
    mealType: { type: String, required: true },
    foodName: { type: String, required: true },
    servingLabel: { type: String, required: true },
    quantity: { type: Number, required: true },
    caloriesPerServing: { type: Number, required: true },
    proteinPerServing: { type: Number, required: true },
    totalCalories: { type: Number, required: true },
    totalProtein: { type: Number, required: true },
  },
  { _id: false }
);

const dayRecordSchema = new mongoose.Schema(
  {
    dateKey: { type: String, required: true },
    meals: { type: [mealEntrySchema], default: [] },
    waterLitres: { type: Number, default: 0 },
    weight: { type: Number, default: null },
  },
  { _id: false }
);

const userDataSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    schemaVersion: { type: Number, default: 1 },
    settings: {
      caloriesGoal: { type: Number, default: 2000 },
      proteinGoal: { type: Number, default: 135 },
      waterGoal: { type: Number, default: 3.5 },
      currentWeight: { type: Number, default: 86 },
      targetWeight: { type: Number, default: 68 },
    },
    days: {
      type: Map,
      of: dayRecordSchema,
      default: {},
    },
  },
  { timestamps: true }
);

export const UserData = mongoose.model('UserData', userDataSchema);

export const defaultSettings = {
  caloriesGoal: 2000,
  proteinGoal: 135,
  waterGoal: 3.5,
  currentWeight: 86,
  targetWeight: 68,
};

export function toClientPayload(doc) {
  const days = {};
  if (doc.days instanceof Map) {
    doc.days.forEach((value, key) => {
      days[key] = value;
    });
  } else if (doc.days) {
    Object.assign(days, doc.days);
  }

  return {
    schemaVersion: doc.schemaVersion,
    settings: doc.settings,
    days,
  };
}

export async function getOrCreateUserData(userId) {
  let doc = await UserData.findOne({ userId });
  if (!doc) {
    doc = await UserData.create({
      userId,
      schemaVersion: 1,
      settings: { ...defaultSettings },
      days: {},
    });
  }
  return doc;
}
