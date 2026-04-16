import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Workouts } from './components/Workouts';
import { Nutrition } from './components/Nutrition';
import { Goals } from './components/Goals';
import { Profile } from './components/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'workouts', Component: Workouts },
      { path: 'nutrition', Component: Nutrition },
      { path: 'goals', Component: Goals },
      { path: 'profile', Component: Profile },
    ],
  },
]);
