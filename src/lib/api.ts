import { Workout } from "@/types/workout";

const PRIMARY_API = "https://api.abcz.workers.dev/api/fitlog";
const ALT_API = "https://api.api-store.workers.dev/api/fitlog";

export async function getAllWorkouts(): Promise<Workout[]> {
  try {
    const res = await fetch(PRIMARY_API, { cache: "no-store" });
    if (!res.ok) throw new Error("Primary API failed");
    const data = await res.json();
    return Array.isArray(data) ? data : data.data || data.workouts || [];
  } catch {
    const res = await fetch(ALT_API, { cache: "no-store" });
    if (!res.ok) throw new Error("Alternative API failed");
    const data = await res.json();
    return Array.isArray(data) ? data : data.data || data.workouts || [];
  }
}

export async function getWorkoutById(id: string): Promise<Workout | null> {
  try {
    const res = await fetch(`${PRIMARY_API}/${id}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Primary detail API failed");
    const data = await res.json();
    return data.data || data;
  } catch {
    const res = await fetch(`${ALT_API}/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || data;
  }
}

export const parseNumber = (val: string | number | undefined): number => {
  if (typeof val === "number") return val;
  if (!val) return 0;
  const num = parseFloat(val.toString().replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num;
};

export const getWorkoutTitle = (w: Workout) => w.name || w.title || "UNTITLED WORKOUT";

export const getWorkoutTags = (w: Workout): string[] => {
  const rec = w as unknown as Record<string, unknown>;
  const raw =
    rec.muscleGroups ??
    rec.muscle_groups ??
    rec.muscles ??
    rec.targetMuscles ??
    rec.target_muscles ??
    rec.primaryMuscles ??
    rec.categories ??
    rec.tags ??
    rec.category;

  const normalizeItem = (item: unknown): string[] => {
    if (!item) return [];
    if (typeof item === "string") {
      return item
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (typeof item === "object") {
      const obj = item as Record<string, unknown>;
      const val = obj.name ?? obj.label ?? obj.title ?? obj.slug;
      return typeof val === "string" && val.trim() ? [val.trim()] : [];
    }
    return [];
  };

  const parsed = Array.isArray(raw) ? raw.flatMap(normalizeItem) : normalizeItem(raw);
  if (parsed.length > 0) return parsed;
  if (w.difficulty) return [String(w.difficulty)];
  return ["WORKOUT"];
};

export const getWorkoutEquipment = (w: Workout) =>
  Array.isArray(w.equipment) ? w.equipment.join(", ") : w.equipment || "Bodyweight";

const getStatValue = (
  w: Workout,
  keys: string[],
  fallback: string | number
): string | number => {
  const rec = w as unknown as Record<string, unknown>;
  const stats =
    rec.stats && typeof rec.stats === "object"
      ? (rec.stats as Record<string, unknown>)
      : undefined;

  for (const key of keys) {
    const val = rec[key] ?? stats?.[key];
    if (val !== undefined && val !== null && String(val).trim() !== "") {
      return val as string | number;
    }
  }
  return fallback;
};

export const getWorkoutDuration = (w: Workout): string => {
  const val = getStatValue(w, ["duration", "durationMin", "duration_min", "time", "minutes"], 20);
  const str = String(val).trim();
  return /min/i.test(str) ? str : `${str} min`;
};

export const getWorkoutCalories = (w: Workout): string => {
  const val = getStatValue(w, ["calories", "kcal", "caloriesBurned", "calories_burned"], 150);
  const str = String(val).trim();
  return /kcal/i.test(str) ? str : `${str} kcal`;
};

export const getWorkoutRating = (w: Workout): string => {
  const val = getStatValue(w, ["rating", "avgRating", "avg_rating", "score"], "4.5");
  return String(val).trim();
};