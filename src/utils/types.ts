export type Habit = {
  id: string;
  name: string;
  completedDays: string[];
  streak: number;
};

export type Theme = "light" | "dark";
