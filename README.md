# FitLog — Workout Library

FitLog is a dark-themed workout library and daily training planner built with Next.js (App Router) and Tailwind CSS. Users can browse exercises from the FitLog API, inspect detailed movement specs and instructions, build a capped 5-lift daily plan, save lifts for later, and track live training metrics.

## Technologies Used
- **Next.js (App Router)** — Routing, layouts, dynamic detail pages (`/workouts/[id]`), and custom 404 handling
- **React & TypeScript** — Component architecture, context state management, and type safety
- **Tailwind CSS** — Dark responsive UI, Figma-matched styling, and utility layouts
- **Lucide React** — Icons for navigation, stats, sorting, and action buttons
- **React Hot Toast** — Toast notifications for plan updates, saves, completion, and cap alerts

## Key Features
1. **Responsive Workout Library**: Displays all workouts from the FitLog API (with alternative API fallback) in a responsive 3-column grid featuring category pills, equipment, duration, calories, and ratings.
2. **Workout Details Page**: Two-column layout with workout media, category tags, key specs table (Equipment, Difficulty, Sets, Reps, Duration, Calories, Rating), 4-step instructions, and Add to Plan / Save for Later actions.
3. **My Plan & Live Metrics**: Tracks **Exercises**, **Minutes**, and **Calories** in real time with **Today's Plan** (5-lift daily cap) and **Saved** tabs, empty states, and navbar badge counters.
4. **Completion, Removal & Sorting**: Supports **Sort By** (Duration, Calories, Rating), **Mark as Done** toggling, **View Details** navigation, and item removal with toast feedback.
5. **Persistence & Deployment Ready**: Persists Today's Plan and Saved items in `localStorage`, includes loading states and a custom `404` page, and supports clean reloads after deployment.

## Setup & Run Locally
```bash
npm install
npm run dev