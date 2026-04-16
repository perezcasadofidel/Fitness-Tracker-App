import { useState } from 'react';
import { Target, TrendingDown, Plus, Scale, Footprints, Dumbbell, Flame, Heart, Zap, X, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp, Goal } from '../context/AppContext';
import { toast } from 'sonner';

// ─── helpers ──────────────────────────────────────────────────────────────────

const iconMap: Record<string, React.ElementType> = {
  Scale, Footprints, Dumbbell, Flame, Heart, Target, Zap,
};

const categoryConfig: Record<string, { iconName: string; color: string }> = {
  Peso: { iconName: 'Scale', color: '#EF4444' },
  Cardio: { iconName: 'Footprints', color: '#F59E0B' },
  Fuerza: { iconName: 'Dumbbell', color: '#A855F7' },
  Salud: { iconName: 'Heart', color: '#EC4899' },
  Nutrición: { iconName: 'Flame', color: '#22D3EE' },
};

const weightData = [
  { week: 'S1', peso: 82.4 }, { week: 'S2', peso: 81.9 }, { week: 'S3', peso: 81.1 },
  { week: 'S4', peso: 80.5 }, { week: 'S5', peso: 79.8 }, { week: 'S6', peso: 79.2 },
  { week: 'S7', peso: 78.6 }, { week: 'S8', peso: 77.9 },
];

const achievements = [
  { title: 'Primera semana completa', icon: '🏅', earned: true, date: '10 Abr' },
  { title: 'Racha de 10 días', icon: '🔥', earned: true, date: '14 Abr' },
  { title: '100 km caminados', icon: '👟', earned: true, date: '12 Abr' },
  { title: 'Primer mes activo', icon: '🌟', earned: false, date: '16 May' },
  { title: 'Objetivo de peso', icon: '⚖️', earned: false, date: '30 Jun' },
  { title: 'Maratón completado', icon: '🏆', earned: false, date: '---' },
];

// ─── Card ─────────────────────────────────────────────────────────────────────

const Card = ({ children, className = '', style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`rounded-2xl p-4 ${className}`}
    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', ...style }}>
    {children}
  </div>
);

// ─── AddGoalModal ─────────────────────────────────────────────────────────────

