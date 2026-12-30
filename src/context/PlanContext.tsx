"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Workout } from "@/types/workout";
import toast from "react-hot-toast";

interface PlanContextType {
  plan: Workout[];
  saved: Workout[];
  addToPlan: (workout: Workout) => void;
  saveForLater: (workout: Workout) => void;
  removeFromPlan: (id: string | number) => void;
  removeFromSaved: (id: string | number) => void;
  toggleDone: (id: string | number) => void;
  isLoaded: boolean;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlan] = useState<Workout[]>([]);
  const [saved, setSaved] = useState<Workout[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedPlan = localStorage.getItem("fitlog_plan");
    const storedSaved = localStorage.getItem("fitlog_saved");
    if (storedPlan) setPlan(JSON.parse(storedPlan));
    if (storedSaved) setSaved(JSON.parse(storedSaved));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem("fitlog_plan", JSON.stringify(plan));
  }, [plan, isLoaded]);

  useEffect(() => {
    if (isLoaded) localStorage.setItem("fitlog_saved", JSON.stringify(saved));
  }, [saved, isLoaded]);

  const addToPlan = (workout: Workout) => {
    if (plan.some((item) => String(item.id) === String(workout.id))) {
      toast.error("Already in today's plan");
      return;
    }
    if (plan.length >= 5) {
      toast.error("Cap reached: Maximum 5 lifts for today!");
      return;
    }
    setPlan((prev) => [...prev, { ...workout, completed: false }]);
    toast.success("Added to today's plan");
  };

  const saveForLater = (workout: Workout) => {
    if (saved.some((item) => String(item.id) === String(workout.id))) {
      toast.error("Already saved for later");
      return;
    }
    setSaved((prev) => [...prev, workout]);
    toast.success("Saved for later");
  };

  const removeFromPlan = (id: string | number) => {
    setPlan((prev) => prev.filter((item) => String(item.id) !== String(id)));
    toast.success("Removed from today's plan");
  };

  const removeFromSaved = (id: string | number) => {
    setSaved((prev) => prev.filter((item) => String(item.id) !== String(id)));
    toast.success("Removed from saved");
  };

  const toggleDone = (id: string | number) => {
    setPlan((prev) =>
      prev.map((item) => {
        if (String(item.id) === String(id)) {
          const nextState = !item.completed;
          toast.success(nextState ? "Marked as done!" : "Marked as incomplete");
          return { ...item, completed: nextState };
        }
        return item;
      })
    );
  };

  return (
    <PlanContext.Provider
      value={{
        plan,
        saved,
        addToPlan,
        saveForLater,
        removeFromPlan,
        removeFromSaved,
        toggleDone,
        isLoaded,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used within PlanProvider");
  return ctx;
}