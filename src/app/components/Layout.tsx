import { Outlet, NavLink, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Dumbbell,
  Salad,
  Target,
  User,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Inicio', icon: LayoutDashboard },
  { to: '/workouts', label: 'Ejercicios', icon: Dumbbell },
  { to: '/nutrition', label: 'Nutrición', icon: Salad },
  { to: '/goals', label: 'Objetivos', icon: Target },
  { to: '/profile', label: 'Perfil', icon: User },
];

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0D0D14', color: '#F0F0F5' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-4 py-3"
        style={{ background: 'rgba(13,13,20,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
          >
            <Dumbbell size={16} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em', color: '#F0F0F5' }}>
            FitTrack
          </span>
        </div>
        <div
          className="text-xs px-3 py-1 rounded-full"
          style={{ background: 'rgba(168,85,247,0.15)', color: '#A855F7', border: '1px solid rgba(168,85,247,0.3)' }}
        >
          Pro
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 py-2"
        style={{
          background: 'rgba(18,18,28,0.96)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all duration-200"
              style={{
                color: isActive ? '#A855F7' : 'rgba(240,240,245,0.45)',
                background: isActive ? 'rgba(168,85,247,0.12)' : 'transparent',
              }}
            >
              <Icon size={22} strokeWidth={isActive ? 2.2 : 1.7} />
              <span style={{ fontSize: '0.65rem', fontWeight: isActive ? 600 : 400 }}>{label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
