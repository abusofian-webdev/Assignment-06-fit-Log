import { Dumbbell } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-zinc-800 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display text-xl font-bold tracking-wider text-white">
          <Dumbbell className="w-5 h-5 text-[#ccff00]" />
          FITLOG
        </div>
        <p className="text-zinc-500 text-sm text-center sm:text-right">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}