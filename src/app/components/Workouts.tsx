import { useState, useEffect, useRef } from 'react';
import {
  Plus, Timer, Flame, ChevronDown, ChevronUp, Play, CheckCircle2,
  Dumbbell, X, Pause, Square, Trash2, RotateCcw,
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp, WorkoutPlan } from '../context/AppContext';
import { toast } from 'sonner';

// ─── helpers ────────────────────────────────────────────────────────────────

const fmtTime = (s: number) => {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
};

const muscleData = [
  { muscle: 'Pecho', value: 80 },
  { muscle: 'Espalda', value: 65 },
  { muscle: 'Piernas', value: 90 },
  { muscle: 'Hombros', value: 55 },
  { muscle: 'Bíceps', value: 70 },
  { muscle: 'Core', value: 75 },
];

const levelColors: Record<string, string> = {
  Principiante: '#22D3EE',
  Intermedio: '#A855F7',
  Avanzado: '#EF4444',
};

const EMOJIS = ['🏋️', '🔥', '💪', '🏃', '🧘', '⚽', '🏊', '🚴', '🥊', '🤸'];

// ─── Card ────────────────────────────────────────────────────────────────────

const Card = ({ children, className = '', style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`rounded-2xl p-4 ${className}`}
    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', ...style }}>
    {children}
  </div>
);

// ─── WorkoutTimerModal ───────────────────────────────────────────────────────

