import { useState } from 'react';
import {
  User, Bell, Moon, ChevronRight, Activity, Shield, HelpCircle,
  LogOut, Edit3, Award, Zap, X, BedDouble, Check,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

// ─── Card ─────────────────────────────────────────────────────────────────────

const Card = ({ children, className = '', style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`rounded-2xl p-4 ${className}`}
    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', ...style }}>
    {children}
  </div>
);

// ─── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({ value, onChange, color }: { value: boolean; onChange: (v: boolean) => void; color: string }) {
  return (
    <button onClick={() => onChange(!value)}
      className="relative w-11 h-6 rounded-full transition-all duration-300"
      style={{ background: value ? color : 'rgba(255,255,255,0.12)' }}>
      <div className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
        style={{ background: '#fff', left: value ? '22px' : '2px', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
    </button>
  );
}

// ─── EditProfileModal ─────────────────────────────────────────────────────────

function EditProfileModal({ onClose }: { onClose: () => void }) {
  const { profile, updateProfile } = useApp();
  const [form, setForm] = useState({ ...profile });

  const set = (field: string, value: string) => setForm(p => ({ ...p, [field]: value }));

  const handleSave = () => {
    if (!form.name.trim()) { toast.error('El nombre no puede estar vacío'); return; }
    updateProfile(form);
    toast.success('✅ Perfil actualizado');
    onClose();
  };

  const objectives = ['Perder peso', 'Ganar músculo', 'Mantener peso', 'Mejorar resistencia', 'Bienestar general'];
  const levels = ['Principiante', 'Intermedio', 'Avanzado'];

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[92vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Editar Perfil</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {[
            { label: 'NOMBRE', field: 'name', placeholder: 'Tu nombre' },
            { label: 'EMAIL', field: 'email', placeholder: 'tu@email.com' },
          ].map(({ label, field, placeholder }) => (
            <div key={field}>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>{label}</label>
              <input value={(form as any)[field]} onChange={e => set(field, e.target.value)}
                placeholder={placeholder}
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
            </div>
          ))}

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'EDAD', field: 'age', suffix: 'años', placeholder: '28' },
              { label: 'PESO', field: 'weight', suffix: 'kg', placeholder: '75' },
              { label: 'ALTURA', field: 'height', suffix: 'cm', placeholder: '175' },
            ].map(({ label, field, suffix, placeholder }) => (
              <div key={field}>
                <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>{label}</label>
                <div className="relative mt-1">
                  <input type="number" value={(form as any)[field]} onChange={e => set(field, e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.82rem' }} />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2"
                    style={{ color: 'rgba(240,240,245,0.3)', fontSize: '0.65rem' }}>{suffix}</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>OBJETIVO</label>
            <div className="flex flex-col gap-1.5 mt-1">
              {objectives.map(obj => (
                <button key={obj} onClick={() => set('objective', obj)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl transition-all"
                  style={{
                    background: form.objective === obj ? 'rgba(168,85,247,0.15)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${form.objective === obj ? 'rgba(168,85,247,0.4)' : 'rgba(255,255,255,0.07)'}`,
                  }}>
                  <span style={{ color: form.objective === obj ? '#A855F7' : 'rgba(240,240,245,0.6)', fontSize: '0.82rem' }}>
                    {obj}
                  </span>
                  {form.objective === obj && <Check size={14} style={{ color: '#A855F7' }} />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>NIVEL</label>
            <div className="flex gap-2 mt-1">
              {levels.map(lv => (
                <button key={lv} onClick={() => set('level', lv)}
                  className="flex-1 py-2.5 rounded-xl transition-all"
                  style={{
                    background: form.level === lv ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${form.level === lv ? '#A855F7' : 'rgba(255,255,255,0.08)'}`,
                    color: form.level === lv ? '#A855F7' : 'rgba(240,240,245,0.5)',
                    fontSize: '0.75rem', fontWeight: 600,
                  }}>{lv}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pb-2">
            <button onClick={onClose}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(240,240,245,0.6)', fontSize: '0.85rem', fontWeight: 600 }}>
              Cancelar
            </button>
            <button onClick={handleSave}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)', color: '#fff', fontSize: '0.85rem', fontWeight: 700 }}>
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LogoutModal ──────────────────────────────────────────────────────────────

function LogoutModal({ onClose }: { onClose: () => void }) {
  const handleConfirm = () => {
    toast.success('Has cerrado sesión correctamente', { description: 'Hasta pronto 👋' });
    onClose();
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-sm rounded-3xl p-6 text-center"
        style={{ background: '#18181E', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>👋</div>
        <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1.1rem' }}>¿Cerrar sesión?</p>
        <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.82rem', marginTop: 6, marginBottom: 20 }}>
          Tu progreso está guardado. Puedes volver cuando quieras.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose}
            className="flex-1 py-3 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(240,240,245,0.7)', fontWeight: 600, fontSize: '0.85rem' }}>
            Cancelar
          </button>
          <button onClick={handleConfirm}
            className="flex-1 py-3 rounded-2xl"
            style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444', fontWeight: 700, fontSize: '0.85rem', border: '1px solid rgba(239,68,68,0.3)' }}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ActivityModal ────────────────────────────────────────────────────────────

function ActivityModal({ onClose }: { onClose: () => void }) {
  const { completedWorkouts, weeklyCaloriesBurned } = useApp();
  const stats = [
    { label: 'Entrenamientos totales', value: String(completedWorkouts + 119), icon: '🏋️', color: '#A855F7' },
    { label: 'Calorías quemadas (sem)', value: `${weeklyCaloriesBurned.toLocaleString()} kcal`, icon: '🔥', color: '#EF4444' },
    { label: 'Distancia recorrida', value: '48.3 km', icon: '🏃', color: '#22D3EE' },
    { label: 'Tiempo activo total', value: '86 h', icon: '⏱️', color: '#F59E0B' },
    { label: 'Racha máxima', value: '14 días', icon: '⚡', color: '#4ADE80' },
    { label: 'Nivel fitness', value: 'Intermedio+', icon: '📈', color: '#EC4899' },
  ];
  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[85vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Actividad & Salud</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 gap-3 pb-8">
          {stats.map((s, i) => (
            <div key={i} className="rounded-2xl p-4"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{s.icon}</div>
              <p style={{ color: s.color, fontWeight: 800, fontSize: '1rem' }}>{s.value}</p>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.68rem', marginTop: 2 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── NotificationsModal ───────────────────────────────────────────────────────

function NotificationsModal({ onClose }: { onClose: () => void }) {
  const [reminders, setReminders] = useState({
    workout: true,
    water: true,
    meals: false,
    goals: true,
    weekly: false,
  });
  const toggle = (key: keyof typeof reminders) =>
    setReminders(p => ({ ...p, [key]: !p[key] }));

  const items = [
    { key: 'workout' as const, label: 'Recordatorio de entreno', sub: 'Todos los días a las 7:00', color: '#A855F7' },
    { key: 'water' as const, label: 'Hidratación', sub: 'Cada 2 horas', color: '#22D3EE' },
    { key: 'meals' as const, label: 'Hora de comidas', sub: 'Desayuno, almuerzo y cena', color: '#F59E0B' },
    { key: 'goals' as const, label: 'Progreso de objetivos', sub: 'Resumen diario', color: '#4ADE80' },
    { key: 'weekly' as const, label: 'Informe semanal', sub: 'Cada lunes por la mañana', color: '#EC4899' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[85vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Notificaciones</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>
        <div className="px-5 py-4 space-y-3 pb-8">
          {items.map(item => (
            <div key={item.key} className="flex items-center gap-3 py-2">
              <div className="flex-1">
                <p style={{ color: '#F0F0F5', fontWeight: 600, fontSize: '0.85rem' }}>{item.label}</p>
                <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.7rem' }}>{item.sub}</p>
              </div>
              <Toggle value={reminders[item.key]} onChange={() => toggle(item.key)} color={item.color} />
            </div>
          ))}
          <button onClick={() => { toast.success('Preferencias de notificaciones guardadas'); onClose(); }}
            className="w-full mt-4 py-3 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
            Guardar preferencias
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SleepModal ───────────────────────────────────────────────────────────────

function SleepModal({ onClose }: { onClose: () => void }) {
  const [bedtime, setBedtime] = useState('22:30');
  const [wakeup, setWakeup] = useState('06:30');

  const computeHours = () => {
    const [bh, bm] = bedtime.split(':').map(Number);
    const [wh, wm] = wakeup.split(':').map(Number);
    let mins = (wh * 60 + wm) - (bh * 60 + bm);
    if (mins < 0) mins += 24 * 60;
    return (mins / 60).toFixed(1);
  };

  const sleepData = [
    { day: 'Lun', h: 7.2 }, { day: 'Mar', h: 6.8 }, { day: 'Mié', h: 8.1 },
    { day: 'Jue', h: 6.5 }, { day: 'Vie', h: 7.8 }, { day: 'Sáb', h: 9.0 }, { day: 'Dom', h: 7.4 },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[88vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Seguimiento de Sueño</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>
        <div className="px-5 py-4 space-y-5 pb-8">
          {/* Hours computed */}
          <div className="text-center py-4 rounded-2xl"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)' }}>
            <p style={{ fontSize: '3rem', fontWeight: 800, color: '#818CF8', lineHeight: 1 }}>{computeHours()}h</p>
            <p style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.78rem', marginTop: 4 }}>Horas de sueño estimadas</p>
            <p style={{ fontSize: '1.5rem', marginTop: 6 }}>
              {Number(computeHours()) >= 7 ? '😴 Excelente' : Number(computeHours()) >= 6 ? '😪 Aceptable' : '😫 Insuficiente'}
            </p>
          </div>
          {/* Time pickers */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>🌙 HORA DE DORMIR</label>
              <input type="time" value={bedtime} onChange={e => setBedtime(e.target.value)}
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '1rem', fontWeight: 700 }} />
            </div>
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>☀️ HORA DE DESPERTAR</label>
              <input type="time" value={wakeup} onChange={e => setWakeup(e.target.value)}
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '1rem', fontWeight: 700 }} />
            </div>
          </div>
          {/* Weekly bars */}
          <div>
            <p style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem', fontWeight: 600, marginBottom: 8 }}>ESTA SEMANA</p>
            <div className="flex items-end justify-between gap-1" style={{ height: 80 }}>
              {sleepData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-lg transition-all"
                    style={{
                      height: `${(d.h / 10) * 64}px`,
                      background: d.h >= 7 ? 'linear-gradient(180deg, #818CF8, #6366F1)' : 'rgba(255,255,255,0.15)',
                    }} />
                  <span style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.6rem' }}>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => { toast.success('Horario de sueño guardado ✨'); onClose(); }}
            className="w-full py-3 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #6366F1, #818CF8)', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
            Guardar horario
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Profile page ─────────────────────────────────────────────────────────────

export function Profile() {
  const { profile, completedWorkouts, weeklyCaloriesBurned } = useApp();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const personalInfo = [
    { label: 'Edad', value: `${profile.age} años` },
    { label: 'Peso actual', value: `${profile.weight} kg` },
    { label: 'Altura', value: `${profile.height} cm` },
    { label: 'IMC', value: (Number(profile.weight) / Math.pow(Number(profile.height) / 100, 2)).toFixed(1) },
    { label: 'Objetivo', value: profile.objective },
    { label: 'Nivel', value: profile.level },
  ];

  const menuItems = [
    { id: 'actividad', icon: Activity, label: 'Actividad & Salud', sub: 'Ver métricas detalladas', color: '#A855F7' },
    { id: 'notificaciones', icon: Bell, label: 'Notificaciones', sub: 'Recordatorios activos', color: '#F59E0B' },
    { id: 'sueno', icon: BedDouble, label: 'Sueño', sub: 'Análisis y calidad', color: '#22D3EE' },
    { id: 'privacidad', icon: Shield, label: 'Privacidad', sub: 'Datos y permisos', color: '#4ADE80' },
    { id: 'ayuda', icon: HelpCircle, label: 'Ayuda & Soporte', sub: 'Preguntas frecuentes', color: '#EC4899' },
  ];

  const handleMenuItem = (id: string) => {
    if (id === 'privacidad') {
      toast.info('Configuración de privacidad', { description: 'Tus datos están protegidos y nunca se comparten.' });
    } else if (id === 'ayuda') {
      toast.info('Centro de ayuda', { description: 'Contacta con soporte en support@fittrack.app' });
    } else {
      setActiveModal(id);
    }
  };

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#F0F0F5' }}>Mi Perfil</h1>
          <button onClick={() => setActiveModal('editar')}
            className="px-3 py-1.5 rounded-xl flex items-center gap-1.5"
            style={{ background: 'rgba(168,85,247,0.15)', color: '#A855F7', fontSize: '0.75rem', fontWeight: 600, border: '1px solid rgba(168,85,247,0.25)' }}>
            <Edit3 size={13} /> Editar
          </button>
        </div>

        {/* Avatar + name */}
        <Card style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(99,102,241,0.08))', borderColor: 'rgba(168,85,247,0.2)' }}>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl overflow-hidden"
                style={{ border: '2px solid rgba(168,85,247,0.5)' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1561532325-7d5231a2dede?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
                  alt="Profile"
                  className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: '#4ADE80', border: '2px solid #0D0D14' }}>
                <span style={{ fontSize: '0.6rem' }}>✓</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h2 style={{ color: '#F0F0F5', fontWeight: 800, fontSize: '1.15rem' }}>{profile.name}</h2>
              <p style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.78rem' }}>{profile.email}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <div className="px-2.5 py-1 rounded-full flex items-center gap-1"
                  style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)', fontSize: '0.65rem', color: '#fff', fontWeight: 700 }}>
                  <Zap size={10} fill="white" /> PRO
                </div>
                <div className="px-2.5 py-1 rounded-full flex items-center gap-1"
                  style={{ background: 'rgba(245,158,11,0.2)', fontSize: '0.65rem', color: '#F59E0B', fontWeight: 700 }}>
                  <Award size={10} /> Nivel 12
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Entrenos', value: String(completedWorkouts + 119), color: '#A855F7' },
            { label: 'Racha', value: '12d', color: '#EF4444' },
            { label: 'kcal', value: `${Math.round(weeklyCaloriesBurned / 1000)}k`, color: '#F59E0B' },
            { label: 'Kg - peso', value: '4.5', color: '#4ADE80' },
          ].map((s, i) => (
            <Card key={i} className="text-center p-3">
              <p style={{ color: s.color, fontWeight: 800, fontSize: '1.05rem', lineHeight: 1 }}>{s.value}</p>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.58rem', marginTop: 3 }}>{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Personal Info */}
        <Card className="p-0 overflow-hidden">
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.85rem' }}>Información Personal</p>
          </div>
          <div className="grid grid-cols-2">
            {personalInfo.map((info, i) => (
              <div key={i} className="px-4 py-3"
                style={{
                  borderBottom: i < personalInfo.length - 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                }}>
                <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.65rem' }}>{info.label}</p>
                <p style={{ color: '#F0F0F5', fontWeight: 600, fontSize: '0.82rem', marginTop: 1 }}>{info.value}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Preferences */}
        <Card className="space-y-3">
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>Preferencias</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.2)' }}>
              <Moon size={16} style={{ color: '#6366F1' }} />
            </div>
            <p style={{ color: '#F0F0F5', fontSize: '0.82rem', flex: 1 }}>Modo Oscuro</p>
            <Toggle value={darkMode} onChange={setDarkMode} color="#6366F1" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.2)' }}>
              <Bell size={16} style={{ color: '#F59E0B' }} />
            </div>
            <p style={{ color: '#F0F0F5', fontSize: '0.82rem', flex: 1 }}>Notificaciones</p>
            <Toggle value={notifications} onChange={setNotifications} color="#F59E0B" />
          </div>
        </Card>

        {/* Menu items */}
        <Card className="p-0 overflow-hidden">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => handleMenuItem(item.id)}
                className="w-full flex items-center gap-3 px-4 py-3.5 transition-all text-left"
                style={{
                  borderBottom: i < menuItems.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: 'transparent',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${item.color}18` }}>
                  <Icon size={17} style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ color: '#F0F0F5', fontWeight: 600, fontSize: '0.82rem' }}>{item.label}</p>
                  <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.68rem' }}>{item.sub}</p>
                </div>
                <ChevronRight size={14} style={{ color: 'rgba(240,240,245,0.25)' }} />
              </button>
            );
          })}
        </Card>

        {/* Logout */}
        <button onClick={() => setActiveModal('logout')}
          className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
          style={{ background: 'rgba(239,68,68,0.1)', color: '#EF4444', fontWeight: 700, fontSize: '0.85rem', border: '1px solid rgba(239,68,68,0.2)' }}>
          <LogOut size={16} /> Cerrar Sesión
        </button>

        <div className="text-center pb-2">
          <p style={{ color: 'rgba(240,240,245,0.2)', fontSize: '0.65rem' }}>FitTrack v2.4.1 · © 2026</p>
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'editar' && <EditProfileModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'logout' && <LogoutModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'actividad' && <ActivityModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'notificaciones' && <NotificationsModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'sueno' && <SleepModal onClose={() => setActiveModal(null)} />}
    </>
  );
}
