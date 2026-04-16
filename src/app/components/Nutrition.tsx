import { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Plus, Search, Apple, Beef, Wheat, Droplets, ChevronRight, X } from 'lucide-react';
import { useApp, Meal, MealItem } from '../context/AppContext';
import { toast } from 'sonner';

// ─── Mock food database ───────────────────────────────────────────────────────

const FOOD_DB: { name: string; cals: number; unit: string }[] = [
  { name: 'Manzana', cals: 52, unit: '100g' },
  { name: 'Plátano', cals: 89, unit: '100g' },
  { name: 'Naranja', cals: 47, unit: '100g' },
  { name: 'Fresas', cals: 32, unit: '100g' },
  { name: 'Pechuga de pollo', cals: 165, unit: '100g' },
  { name: 'Salmón', cals: 208, unit: '100g' },
  { name: 'Atún (lata)', cals: 116, unit: '100g' },
  { name: 'Huevo entero', cals: 155, unit: '100g' },
  { name: 'Clara de huevo', cals: 52, unit: '100g' },
  { name: 'Leche entera', cals: 61, unit: '100ml' },
  { name: 'Yogur natural', cals: 59, unit: '100g' },
  { name: 'Arroz cocido', cals: 130, unit: '100g' },
  { name: 'Pasta cocida', cals: 158, unit: '100g' },
  { name: 'Pan integral', cals: 247, unit: '100g' },
  { name: 'Avena', cals: 389, unit: '100g' },
  { name: 'Quinoa', cals: 120, unit: '100g' },
  { name: 'Brócoli', cals: 34, unit: '100g' },
  { name: 'Espinacas', cals: 23, unit: '100g' },
  { name: 'Zanahoria', cals: 41, unit: '100g' },
  { name: 'Aguacate', cals: 160, unit: '100g' },
  { name: 'Almendras', cals: 579, unit: '100g' },
  { name: 'Nueces', cals: 654, unit: '100g' },
  { name: 'Batido de proteínas', cals: 120, unit: 'dosis' },
  { name: 'Café negro', cals: 2, unit: '100ml' },
  { name: 'Tortilla francesa', cals: 154, unit: '100g' },
  { name: 'Queso fresco', cals: 98, unit: '100g' },
  { name: 'Jamón cocido', cals: 107, unit: '100g' },
  { name: 'Patata cocida', cals: 77, unit: '100g' },
  { name: 'Aceite de oliva', cals: 884, unit: '100ml' },
  { name: 'Chocolate negro', cals: 546, unit: '100g' },
];

const MACRO_COLORS = { Proteínas: '#A855F7', Carbos: '#F59E0B', Grasas: '#22D3EE' };

const weeklyCalories = [
  { day: 'Lun', ingeridas: 1850, objetivo: 2200 },
  { day: 'Mar', ingeridas: 2100, objetivo: 2200 },
  { day: 'Mié', ingeridas: 1920, objetivo: 2200 },
  { day: 'Jue', ingeridas: 1650, objetivo: 2200 },
  { day: 'Vie', ingeridas: 2050, objetivo: 2200 },
  { day: 'Sáb', ingeridas: 2400, objetivo: 2200 },
  { day: 'Dom', ingeridas: 1780, objetivo: 2200 },
];

const CALORIE_GOAL = 2200;

// ─── Card ─────────────────────────────────────────────────────────────────────

const Card = ({ children, className = '', style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`rounded-2xl p-4 ${className}`}
    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', ...style }}>
    {children}
  </div>
);

// ─── AddFoodModal ─────────────────────────────────────────────────────────────

