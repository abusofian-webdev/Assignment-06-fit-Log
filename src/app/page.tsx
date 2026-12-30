"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ChevronDown, Loader2 } from "lucide-react";
import { getAllWorkouts, parseNumber } from "@/lib/api";
import { Workout } from "@/types/workout";
import WorkoutCard from "@/components/WorkoutCard";

export default function HomePage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"duration" | "calories" | "rating">("duration");

  useEffect(() => {
    getAllWorkouts()
      .then((data) => setWorkouts(data))
      .finally(() => setLoading(false));
  }, []);

  const sortedWorkouts = useMemo(() => {
    return [...workouts].sort((a, b) => {
      if (sortBy === "duration") return parseNumber(a.duration) - parseNumber(b.duration);
      if (sortBy === "calories") return parseNumber(b.calories) - parseNumber(a.calories);
      return parseNumber(b.rating) - parseNumber(a.rating);
    });
  }, [workouts, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
    
      <section className="relative overflow-hidden rounded-2xl border border-white/8 bg-linear-to-r from-[#12161b] via-[#151a21] to-[#11151a] px-6 py-10 sm:px-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-97.5">
        <div className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 w-105 h-105 rounded-full bg-[#b8f200]/4 blur-3xl" />

        <div className="relative z-10 lg:col-span-7">
          <p className="text-[#b8f200] text-[11px] font-bold tracking-[0.2em] uppercase mb-3">
            WORKOUT LIBRARY
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold uppercase leading-[0.96] text-white tracking-tight">
            TRAIN WITH INTENT.
            <br />
            LOG EVERY SET.
          </h1>
          <p className="text-zinc-400 mt-4 text-sm sm:text-[15px] max-w-md leading-relaxed">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today&apos;s plan,
            and watch the week&apos;s work add up.
          </p>
          <a
            href="#library"
            className="mt-7 inline-flex items-center gap-2 bg-[#b8f200] text-black font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-md hover:brightness-95 transition"
          >
            <span>BROWSE WORKOUTS</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right Illustration */}
        <div className="relative z-10 lg:col-span-5 flex items-center justify-center lg:justify-end">
          <img
            src="/images/banner.png"
            alt="Preacher curl machine muscle illustration"
            className="w-full max-w-107.5 max-h-85 object-contain select-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)] mask-[radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
          />
        </div>
      </section>

      {/* Library Section */}
      <section id="library" className="pt-14 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-wide">
              THE LIBRARY
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Twelve lifts covering every major muscle group.
            </p>
          </div>

          {/* Challenge C1: Sort By Dropdown */}
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-zinc-400">Sort By</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "duration" | "calories" | "rating")}
                className="appearance-none bg-[#111418] border border-white/8 rounded-lg pl-3.5 pr-9 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#b8f200] cursor-pointer"
              >
                <option value="duration">Duration</option>
                <option value="calories">Calories</option>
                <option value="rating">Rating</option>
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center text-zinc-400 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#b8f200]" />
            <p>Loading workouts…</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedWorkouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}