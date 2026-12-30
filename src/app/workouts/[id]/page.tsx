"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Bookmark, CalendarPlus, Loader2 } from "lucide-react";
import {
  getWorkoutById,
  getWorkoutCalories,
  getWorkoutDuration,
  getWorkoutEquipment,
  getWorkoutRating,
  getWorkoutTags,
  getWorkoutTitle,
} from "@/lib/api";
import { Workout } from "@/types/workout";
import { usePlan } from "@/context/PlanContext";

export default function WorkoutDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToPlan, saveForLater, plan } = usePlan();

  useEffect(() => {
    if (!id) return;
    getWorkoutById(id)
      .then((data) => setWorkout(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center text-zinc-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#b8f200]" />
        <p>Loading workouts…</p>
      </div>
    );
  }

  if (!workout) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-bold uppercase text-white">Workout Not Found</h1>
        <Link href="/" className="mt-6 inline-block text-[#b8f200] underline">
          Back to workouts
        </Link>
      </div>
    );
  }

  const title = getWorkoutTitle(workout);
  const rawTags = getWorkoutTags(workout).filter((t) => t.toUpperCase() !== "WORKOUT");
  const displayTags = rawTags.length > 0 ? rawTags : ["CORE"];
  const isCapReached =
    plan.length >= 5 && !plan.some((p) => String(p.id) === String(workout.id));

  const specs = [
    { label: "EQUIPMENT", value: getWorkoutEquipment(workout) },
    { label: "DIFFICULTY", value: workout.difficulty || "Intermediate" },
    { label: "SETS", value: workout.sets || "4" },
    { label: "REPS", value: workout.reps || "6-8" },
    { label: "DURATION", value: getWorkoutDuration(workout) },
    { label: "CALORIES", value: getWorkoutCalories(workout) },
    { label: "RATING", value: getWorkoutRating(workout) },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to library
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="rounded-2xl overflow-hidden border border-white/8 bg-[#111418] lg:sticky lg:top-24">
          <img
            src={
              workout.image ||
              workout.thumbnail ||
              "https://placehold.co/800x600/18181b/b8f200?text=FITLOG"
            }
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-white">
            {title}
          </h1>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base leading-relaxed">
            {workout.description ||
              workout.subtitle ||
              "A compound press that builds chest thickness, triceps, and pressing power from a stable bench."}
          </p>

          {/* Yellow/Neon Category Pills above Specs Table */}
          <div className="flex flex-wrap gap-2 mt-4 mb-6">
            {displayTags.map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="text-[11px] font-bold capitalize tracking-wide px-3 py-0.5 rounded-full bg-[#b8f200] text-black"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="bg-[#111418] border border-white/8 rounded-xl overflow-hidden">
            {specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`flex items-center justify-between px-4 py-3 text-sm ${
                  idx !== specs.length - 1 ? "border-b border-white/6" : ""
                }`}
              >
                <span className="text-white font-semibold tracking-wider text-xs">
                  {spec.label}
                </span>
                <span className="text-white font-medium">{spec.value}</span>
              </div>
            ))}
          </div>

          {Array.isArray(workout.instructions) && workout.instructions.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-xl font-bold uppercase text-white mb-4">
                INSTRUCTIONS
              </h2>
              <ol className="space-y-3">
                {workout.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-zinc-200">
                    <span className="w-6 h-6 rounded-full bg-[#b8f200]/15 text-[#b8f200] font-bold text-xs flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => addToPlan(workout)}
              disabled={isCapReached}
              className="bg-[#b8f200] text-black font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 hover:brightness-95 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              {isCapReached ? "Plan Full (5/5)" : "Add to today's plan"}
            </button>
            <button
              onClick={() => saveForLater(workout)}
              className="border border-white/[0.14] bg-[#111418] text-white font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 hover:border-[#b8f200] transition cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              Save for later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}