function AddGoalModal({ onClose }: { onClose: () => void }) {
  const { addGoal } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Fuerza');
  const [current, setCurrent] = useState('0');
  const [target, setTarget] = useState('');
  const [unit, setUnit] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSave = () => {
    if (!title.trim()) { toast.error('Escribe un título para el objetivo'); return; }
    if (!target || Number(target) <= 0) { toast.error('Define un valor objetivo válido'); return; }
    if (!unit.trim()) { toast.error('Especifica la unidad de medida'); return; }
    const cfg = categoryConfig[category];
    addGoal({
      title: title.trim(),
      description: description.trim() || title.trim(),
      iconName: cfg.iconName,
      color: cfg.color,
      current: Number(current) || 0,
      target: Number(target),
      unit: unit.trim(),
      deadline: deadline.trim() || 'Sin fecha',
      category,
    });
    toast.success(`🎯 Objetivo "${title}" creado`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[90vh] overflow-y-auto"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Nuevo Objetivo</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Title */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>TÍTULO</label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="Ej: Correr 5 km seguidos"
              className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
          </div>

          {/* Description */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>DESCRIPCIÓN (opcional)</label>
            <input value={description} onChange={e => setDescription(e.target.value)}
              placeholder="Describe tu objetivo..."
              className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
          </div>

          {/* Category */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>CATEGORÍA</label>
            <div className="flex gap-2 mt-1 flex-wrap">
              {Object.entries(categoryConfig).map(([cat, cfg]) => {
                const Icon = iconMap[cfg.iconName];
                return (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all"
                    style={{
                      background: category === cat ? `${cfg.color}25` : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${category === cat ? cfg.color : 'rgba(255,255,255,0.08)'}`,
                      color: category === cat ? cfg.color : 'rgba(240,240,245,0.5)',
                      fontSize: '0.72rem', fontWeight: 600,
                    }}>
                    <Icon size={12} /> {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>VALOR ACTUAL</label>
              <input type="number" value={current} min={0}
                onChange={e => setCurrent(e.target.value)}
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>OBJETIVO</label>
              <input type="number" value={target} min={1}
                onChange={e => setTarget(e.target.value)}
                placeholder="100"
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
            </div>
          </div>

          {/* Unit + Deadline */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>UNIDAD</label>
              <input value={unit} onChange={e => setUnit(e.target.value)}
                placeholder="kg, km, días..."
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>FECHA LÍMITE</label>
              <input value={deadline} onChange={e => setDeadline(e.target.value)}
                placeholder="Ej: 30 Jun 2026"
                className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '0.85rem' }} />
            </div>
          </div>

          {/* Preview */}
          {title && target && unit && (
            <div className="p-3 rounded-xl"
              style={{ background: `${categoryConfig[category].color}12`, border: `1px solid ${categoryConfig[category].color}30` }}>
              <p style={{ color: categoryConfig[category].color, fontSize: '0.75rem', fontWeight: 600 }}>Vista previa</p>
              <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.9rem', marginTop: 2 }}>{title}</p>
              <p style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.72rem' }}>
                {current} → {target} {unit} · {deadline || 'Sin fecha'}
              </p>
              <div className="w-full h-1.5 rounded-full mt-2" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <div className="h-full rounded-full"
                  style={{ width: `${Math.min((Number(current) / Number(target)) * 100, 100)}%`, background: categoryConfig[category].color }} />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pb-2">
            <button onClick={onClose}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(240,240,245,0.6)', fontSize: '0.85rem', fontWeight: 600 }}>
              Cancelar
            </button>
            <button onClick={handleSave}
              className="flex-1 py-3 rounded-xl"
              style={{ background: 'linear-gradient(135deg, #4ADE80, #22D3EE)', color: '#0D0D14', fontSize: '0.85rem', fontWeight: 700 }}>
              Guardar objetivo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GoalCard ─────────────────────────────────────────────────────────────────

function GoalCard({ goal }: { goal: Goal }) {
  const pct = Math.min((goal.current / goal.target) * 100, 100);
  const Icon = iconMap[goal.iconName] || Target;
  const isCompleted = pct >= 100;

  return (
    <Card className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${goal.color}20` }}>
          <Icon size={18} style={{ color: goal.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.85rem' }}>{goal.title}</p>
            {isCompleted && <CheckCircle2 size={16} style={{ color: '#4ADE80' }} fill="rgba(74,222,128,0.2)" />}
          </div>
          <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.7rem' }}>{goal.description}</p>
        </div>
        <span className="shrink-0 px-2 py-0.5 rounded-full"
          style={{ background: `${goal.color}15`, color: goal.color, fontSize: '0.6rem', fontWeight: 700 }}>
          {goal.category}
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <span style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.7rem' }}>Progreso</span>
          <span style={{ color: goal.color, fontSize: '0.7rem', fontWeight: 700 }}>
            {goal.current} / {goal.target} {goal.unit}
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: isCompleted ? '#4ADE80' : `linear-gradient(90deg, ${goal.color}, ${goal.color}99)` }} />
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.65rem' }}>{Math.round(pct)}% completado</span>
          <span style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.65rem' }}>📅 {goal.deadline}</span>
        </div>
      </div>
    </Card>
  );
}

// ─── CustomTooltip ────────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl px-3 py-2"
        style={{ background: '#1E1E2E', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem' }}>
        <p style={{ color: 'rgba(240,240,245,0.5)', marginBottom: 2 }}>{label}</p>
        <p style={{ color: '#4ADE80', fontWeight: 700 }}>{payload[0]?.value} kg</p>
      </div>
    );
  }
  return null;
};

// ─── Goals page ───────────────────────────────────────────────────────────────

export function Goals() {
  const { goals } = useApp();
  const [activeTab, setActiveTab] = useState<'objetivos' | 'logros'>('objetivos');
  const [showAdd, setShowAdd] = useState(false);

  const completedGoals = goals.filter(g => (g.current / g.target) >= 1).length;
  const avgProgress = goals.length
    ? Math.round(goals.reduce((sum, g) => sum + Math.min((g.current / g.target) * 100, 100), 0) / goals.length)
    : 0;

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#F0F0F5' }}>Objetivos</h1>
            <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.8rem' }}>
              {completedGoals}/{goals.length} completados
            </p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #4ADE80, #22D3EE)' }}>
            <Plus size={20} color="#0D0D14" />
          </button>
        </div>

        {/* Summary banner */}
        <Card style={{ background: 'linear-gradient(135deg, rgba(74,222,128,0.12), rgba(34,211,238,0.08))', borderColor: 'rgba(74,222,128,0.2)' }}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: 'rgba(74,222,128,0.15)' }}>🎯</div>
            <div className="flex-1">
              <p style={{ color: '#4ADE80', fontWeight: 800, fontSize: '1.3rem' }}>{avgProgress}% promedio</p>
              <p style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.78rem' }}>de tus objetivos activos</p>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.7rem', marginTop: 2 }}>
                {avgProgress >= 70 ? '¡Vas por buen camino! 💪' : 'Sigue esforzándote 🚀'}
              </p>
            </div>
            <div className="text-center">
              <p style={{ color: '#4ADE80', fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>3</p>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.62rem' }}>logros</p>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.62rem' }}>ganados</p>
            </div>
          </div>
        </Card>

        {/* Weight chart */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Progreso de Peso</h3>
              <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem' }}>Últimas 8 semanas</p>
            </div>
            <div className="flex items-center gap-1" style={{ color: '#4ADE80', fontSize: '0.75rem', fontWeight: 700 }}>
              <TrendingDown size={14} />-4.5 kg
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={weightData}>
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="100%" stopColor="#4ADE80" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: 'rgba(240,240,245,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide domain={[76, 84]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="peso" stroke="url(#weightGrad)" strokeWidth={2.5}
                dot={{ fill: '#4ADE80', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: '#4ADE80' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {(['objetivos', 'logros'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 rounded-xl capitalize transition-all"
              style={{
                background: activeTab === tab ? 'rgba(168,85,247,0.2)' : 'transparent',
                color: activeTab === tab ? '#A855F7' : 'rgba(240,240,245,0.4)',
                fontSize: '0.82rem', fontWeight: activeTab === tab ? 700 : 400,
                border: activeTab === tab ? '1px solid rgba(168,85,247,0.3)' : '1px solid transparent',
              }}>
              {tab === 'objetivos' ? '🎯 Objetivos' : '🏆 Logros'}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'objetivos' ? (
          <div className="space-y-3">
            {goals.length === 0 && (
              <div className="text-center py-12" style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.85rem' }}>
                <Target size={40} className="mx-auto mb-3 opacity-30" />
                <p>Aún no tienes objetivos.</p>
                <button onClick={() => setShowAdd(true)} className="mt-3 px-4 py-2 rounded-xl"
                  style={{ background: 'rgba(74,222,128,0.15)', color: '#4ADE80', fontSize: '0.8rem', fontWeight: 600 }}>
                  + Crear el primero
                </button>
              </div>
            )}
            {goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((a, i) => (
              <Card key={i} className="text-center space-y-2"
                style={{
                  opacity: a.earned ? 1 : 0.5,
                  borderColor: a.earned ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.07)',
                  background: a.earned ? 'rgba(255,215,0,0.05)' : 'rgba(255,255,255,0.03)',
                }}>
                <div style={{ fontSize: '2rem' }}>{a.icon}</div>
                <p style={{ color: '#F0F0F5', fontWeight: 600, fontSize: '0.78rem' }}>{a.title}</p>
                <p style={{ color: a.earned ? '#F59E0B' : 'rgba(240,240,245,0.3)', fontSize: '0.65rem', fontWeight: 600 }}>
                  {a.earned ? `✓ ${a.date}` : `🔒 ${a.date}`}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showAdd && <AddGoalModal onClose={() => setShowAdd(false)} />}
    </>
  );
}
