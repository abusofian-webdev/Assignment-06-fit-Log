"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell } from "lucide-react";
import { usePlan } from "@/context/PlanContext";

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = usePlan();

  const isWorkoutsActive = pathname === "/" || pathname.startsWith("/workouts");
  const isPlanActive = pathname === "/my-plan";

  return (
    <header className="sticky top-0 z-50 bg-[#090b0d]/95 backdrop-blur-md border-b border-white/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-wider text-white"
        >
          <Dumbbell className="w-5 h-5 text-[#b8f200] -rotate-45" />
          <span>FITLOG</span>
        </Link>

        
        <nav className="flex items-center gap-2 sm:gap-4 text-sm">
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full transition ${
              isWorkoutsActive
                ? "bg-[#1a2408] text-[#b8f200] font-medium"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Workouts
          </Link>
          <Link
            href="/my-plan"
            className={`px-4 py-1.5 rounded-full transition ${
              isPlanActive
                ? "bg-[#1a2408] text-[#b8f200] font-medium"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            My Plan
          </Link>
        </nav>

        {/* Right: Plan & Saved Counters */}
        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <Link href="/my-plan" className="flex items-center gap-1.5 text-zinc-200 hover:text-white">
            <span>Plan</span>
            <span className="w-5 h-5 rounded-full bg-[#b8f200] text-black font-bold text-[11px] flex items-center justify-center">
              {plan.length}
            </span>
          </Link>
          <Link href="/my-plan" className="flex items-center gap-1.5 text-zinc-400 hover:text-white">
            <span>Saved</span>
            <span className="w-5 h-5 rounded-full border border-zinc-600 text-zinc-200 font-semibold text-[11px] flex items-center justify-center">
              {saved.length}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}