function AddFoodModal({
  defaultMeal,
  mealTypes,
  onClose,
  onAdd,
}: {
  defaultMeal: string;
  mealTypes: string[];
  onClose: () => void;
  onAdd: (mealType: string, item: MealItem) => void;
}) {
  const [selectedMeal, setSelectedMeal] = useState(defaultMeal);
  const [search, setSearch] = useState('');
  const [selectedFood, setSelectedFood] = useState<typeof FOOD_DB[0] | null>(null);
  const [grams, setGrams] = useState(100);

  const results = useMemo(() => {
    if (!search.trim()) return FOOD_DB.slice(0, 12);
    return FOOD_DB.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const computedCals = selectedFood ? Math.round((selectedFood.cals * grams) / 100) : 0;

  const handleAdd = () => {
    if (!selectedFood) { toast.error('Selecciona un alimento'); return; }
    onAdd(selectedMeal, { name: `${selectedFood.name} (${grams}${selectedFood.unit === '100ml' ? 'ml' : 'g'})`, calories: computedCals });
    toast.success(`✅ ${selectedFood.name} añadido a ${selectedMeal}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-h-[88vh] flex flex-col"
        style={{ background: '#18181E', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '1rem' }}>Añadir Alimento</p>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <X size={16} style={{ color: '#F0F0F5' }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Meal selector */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>AÑADIR A</label>
            <div className="flex gap-2 mt-1 flex-wrap">
              {mealTypes.map(m => (
                <button key={m} onClick={() => setSelectedMeal(m)}
                  className="px-3 py-1.5 rounded-xl transition-all"
                  style={{
                    background: selectedMeal === m ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${selectedMeal === m ? '#F59E0B' : 'rgba(255,255,255,0.08)'}`,
                    color: selectedMeal === m ? '#F59E0B' : 'rgba(240,240,245,0.5)',
                    fontSize: '0.75rem', fontWeight: 600,
                  }}>{m}</button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div>
            <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>BUSCAR ALIMENTO</label>
            <div className="flex items-center gap-2 mt-1 px-3 py-2.5 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Search size={15} style={{ color: 'rgba(240,240,245,0.35)' }} />
              <input value={search} onChange={e => { setSearch(e.target.value); setSelectedFood(null); }}
                placeholder="Ej: pollo, arroz, plátano..."
                className="flex-1 bg-transparent outline-none"
                style={{ color: '#F0F0F5', fontSize: '0.85rem' }} />
              {search && (
                <button onClick={() => { setSearch(''); setSelectedFood(null); }}>
                  <X size={13} style={{ color: 'rgba(240,240,245,0.4)' }} />
                </button>
              )}
            </div>
          </div>

          {/* Results */}
          {!selectedFood ? (
            <div className="space-y-1">
              {results.length === 0 && (
                <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.8rem', textAlign: 'center', padding: '16px 0' }}>
                  No se encontraron resultados
                </p>
              )}
              {results.map((food, i) => (
                <button key={i} onClick={() => setSelectedFood(food)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center gap-3">
                    <span style={{ fontSize: '1.2rem' }}>
                      {food.name.includes('pollo') || food.name.includes('salmón') || food.name.includes('atún') || food.name.includes('jamón') ? '🥩' :
                        food.name.includes('arroz') || food.name.includes('pasta') || food.name.includes('pan') || food.name.includes('avena') ? '🌾' :
                        food.name.includes('leche') || food.name.includes('yogur') || food.name.includes('queso') ? '🥛' :
                        food.name.includes('huevo') ? '🥚' : food.name.includes('café') ? '☕' :
                        food.name.includes('batido') ? '🥤' : '🍎'}
                    </span>
                    <div className="text-left">
                      <p style={{ color: '#F0F0F5', fontWeight: 600, fontSize: '0.82rem' }}>{food.name}</p>
                      <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.65rem' }}>{food.unit}</p>
                    </div>
                  </div>
                  <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: '0.82rem' }}>{food.cals} kcal</span>
                </button>
              ))}
            </div>
          ) : (
            /* Portion selector */
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)' }}>
                <div>
                  <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.9rem' }}>{selectedFood.name}</p>
                  <p style={{ color: '#F59E0B', fontSize: '0.7rem' }}>{selectedFood.cals} kcal / {selectedFood.unit}</p>
                </div>
                <button onClick={() => setSelectedFood(null)} className="ml-auto"
                  style={{ color: 'rgba(240,240,245,0.4)' }}>
                  <X size={16} />
                </button>
              </div>

              <div>
                <label style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.72rem', fontWeight: 600 }}>
                  CANTIDAD ({selectedFood.unit === '100ml' ? 'ml' : 'g'})
                </label>
                <input type="number" value={grams} min={1} max={2000}
                  onChange={e => setGrams(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2.5 rounded-xl outline-none text-center"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F0F5', fontSize: '1.2rem', fontWeight: 700 }} />
                {/* Quick amounts */}
                <div className="flex gap-2 mt-2">
                  {[50, 100, 150, 200].map(g => (
                    <button key={g} onClick={() => setGrams(g)}
                      className="flex-1 py-1.5 rounded-lg transition-all"
                      style={{
                        background: grams === g ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)',
                        color: grams === g ? '#F59E0B' : 'rgba(240,240,245,0.4)',
                        fontSize: '0.72rem', fontWeight: 600,
                        border: `1px solid ${grams === g ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      }}>{g}{selectedFood.unit === '100ml' ? 'ml' : 'g'}</button>
                  ))}
                </div>
              </div>

              {/* Computed calories */}
              <div className="text-center py-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p style={{ color: '#F59E0B', fontWeight: 800, fontSize: '2rem', lineHeight: 1 }}>{computedCals}</p>
                <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem', marginTop: 2 }}>calorías</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-5 py-4 flex gap-3 shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <button onClick={onClose}
            className="flex-1 py-3 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(240,240,245,0.6)', fontSize: '0.85rem', fontWeight: 600 }}>
            Cancelar
          </button>
          <button onClick={handleAdd} disabled={!selectedFood}
            className="flex-1 py-3 rounded-xl transition-all"
            style={{
              background: selectedFood ? 'linear-gradient(135deg, #F59E0B, #EF4444)' : 'rgba(255,255,255,0.06)',
              color: selectedFood ? '#fff' : 'rgba(240,240,245,0.3)',
              fontSize: '0.85rem', fontWeight: 700,
            }}>
            Añadir
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MealCard ─────────────────────────────────────────────────────────────────

function MealCard({ meal, onAddFood }: { meal: Meal; onAddFood: (mealType: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const mealCals = meal.items.reduce((s, it) => s + it.calories, 0);

  return (
    <Card>
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
          style={{ background: `${meal.color}20` }}>
          {meal.emoji}
        </div>
        <div className="flex-1">
          <p style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.85rem' }}>{meal.type}</p>
          <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.7rem' }}>
            {meal.time} · {meal.items.length} alimentos
          </p>
        </div>
        <div className="text-right">
          <p style={{ color: meal.color, fontWeight: 700, fontSize: '0.9rem' }}>{mealCals}</p>
          <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.6rem' }}>kcal</p>
        </div>
        <ChevronRight size={14}
          style={{ color: 'rgba(240,240,245,0.3)', transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
      </div>

      {expanded && (
        <div className="mt-3 pt-3 space-y-1.5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {meal.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: meal.color }} />
                <p style={{ color: 'rgba(240,240,245,0.6)', fontSize: '0.75rem' }}>{item.name}</p>
              </div>
              <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.72rem', fontWeight: 600 }}>{item.calories} kcal</p>
            </div>
          ))}
          <button onClick={() => onAddFood(meal.type)}
            className="w-full mt-2 py-2 rounded-xl flex items-center justify-center gap-1 transition-all active:scale-95"
            style={{ background: `${meal.color}15`, color: meal.color, fontSize: '0.75rem', fontWeight: 600 }}>
            <Plus size={13} /> Añadir alimento
          </button>
        </div>
      )}
    </Card>
  );
}

// ─── CustomTooltip ────────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-3 py-2"
        style={{ background: '#1E1E2E', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem' }}>
        <p style={{ color: 'rgba(240,240,245,0.6)', marginBottom: 2 }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color, fontWeight: 600 }}>{p.value} kcal</p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Nutrition page ───────────────────────────────────────────────────────────

export function Nutrition() {
  const { meals, addFoodToMeal, totalCaloriesToday } = useApp();
  const [addFoodMeal, setAddFoodMeal] = useState<string | null>(null);
  const [globalSearch, setGlobalSearch] = useState('');

  const mealTypes = meals.map(m => m.type);
  const remaining = CALORIE_GOAL - totalCaloriesToday;

  const pieData = [
    { name: 'Proteínas', value: 145, color: '#A855F7' },
    { name: 'Carbos', value: 210, color: '#F59E0B' },
    { name: 'Grasas', value: 55, color: '#22D3EE' },
  ];

  const macros = [
    { name: 'Proteínas', value: 145, goal: 160, color: '#A855F7', unit: 'g' },
    { name: 'Carbos', value: 210, goal: 280, color: '#F59E0B', unit: 'g' },
    { name: 'Grasas', value: 55, goal: 70, color: '#22D3EE', unit: 'g' },
  ];

  // Global search results
  const searchResults = useMemo(() => {
    if (!globalSearch.trim()) return [];
    return FOOD_DB.filter(f => f.name.toLowerCase().includes(globalSearch.toLowerCase())).slice(0, 6);
  }, [globalSearch]);

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#F0F0F5' }}>Nutrición</h1>
            <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.8rem' }}>Hoy, 16 de Abril</p>
          </div>
          <button onClick={() => setAddFoodMeal(mealTypes[0])}
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #EF4444)' }}>
            <Plus size={20} color="white" />
          </button>
        </div>

        {/* Search with live suggestions */}
        <div className="relative">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <Search size={16} style={{ color: 'rgba(240,240,245,0.35)' }} />
            <input value={globalSearch} onChange={e => setGlobalSearch(e.target.value)}
              placeholder="Buscar alimentos para añadir..."
              className="flex-1 bg-transparent outline-none"
              style={{ color: '#F0F0F5', fontSize: '0.85rem' }} />
            {globalSearch && (
              <button onClick={() => setGlobalSearch('')}>
                <X size={14} style={{ color: 'rgba(240,240,245,0.4)' }} />
              </button>
            )}
          </div>
          {searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 rounded-2xl overflow-hidden z-10"
              style={{ background: '#1E1E2E', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
              {searchResults.map((food, i) => (
                <button key={i}
                  onClick={() => { setAddFoodMeal(mealTypes[0]); setGlobalSearch(''); }}
                  className="w-full flex items-center justify-between px-4 py-3 transition-all hover:bg-white/5 text-left"
                  style={{ borderBottom: i < searchResults.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                  <span style={{ color: '#F0F0F5', fontSize: '0.82rem' }}>{food.name}</span>
                  <span style={{ color: '#F59E0B', fontSize: '0.75rem', fontWeight: 700 }}>{food.cals} kcal/{food.unit}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Calories circle + stats */}
        <Card>
          <div className="flex items-center gap-4">
            <div className="relative" style={{ width: 130, height: 130, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={42} outerRadius={58} paddingAngle={3}
                    dataKey="value" startAngle={90} endAngle={-270}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="rounded-lg px-2 py-1"
                        style={{ background: '#1E1E2E', fontSize: '0.7rem', color: (payload[0].payload as any).color }}>
                        {payload[0].name}: {payload[0].value}g
                      </div>
                    ) : null
                  } />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p style={{ color: '#F0F0F5', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1 }}>{totalCaloriesToday}</p>
                <p style={{ color: 'rgba(240,240,245,0.4)', fontSize: '0.6rem' }}>kcal</p>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <div>
                {[
                  { label: 'Consumidas', value: `${totalCaloriesToday} kcal`, color: '#F0F0F5' },
                  { label: 'Objetivo', value: `${CALORIE_GOAL} kcal`, color: '#F0F0F5' },
                  { label: 'Restantes', value: `${Math.abs(remaining)} kcal${remaining < 0 ? ' extra' : ''}`, color: remaining >= 0 ? '#4ADE80' : '#EF4444' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between">
                    <p style={{ color: 'rgba(240,240,245,0.5)', fontSize: '0.7rem' }}>{row.label}</p>
                    <p style={{ color: row.color, fontSize: '0.7rem', fontWeight: 700 }}>{row.value}</p>
                  </div>
                ))}
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full transition-all"
                  style={{ width: `${Math.min((totalCaloriesToday / CALORIE_GOAL) * 100, 100)}%`, background: 'linear-gradient(90deg, #F59E0B, #EF4444)' }} />
              </div>
              <p style={{ fontSize: '0.65rem', color: 'rgba(240,240,245,0.35)' }}>
                {Math.round((totalCaloriesToday / CALORIE_GOAL) * 100)}% del objetivo diario
              </p>
            </div>
          </div>
        </Card>

        {/* Macros */}
        <div className="space-y-2">
          <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Macronutrientes</h3>
          <div className="grid grid-cols-3 gap-2">
            {macros.map((m, i) => (
              <Card key={i} className="text-center">
                <div className="w-8 h-8 rounded-xl mx-auto mb-2 flex items-center justify-center"
                  style={{ background: `${m.color}20` }}>
                  {i === 0 ? <Beef size={16} style={{ color: m.color }} /> :
                    i === 1 ? <Wheat size={16} style={{ color: m.color }} /> :
                      <Droplets size={16} style={{ color: m.color }} />}
                </div>
                <p style={{ color: '#F0F0F5', fontWeight: 800, fontSize: '1rem' }}>
                  {m.value}<span style={{ fontSize: '0.65rem', fontWeight: 500 }}>{m.unit}</span>
                </p>
                <p style={{ color: 'rgba(240,240,245,0.35)', fontSize: '0.62rem' }}>{m.name}</p>
                <div className="w-full h-1.5 rounded-full mt-2" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full"
                    style={{ width: `${(m.value / m.goal) * 100}%`, background: m.color }} />
                </div>
                <p style={{ color: 'rgba(240,240,245,0.3)', fontSize: '0.58rem', marginTop: 2 }}>/{m.goal}{m.unit}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Chart */}
        <Card>
          <div className="mb-3">
            <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Calorías Semanales</h3>
            <p style={{ color: 'rgba(240,240,245,0.45)', fontSize: '0.72rem' }}>vs. objetivo diario</p>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={weeklyCalories}>
              <defs>
                <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: 'rgba(240,240,245,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide domain={[1400, 2600]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="objetivo" stroke="rgba(255,255,255,0.15)" strokeDasharray="5 3" fill="transparent" strokeWidth={1.5} />
              <Area type="monotone" dataKey="ingeridas" stroke="#F59E0B" strokeWidth={2} fill="url(#calGrad)"
                dot={{ fill: '#F59E0B', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Meals */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Apple size={16} style={{ color: '#F59E0B' }} />
              <h3 style={{ color: '#F0F0F5', fontWeight: 700, fontSize: '0.95rem' }}>Comidas de Hoy</h3>
            </div>
            <button onClick={() => setAddFoodMeal(mealTypes[0])}
              className="px-3 py-1 rounded-full"
              style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B', fontSize: '0.72rem', fontWeight: 600 }}>
              + Añadir
            </button>
          </div>
          <div className="space-y-2">
            {meals.map((meal, i) => (
              <MealCard key={i} meal={meal} onAddFood={setAddFoodMeal} />
            ))}
          </div>
        </div>
      </div>

      {/* Add food modal */}
      {addFoodMeal && (
        <AddFoodModal
          defaultMeal={addFoodMeal}
          mealTypes={mealTypes}
          onClose={() => setAddFoodMeal(null)}
          onAdd={addFoodToMeal}
        />
      )}
    </>
  );
}
