import { createContext, useContext, useState, ReactNode } from 'react';

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  done: boolean;
}

export interface WorkoutPlan {
  id: number;
  name: string;
  duration: string;
  calories: number;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  color: string;
  emoji: string;
  exercises: Exercise[];
}

export interface MealItem {
  name: string;
  calories: number;
}

export interface Meal {
  type: string;
  time: string;
  color: string;
  emoji: string;
  items: MealItem[];
}

export interface Goal {
  id: number;
  title: string;
  description: string;
  iconName: string;
  color: string;
  current: number;
  target: number;
  unit: string;
  deadline: string;
  category: string;
}

export interface UserProfile {
  name: string;
  email: string;
  age: string;
  weight: string;
  height: string;
  objective: string;
  level: string;
}

interface AppContextType {
  workoutPlans: WorkoutPlan[];
  addWorkoutPlan: (plan: Omit<WorkoutPlan, 'id'>) => void;
  toggleExerciseDone: (planId: number, exIndex: number) => void;
  meals: Meal[];
  addFoodToMeal: (mealType: string, item: MealItem) => void;
  totalCaloriesToday: number;
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  water: number;
  addWater: (ml: number) => void;
  completedWorkouts: number;
  weeklyCaloriesBurned: number;
  addCompletedWorkout: (calories: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const initialWorkouts: WorkoutPlan[] = [
  {
    id: 1, name: 'HIIT Explosivo', duration: '30 min', calories: 450,
    level: 'Avanzado', color: '#EF4444', emoji: '🔥',
    exercises: [
      { name: 'Burpees', sets: 4, reps: '15 reps', done: false },
      { name: 'Mountain Climbers', sets: 3, reps: '30 seg', done: false },
      { name: 'Jump Squats', sets: 4, reps: '20 reps', done: false },
      { name: 'Box Jumps', sets: 3, reps: '12 reps', done: false },
    ],
  },
  {
    id: 2, name: 'Fuerza — Tren Superior', duration: '45 min', calories: 320,
    level: 'Intermedio', color: '#A855F7', emoji: '💪',
    exercises: [
      { name: 'Press de Banca', sets: 4, reps: '10 reps', done: false },
      { name: 'Remo con Barra', sets: 4, reps: '10 reps', done: false },
      { name: 'Press Militar', sets: 3, reps: '12 reps', done: false },
      { name: 'Curl de Bíceps', sets: 3, reps: '15 reps', done: false },
      { name: 'Tríceps en Polea', sets: 3, reps: '15 reps', done: false },
    ],
  },
  {
    id: 3, name: 'Cardio & Core', duration: '25 min', calories: 280,
    level: 'Principiante', color: '#22D3EE', emoji: '🏃',
    exercises: [
      { name: 'Caminata en Cinta', sets: 1, reps: '10 min', done: false },
      { name: 'Planchas', sets: 3, reps: '40 seg', done: false },
      { name: 'Crunches', sets: 3, reps: '20 reps', done: false },
      { name: 'Leg Raises', sets: 3, reps: '15 reps', done: false },
    ],
  },
];

const initialMeals: Meal[] = [
  {
    type: 'Desayuno', time: '08:15', color: '#F59E0B', emoji: '🌅',
    items: [
      { name: 'Avena con frutas', calories: 320 },
      { name: 'Café negro', calories: 5 },
      { name: 'Plátano', calories: 95 },
    ],
  },
  {
    type: 'Almuerzo', time: '13:30', color: '#EF4444', emoji: '☀️',
    items: [
      { name: 'Pechuga de pollo', calories: 350 },
      { name: 'Arroz integral', calories: 220 },
      { name: 'Ensalada', calories: 110 },
    ],
  },
  {
    type: 'Merienda', time: '17:00', color: '#22D3EE', emoji: '🍎',
    items: [
      { name: 'Batido de proteínas', calories: 150 },
      { name: 'Almendras', calories: 60 },
    ],
  },
  {
    type: 'Cena', time: '20:30', color: '#A855F7', emoji: '🌙',
    items: [
      { name: 'Salmón al horno', calories: 280 },
      { name: 'Verduras asadas', calories: 120 },
      { name: 'Quinoa', calories: 120 },
    ],
  },
];

const initialGoals: Goal[] = [
  { id: 1, title: 'Perder 5 kg', description: 'Reducción de peso corporal', iconName: 'Scale', color: '#EF4444', current: 3.1, target: 5, unit: 'kg', deadline: '30 Jun 2026', category: 'Peso' },
  { id: 2, title: '10,000 pasos diarios', description: 'Actividad física constante', iconName: 'Footprints', color: '#F59E0B', current: 7800, target: 10000, unit: 'pasos', deadline: 'Diario', category: 'Cardio' },
  { id: 3, title: 'Entrenar 5 días/semana', description: 'Consistencia de entrenamiento', iconName: 'Dumbbell', color: '#A855F7', current: 3, target: 5, unit: 'días', deadline: 'Semanal', category: 'Fuerza' },
  { id: 4, title: 'Quemar 3,000 kcal/sem', description: 'Gasto calórico semanal', iconName: 'Flame', color: '#EF4444', current: 2150, target: 3000, unit: 'kcal', deadline: 'Semanal', category: 'Cardio' },
  { id: 5, title: 'FC máxima: 185 bpm', description: 'Zona aeróbica máxima', iconName: 'Heart', color: '#EC4899', current: 162, target: 185, unit: 'bpm', deadline: '1 May 2026', category: 'Salud' },
];

const initialProfile: UserProfile = {
  name: 'Jose Alvarez',
  email: 'jose.alvarez@email.com',
  age: '25',
  weight: '74.9',
  height: '173',
  objective: 'Perder peso',
  level: 'Intermedio',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>(initialWorkouts);
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [water, setWater] = useState(1800);
  const [completedWorkouts, setCompletedWorkouts] = useState(5);
  const [weeklyCaloriesBurned, setWeeklyCaloriesBurned] = useState(2150);

  const addWorkoutPlan = (plan: Omit<WorkoutPlan, 'id'>) => {
    setWorkoutPlans(prev => [{ ...plan, id: Date.now() }, ...prev]);
  };

  const toggleExerciseDone = (planId: number, exIndex: number) => {
    setWorkoutPlans(prev => prev.map(plan =>
      plan.id !== planId ? plan : {
        ...plan,
        exercises: plan.exercises.map((ex, i) =>
          i === exIndex ? { ...ex, done: !ex.done } : ex
        ),
      }
    ));
  };

  const totalCaloriesToday = meals.reduce(
    (sum, meal) => sum + meal.items.reduce((s, item) => s + item.calories, 0), 0
  );

  const addFoodToMeal = (mealType: string, item: MealItem) => {
    setMeals(prev => prev.map(meal =>
      meal.type !== mealType ? meal : { ...meal, items: [...meal.items, item] }
    ));
  };

  const addGoal = (goal: Omit<Goal, 'id'>) => {
    setGoals(prev => [{ ...goal, id: Date.now() }, ...prev]);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const addWater = (ml: number) => {
    setWater(prev => Math.min(prev + ml, 3000));
  };

  const addCompletedWorkout = (calories: number) => {
    setCompletedWorkouts(prev => prev + 1);
    setWeeklyCaloriesBurned(prev => prev + calories);
  };

  return (
    <AppContext.Provider value={{
      workoutPlans, addWorkoutPlan, toggleExerciseDone,
      meals, addFoodToMeal, totalCaloriesToday,
      goals, addGoal,
      profile, updateProfile,
      water, addWater,
      completedWorkouts, weeklyCaloriesBurned, addCompletedWorkout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
