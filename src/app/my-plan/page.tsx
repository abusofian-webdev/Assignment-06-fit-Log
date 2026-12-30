"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Clock, Flame, Star, X } from "lucide-react";
import { usePlan } from "@/context/PlanContext";
import {
  getWorkoutCalories,
  getWorkoutDuration,
  getWorkoutEquipment,
  getWorkoutRating,
  getWorkoutTitle,
  parseNumber,
} from "@/lib/api";

export default function MyPlanPage() {
  const { plan, saved, removeFromPlan, removeFromSaved, toggleDone, isLoaded } = usePlan();
  const [activeTab, setActiveTab] = useState<"plan" | "saved">("plan");
  const [sortBy, setSortBy] = useState<"duration" | "calories" | "rating">("duration");

  const currentList = useMemo(() => {
    const base = activeTab === "plan" ? plan : saved;
    return [...base].sort((a, b) => {
      if (sortBy === "duration") {
        return parseNumber(getWorkoutDuration(a)) - parseNumber(getWorkoutDuration(b));
      }
      if (sortBy === "calories") {
        return parseNumber(getWorkoutCalories(b)) - parseNumber(getWorkoutCalories(a));
      }
      return parseNumber(getWorkoutRating(b)) - parseNumber(getWorkoutRating(a));
    });
  }, [activeTab, plan, saved, sortBy]);

  const totalMinutes = plan.reduce((sum, w) => sum + parseNumber(getWorkoutDuration(w)), 0);
  const totalCalories = plan.reduce((sum, w) => sum + parseNumber(getWorkoutCalories(w)), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-4xl font-bold uppercase text-white">MY PLAN</h1>
      <p className="text-zinc-400 text-sm mt-1">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      <div className="grid grid-cols-3 bg-[#111418] border border-white/8 rounded-2xl mt-7 divide-x divide-white/8">
        <div className="p-5 sm:p-6">
          <p className="text-xs text-zinc-400">Exercises</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-[#b8f200] mt-1">
            {plan.length}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs text-zinc-400">Minutes</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
            {totalMinutes}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs text-zinc-400">Calories</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
            {totalCalories}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mt-7">
        <div className="inline-flex bg-[#111418] border border-white/8 rounded-lg p-1">
          <button
            onClick={() => setActiveTab("plan")}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
              activeTab === "plan" ? "bg-[#22262e] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Today&apos;s Plan
          </button>
          <button
            onClick={() => setActiveTab("saved")}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
              activeTab === "saved" ? "bg-[#22262e] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs text-zinc-400">Sort By</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "duration" | "calories" | "rating")}
              className="appearance-none bg-[#111418] border border-white/8 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white focus:outline-none focus:border-[#b8f200] cursor-pointer"
            >
              <option value="duration">Duration</option>
              <option value="calories">Calories</option>
              <option value="rating">Rating</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {!isLoaded ? (
        <div className="py-20 text-center text-zinc-400">Loading workouts…</div>
      ) : currentList.length === 0 ? (
        <div className="mt-6 border border-dashed border-white/[0.14] rounded-2xl py-20 px-6 text-center">
          <h2 className="font-display text-xl font-bold uppercase text-white">NOTHING HERE YET</h2>
          <p className="text-zinc-400 text-sm mt-1.5">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block bg-[#b8f200] text-black font-bold text-xs px-5 py-2.5 rounded-lg hover:brightness-95 transition"
          >
            Go to workouts
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3.5">
          {currentList.map((workout) => (
            <div
              key={workout.id}
              className="bg-[#111418] border border-white/8 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <img
                src={
                  workout.image ||
                  workout.thumbnail ||
                  "https://placehold.co/300x200/18181b/b8f200?text=FITLOG"
                }
                alt={getWorkoutTitle(workout)}
                className="w-full sm:w-36 h-24 sm:h-20 object-cover rounded-xl bg-zinc-950"
              />

              <div className="flex-1">
                <h3
                  className={`font-display text-lg font-bold uppercase ${
                    workout.completed ? "line-through text-zinc-500" : "text-white"
                  }`}
                >
                  {getWorkoutTitle(workout)}
                </h3>
                <p className="text-zinc-400 text-xs">{getWorkoutEquipment(workout)}</p>

                <div className="flex items-center gap-4 text-xs text-zinc-400 mt-2">
                  <span className="flex items-center gap-1 text-[#b8f200]">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-zinc-300">{getWorkoutDuration(workout)}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[#b8f200]">
                    <Flame className="w-3.5 h-3.5" />
                    <span className="text-zinc-300">{getWorkoutCalories(workout)}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[#b8f200]">
                    <Star className="w-3.5 h-3.5" />
                    <span className="text-zinc-300">{getWorkoutRating(workout)}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/workouts/${workout.id}`}
                  className="px-4 py-2 rounded-lg border border-white/12 text-xs font-medium text-zinc-200 hover:border-[#b8f200] transition"
                >
                  View Details
                </Link>

                {activeTab === "plan" && (
                  <button
                    onClick={() => toggleDone(workout.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                      workout.completed
                        ? "bg-zinc-800 text-[#b8f200]"
                        : "bg-[#b8f200] text-black hover:brightness-95"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {workout.completed ? "Done" : "Mark as Done"}
                  </button>
                )}

                <button
                  onClick={() =>
                    activeTab === "plan" ? removeFromPlan(workout.id) : removeFromSaved(workout.id)
                  }
                  aria-label="Remove"
                  className="p-2 text-zinc-500 hover:text-red-400 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}