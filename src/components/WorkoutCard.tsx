import Link from "next/link";
import { Clock, Flame, Star } from "lucide-react";
import { Workout } from "@/types/workout";
import {
  getWorkoutCalories,
  getWorkoutDuration,
  getWorkoutEquipment,
  getWorkoutRating,
  getWorkoutTags,
  getWorkoutTitle,
} from "@/lib/api";

export default function WorkoutCard({ workout }: { workout: Workout }) {
  const tags = getWorkoutTags(workout);
  const title = getWorkoutTitle(workout);
  const equipment = getWorkoutEquipment(workout);

  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="group bg-[#111418] border border-white/8 rounded-2xl p-3.5 hover:border-[#b8f200]/50 transition flex flex-col"
    >
      <div className="aspect-16/10 bg-zinc-950 rounded-xl overflow-hidden mb-3.5">
        <img
          src={
            workout.image ||
            workout.thumbnail ||
            "https://placehold.co/600x400/18181b/b8f200?text=FITLOG"
          }
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-2.5 min-h-5">
        {tags.slice(0, 3).map((tag, i) => (
          <span
            key={`${tag}-${i}`}
            className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#b8f200] text-black leading-tight"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#b8f200] transition">
        {title}
      </h3>
      <p className="text-zinc-400 text-xs mt-0.5 mb-4">{equipment}</p>

      <div className="mt-auto flex items-center gap-4 text-xs text-zinc-300">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          <span>{getWorkoutDuration(workout)}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Flame className="w-3.5 h-3.5 text-zinc-400" />
          <span>{getWorkoutCalories(workout)}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5 text-zinc-400" />
          <span>{getWorkoutRating(workout)}</span>
        </span>
      </div>
    </Link>
  );
}