function WorkoutTimerModal({ plan, onClose }: { plan: WorkoutPlan; onClose: () => void }) {
  const { addCompletedWorkout } = useApp();
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [localExercises, setLocalExercises] = useState(
    plan.exercises.map(e => ({ ...e, done: false }))
  );
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused || finished) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => setElapsed(p => p + 1), 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, finished]);

  const doneCount = localExercises.filter(e => e.done).length;
  const progress = (doneCount / localExercises.length) * 100;

  const toggleEx = (i: number) => {
    setLocalExercises(prev => prev.map((ex, idx) => idx === i ? { ...ex, done: !ex.done } : ex));
  };

  const handleFinish = () => {
    setFinished(true);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleSave = () => {
    addCompletedWorkout(plan.calories);
    toast.success(`¡Entrenamiento completado! 🎉`, {
      description: `${plan.name} · ${fmtTime(elapsed)} · ${plan.calories} kcal`,
    });
    onClose();
  };

  const handleAbort = () => {
    if (elapsed > 0) {
      if (!window.confirm('¿Abandonar el entrenamiento?')) return;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex flex-col" style={{ background: '#0D0D14' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <button onClick={handleAbort}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.08)' }}>
          <X size={18} style={{ color: '#F0F0F5' }} />
        </button>
        <div className="text-center">
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.9rem' }}>{plan.emoji} {plan.name}</p>
          <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.68rem' }}>{plan.level}</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: paused ? 'rgba(245,158,11,0.2)' : `${plan.color}25` }}>
          <span style={{ fontSize: '0.62rem', color: paused ? '#F59E0B' : plan.color, fontWeight: 700 }}>
            {paused ? 'PAUSA' : 'LIVE'}
          </span>
        </div>
      </div>

      {/* Timer display */}
      {!finished && (
        <div className="flex flex-col items-center py-8">
          <p style={{ fontSize: '4.5rem', fontWeight: 800, color: '#F0F0F5', letterSpacing: '-0.04em', lineHeight: 1 }}>
            {fmtTime(elapsed)}
          </p>
          <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.75rem', marginTop: 4 }}>Tiempo transcurrido</p>
          <div className="flex items-center gap-3 mt-5">
            <span style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.78rem' }}>
              {doneCount}/{localExercises.length} ejercicios
            </span>
            <div className="w-28 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: plan.color }} />
            </div>
            <span style={{ color: plan.color, fontSize: '0.78rem', fontWeight: 700 }}>{Math.round(progress)}%</span>
          </div>
        </div>
      )}

      {/* Completion screen */}
      {finished && (
        <div className="flex flex-col items-center py-10 px-6 text-center">
          <div style={{ fontSize: '4rem' }}>🎉</div>
          <p style={{ color: '#F0F0F5', fontWeight: 800, fontSize: '1.4rem', marginTop: 12 }}>
            ¡Entrenamiento completado!
          </p>
          <div className="flex justify-center gap-8 my-6">
            {[
              { label: 'Tiempo', value: fmtTime(elapsed), color: plan.color },
              { label: 'Calorías', value: `${plan.calories}`, color: '#EF4444' },
              { label: 'Ejercicios', value: `${doneCount}`, color: '#4ADE80' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p style={{ color: s.color, fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>{s.value}</p>
                <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.7rem', marginTop: 2 }}>{s.label}</p>
              </div>
            ))}
          </div>
          <button onClick={handleSave}
            className="w-full py-4 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #4ADE80, #22D3EE)', color: '#0D0D14', fontWeight: 800, fontSize: '0.95rem' }}>
            ¡Guardar entrenamiento! 💪
          </button>
          <button onClick={onClose}
            className="w-full py-3 rounded-2xl mt-2"
            style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(240,240,245,0.5)', fontSize: '0.82rem' }}>
            Descartar
          </button>
        </div>
      )}

      {/* Exercises list */}
      {!finished && (
        <div className="flex-1 overflow-y-auto px-5 space-y-2">
          {localExercises.map((ex, i) => (
            <div key={i} onClick={() => toggleEx(i)}
              className="flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all"
              style={{
                background: ex.done ? `${plan.color}15` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${ex.done ? plan.color + '40' : 'rgba(255,255,255,0.07)'}`,
              }}>
              <CheckCircle2 size={22}
                style={{ color: ex.done ? plan.color : 'rgba(240,240,245,0.2)', flexShrink: 0 }}
                fill={ex.done ? `${plan.color}30` : 'transparent'} />
              <div className="flex-1">
                <p style={{
                  color: ex.done ? 'rgba(240,240,245,0.5)' : '#F0F0F5',
                  fontWeight: 600, fontSize: '0.9rem',
                  textDecoration: ex.done ? 'line-through' : 'none',
                }}>{ex.name}</p>
                <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.72rem' }}>
                  {ex.sets} series · {ex.reps}
                </p>
              </div>
              {ex.done && <span style={{ fontSize: '1.1rem' }}>✓</span>}
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      {!finished && (
        <div className="px-5 py-5 flex gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <button onClick={() => setPaused(!paused)}
            className="flex-1 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all"
            style={{
              background: paused ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.08)',
              color: paused ? '#4ADE80' : '#F0F0F5',
              border: `1px solid ${paused ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.1)'}`,
              fontWeight: 700, fontSize: '0.85rem',
            }}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
            {paused ? 'Reanudar' : 'Pausar'}
          </button>
          <button onClick={handleFinish}
            className="flex-1 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all"
            style={{
              background: `linear-gradient(135deg, ${plan.color}, ${plan.color}90)`,
              color: '#fff', fontWeight: 700, fontSize: '0.85rem',
            }}>
            <Square size={16} fill="white" />
            Finalizar
          </button>
        </div>
      )}
    </div>
  );
}

// ─── AddWorkoutModal ─────────────────────────────────────────────────────────

function AddWorkoutModal({ onClose }: { onClose: () => void }) {
  const { addWorkoutPlan } = useApp();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🏋️');
  const [level, setLevel] = useState<'Principiante' | 'Intermedio' | 'Avanzado'>('Intermedio');
  const [exercises, setExercises] = useState([{ name: '', sets: 3, reps: '10 reps' }]);

  const addExercise = () => setExercises(p => [...p, { name: '', sets: 3, reps: '10 reps' }]);
  const removeExercise = (i: number) => exercises.length > 1 && setExercises(p => p.filter((_, idx) => idx !== i));
  const updateEx = (i: number, field: string, value: any) =>
    setExercises(p => p.map((ex, idx) => idx === i ? { ...ex, [field]: value } : ex));

  const handleSave = () => {
    if (!name.trim()) { toast.error('Escribe un nombre para el entrenamiento'); return; }
    if (exercises.some(e => !e.name.trim())) { toast.error('Completa el nombre de todos los ejercicios'); return; }
    addWorkoutPlan({
      name: name.trim(), emoji, level,
      color: levelColors[level],
      duration: `${Math.max(exercises.length * 5, 15)} min`,
      calories: exercises.length * 55,
      exercises: exercises.map(e => ({ ...e, done: false })),
    });
    toast.success(`✅ Entrenamiento "${name}" creado`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[88vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Nuevo Entrenamiento</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Name */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem', fontWeight: 600 }}>
              NOMBRE
            </label>
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="Ej: Piernas explosivas"
              className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
          </div>

          {/* Emoji picker */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem', fontWeight: 600 }}>ICONO</label>
            <div className="flex gap-2 mt-1 flex-wrap">
              {EMOJIS.map(e => (
                <button key={e} onClick={() => setEmoji(e)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all"
                  style={{
                    background: emoji === e ? 'rgba(168,85,247,0.25)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${emoji === e ? '#A855F7' : 'rgba(255,255,255,0.08)'}`,
                  }}>{e}</button>
              ))}
            </div>
          </div>

          {/* Level */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem', fontWeight: 600 }}>NIVEL</label>
            <div className="flex gap-2 mt-1">
              {(['Principiante', 'Intermedio', 'Avanzado'] as const).map(l => (
                <button key={l} onClick={() => setLevel(l)}
                  className="flex-1 py-2 rounded-xl text-center transition-all"
                  style={{
                    background: level === l ? `${levelColors[l]}25` : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${level === l ? levelColors[l] : 'rgba(255,255,255,0.08)'}`,
                    color: level === l ? levelColors[l] : 'rgba(240,240,245,0.5)',
                    fontSize: '0.72rem', fontWeight: 600,
                  }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Exercises */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem', fontWeight: 600 }}>
                EJERCICIOS ({exercises.length})
              </label>
            </div>
            <div className="space-y-2">
              {exercises.map((ex, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="flex-1 space-y-1.5">
                    <input value={ex.name} onChange={e => updateEx(i, 'name', e.target.value)}
                      placeholder={`Ejercicio ${i + 1}`}
                      className="w-full px-3 py-2 rounded-xl outline-none"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.82rem' }} />
                    <div className="flex gap-2">
                      <input type="number" value={ex.sets} min={1} max={10}
                        onChange={e => updateEx(i, 'sets', Number(e.target.value))}
                        className="w-16 px-2 py-1.5 rounded-lg outline-none text-center"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.78rem' }} />
                      <span style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.75rem', alignSelf: 'center' }}>series ×</span>
                      <input value={ex.reps} onChange={e => updateEx(i, 'reps', e.target.value)}
                        placeholder="10 reps"
                        className="flex-1 px-2 py-1.5 rounded-lg outline-none"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.78rem' }} />
                    </div>
                  </div>
                  <button onClick={() => removeExercise(i)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center mt-1 shrink-0"
                    style={{ background: 'rgba(239,68,68,0.1)' }}>
                    <Trash2 size={13} style={{ color: '#EF4444' }} />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={addExercise}
              className="w-full mt-3 py-2.5 rounded-xl flex items-center justify-center gap-2"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.15)', color: 'rgba(240,240,245,0.5)', fontSize: '0.82rem' }}>
              <Plus size={14} /> Añadir ejercicio
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pb-2">
            <button onClick={onClose}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(240,240,245,0.6)', fontSize: '0.85rem', fontWeight: 600 }}>
              Cancelar
            </button>
            <button onClick={handleSave}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)', color: '#fff', fontSize: '0.85rem', fontWeight: 700 }}>
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── WorkoutCard ──────────────────────────────────────────────────────────────

function WorkoutCard({ plan, onStart }: { plan: WorkoutPlan; onStart: () => void }) {
  const { toggleExerciseDone } = useApp();
  const [expanded, setExpanded] = useState(false);
  const doneCount = plan.exercises.filter(e => e.done).length;

  return (
    <Card className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl"
          style={{ background: `${plan.color}20` }}>
          {plan.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.9rem' }}>{plan.name}</p>
            <span className="px-2 py-0.5 rounded-full"
              style={{ background: `${plan.color}18`, color: plan.color, fontSize: '0.6rem', fontWeight: 700 }}>
              {plan.level}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem' }}>
              <Timer size={11} className="inline mr-1" />{plan.duration}
            </span>
            <span style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem' }}>
              <Flame size={11} className="inline mr-1" />{plan.calories} kcal
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div className="h-full rounded-full transition-all"
                style={{ width: `${(doneCount / plan.exercises.length) * 100}%`, background: plan.color }} />
            </div>
            <span style={{ fontSize: '0.65rem', color: 'rgba(240,240,245,0.4)' }}>
              {doneCount}/{plan.exercises.length}
            </span>
          </div>
        </div>
        <button onClick={() => setExpanded(!expanded)} className="shrink-0 p-1"
          style={{ color: 'rgba(240,240,245,0.4)' }}>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {expanded && (
        <div className="space-y-2 pt-1" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {plan.exercises.map((ex, i) => (
            <div key={i}
              className="flex items-center gap-3 py-2 px-3 rounded-xl cursor-pointer transition-all"
              style={{ background: ex.done ? `${plan.color}12` : 'rgba(255,255,255,0.03)' }}
              onClick={() => toggleExerciseDone(plan.id, i)}>
              <CheckCircle2 size={18}
                style={{ color: ex.done ? plan.color : 'rgba(240,240,245,0.2)', flexShrink: 0 }}
                fill={ex.done ? `${plan.color}30` : 'transparent'} />
              <div className="flex-1">
                <p style={{ color: ex.done ? 'rgba(240,240,245,0.5)' : '#F0F0F5', fontSize: '0.82rem', fontWeight: 500, textDecoration: ex.done ? 'line-through' : 'none' }}>
                  {ex.name}
                </p>
                <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.65rem' }}>
                  {ex.sets} series · {ex.reps}
                </p>
              </div>
            </div>
          ))}
          <div className="flex gap-2 mt-1">
            <button onClick={() => plan.exercises.forEach((_, i) => !plan.exercises[i].done && toggleExerciseDone(plan.id, i))}
              className="flex-none px-3 py-2 rounded-xl flex items-center gap-1.5"
              style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(240,240,245,0.5)', fontSize: '0.72rem' }}>
              <RotateCcw size={12} /> Resetear
            </button>
            <button onClick={onStart}
              className="flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${plan.color}, ${plan.color}99)`,
                color: '#fff', fontWeight: 700, fontSize: '0.82rem',
              }}>
              <Play size={14} fill="white" /> Iniciar Entrenamiento
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

// ─── Custom Tooltip ──────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl px-3 py-2"
        style={{ background: '#1E1E2E', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem' }}>
        <p style={{ color: '#A855F7', fontWeight: 600 }}>{payload[0]?.value}%</p>
      </div>
    );
  }
  return null;
};

// ─── Workouts page ────────────────────────────────────────────────────────────

export function Workouts() {
  const { workoutPlans, completedWorkouts, weeklyCaloriesBurned } = useApp();
  const [activeWorkoutId, setActiveWorkoutId] = useState<number | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const activePlan = workoutPlans.find(p => p.id === activeWorkoutId);

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#F0F0F5' }}>Ejercicios</h1>
            <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.8rem' }}>
              {workoutPlans.length} rutinas disponibles
            </p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
            <Plus size={20} color="white" />
          </button>
        </div>

        {/* Weekly Summary */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Sesiones', value: String(completedWorkouts), sub: 'completadas', color: '#A855F7' },
            { label: 'Tiempo', value: `${Math.round(completedWorkouts * 0.65)}h`, sub: 'total', color: '#22D3EE' },
            { label: 'Calorías', value: `${weeklyCaloriesBurned.toLocaleString()}`, sub: 'quemadas', color: '#EF4444' },
          ].map((s, i) => (
            <Card key={i} className="text-center">
              <p style={{ color: s.color, fontWeight: 800, fontSize: '1.2rem' }}>{s.value}</p>
              <p style={{ color: '#F0F0F5', fontSize: '0.7rem', fontWeight: 600 }}>{s.label}</p>
              <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.6rem' }}>{s.sub}</p>
            </Card>
          ))}
        </div>

        {/* Muscle radar */}
        <Card>
          <div className="mb-2">
            <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Grupos Musculares</h3>
            <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem' }}>Trabajo semanal</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={muscleData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="muscle" tick={{ fill: 'rgba(240,240,245,0.5)', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Radar name="Músculo" dataKey="value" stroke="#A855F7" fill="#A855F7" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Workout plans */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Dumbbell size={16} style={{ color: '#A855F7' }} />
            <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Planes de Entrenamiento</h3>
          </div>
          {workoutPlans.length === 0 && (
            <div className="text-center py-12" style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.85rem' }}>
              <Dumbbell size={40} className="mx-auto mb-3 opacity-30" />
              <p>No tienes entrenamientos aún.</p>
              <button onClick={() => setShowAdd(true)} className="mt-3 px-4 py-2 rounded-xl"
                style={{ background: 'rgba(168,85,247,0.2)', color: '#A855F7', fontSize: '0.8rem', fontWeight: 600 }}>
                + Crear el primero
              </button>
            </div>
          )}
          <div className="space-y-3">
            {workoutPlans.map(plan => (
              <WorkoutCard key={plan.id} plan={plan} onStart={() => setActiveWorkoutId(plan.id)} />
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {activePlan && (
        <WorkoutTimerModal plan={activePlan} onClose={() => setActiveWorkoutId(null)} />
      )}
      {showAdd && <AddWorkoutModal onClose={() => setShowAdd(false)} />}
    </>
  );
}
