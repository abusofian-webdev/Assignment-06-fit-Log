export interface Workout {
  id: string | number;
  name?: string;
  title?: string;
  description?: string;
  subtitle?: string;
  image?: string;
  thumbnail?: string;
  categories?: string[];
  category?: string | string[];
  tags?: string[];
  equipment?: string | string[];
  difficulty?: string;
  sets?: number | string;
  reps?: string | number;
  duration?: number | string;
  calories?: number | string;
  rating?: number | string;
  instructions?: string[];
  completed?: boolean;
}