import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  Flame,
  Footprints,
  Droplets,
  Heart,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router";
import { useApp } from "../context/AppContext";

const weeklyActivity = [
  { day: "Lun", calorias: 420 },
  { day: "Mar", calorias: 680 },
  { day: "Mié", calorias: 310 },
  { day: "Jue", calorias: 750 },
  { day: "Vie", calorias: 520 },
  { day: "Sáb", calorias: 890 },
  { day: "Dom", calorias: 340 },
];

const heartRateData = [
  { time: "6am", bpm: 62 },
  { time: "9am", bpm: 78 },
  { time: "12pm", bpm: 95 },
  { time: "3pm", bpm: 85 },
  { time: "6pm", bpm: 130 },
  { time: "9pm", bpm: 72 },
  { time: "12am", bpm: 58 },
];

const recentWorkouts = [
  {
    name: "Cardio HIIT",
    duration: "35 min",
    calories: 420,
    type: "Cardio",
    color: "#EF4444",
  },
  {
    name: "Fuerza — Tren Superior",
    duration: "48 min",
    calories: 310,
    type: "Fuerza",
    color: "#A855F7",
  },
  {
    name: "Yoga & Flexibilidad",
    duration: "25 min",
    calories: 180,
    type: "Yoga",
    color: "#22D3EE",
  },
];

const WATER_GOAL = 2000; // ml
const GLASS_ML = 250;
const GLASSES_TOTAL = 8;

const Card = ({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <div
    className={`rounded-2xl p-4 ${className}`}
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
      ...style,
    }}
  >
    {children}
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-3 py-2"
        style={{
          background: "#1E1E2E",
          border: "1px solid rgba(255,255,255,0.1)",
          fontSize: "0.75rem",
        }}
      >
        <p style={{ color: "rgba(240,240,245,0.6)", marginBottom: 2 }}>
          {label}
        </p>
        <p style={{ color: "#A855F7", fontWeight: 600 }}>
          {payload[0]?.value} kcal
        </p>
      </div>
    );
  }
  return null;
};

const HRTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-3 py-2"
        style={{
          background: "#1E1E2E",
          border: "1px solid rgba(255,255,255,0.1)",
          fontSize: "0.75rem",
        }}
      >
        <p style={{ color: "rgba(240,240,245,0.6)", marginBottom: 2 }}>
          {label}
        </p>
        <p style={{ color: "#EC4899", fontWeight: 600 }}>
          {payload[0]?.value} bpm
        </p>
      </div>
    );
  }
  return null;
};

const getCurrentDate = (): string => {
  const now = new Date();
  const dayNames = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const dayName = dayNames[now.getDay()];
  const day = now.getDate();
  const month = monthNames[now.getMonth()];
  const year = now.getFullYear();

  return `${dayName}, ${day} de ${month} ${year}`;
};

export function Dashboard() {
  const { profile, water, addWater, completedWorkouts } = useApp();
  const filledGlasses = Math.floor(water / GLASS_ML);

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <div>
        <p style={{ color: "rgba(240,240,245,0.5)", fontSize: "0.85rem" }}>
          ¡Buenos días! 👋
        </p>
        <h1
          style={{
            fontWeight: 700,
            fontSize: "1.5rem",
            color: "#F0F0F5",
            lineHeight: 1.2,
            marginTop: 2,
          }}
        >
          {profile.name}
        </h1>
        <p
          style={{
            color: "rgba(240,240,245,0.45)",
            fontSize: "0.8rem",
            marginTop: 2,
          }}
        >
          {getCurrentDate()}
        </p>
      </div>

      {/* Hero Banner — link to workouts */}
      <Link to="/workouts">
        <div
          className="rounded-2xl overflow-hidden relative cursor-pointer mb-3"
          style={{
            background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
            minHeight: 130,
          }}
        >
          <div className="p-5 relative z-10">
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.78rem" }}>
              Racha actual
            </p>
            <p
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: "2.2rem",
                lineHeight: 1,
              }}
            >
              12 días 🔥
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: "0.78rem",
                marginTop: 4,
              }}
            >
              ¡Sigue así! Estás en tu mejor racha.
            </p>
            <div
              className="inline-block mt-3 px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.15)",
                fontSize: "0.75rem",
                color: "#fff",
                fontWeight: 600,
              }}
            >
              Ver mis entrenamientos →
            </div>
          </div>
          <div
            className="absolute right-0 top-0 bottom-0 w-32 opacity-10"
            style={{
              background:
                "radial-gradient(circle at center, #fff 0%, transparent 70%)",
            }}
          />
        </div>
      </Link>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Calories */}
        <Card className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(239,68,68,0.15)" }}
            >
              <Flame size={18} style={{ color: "#EF4444" }} />
            </div>
            <span
              style={{ fontSize: "0.7rem", color: "rgba(240,240,245,0.45)" }}
            >
              68%
            </span>
          </div>
          <div>
            <p
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#F0F0F5",
                lineHeight: 1.1,
              }}
            >
              680
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(240,240,245,0.5)",
                  marginLeft: 3,
                }}
              >
                kcal
              </span>
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "rgba(240,240,245,0.45)",
                marginTop: 2,
              }}
            >
              Calorías quemadas
            </p>
          </div>
          <div
            className="w-full h-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: "68%", background: "#EF4444" }}
            />
          </div>
        </Card>

        {/* Steps */}
        <Card className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(245,158,11,0.15)" }}
            >
              <Footprints size={18} style={{ color: "#F59E0B" }} />
            </div>
            <span
              style={{ fontSize: "0.7rem", color: "rgba(240,240,245,0.45)" }}
            >
              76%
            </span>
          </div>
          <div>
            <p
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#F0F0F5",
                lineHeight: 1.1,
              }}
            >
              9,521
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(240,240,245,0.5)",
                  marginLeft: 3,
                }}
              >
                pasos
              </span>
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "rgba(240,240,245,0.45)",
                marginTop: 2,
              }}
            >
              Pasos de hoy
            </p>
          </div>
          <div
            className="w-full h-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: "76%", background: "#F59E0B" }}
            />
          </div>
        </Card>

        {/* Water — interactive */}
        <Card className="flex flex-col gap-2 col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(34,211,238,0.15)" }}
              >
                <Droplets size={18} style={{ color: "#22D3EE" }} />
              </div>
              <div>
                <p
                  style={{
                    color: "#F0F0F5",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                  }}
                >
                  Hidratación
                </p>
                <p
                  style={{
                    color: "rgba(240,240,245,0.4)",
                    fontSize: "0.68rem",
                  }}
                >
                  {(water / 1000).toFixed(1)} L / {WATER_GOAL / 1000} L — toca
                  un vaso para añadir
                </p>
              </div>
            </div>
            <span
              style={{ color: "#22D3EE", fontWeight: 700, fontSize: "0.82rem" }}
            >
              {Math.round((water / WATER_GOAL) * 100)}%
            </span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {Array.from({ length: GLASSES_TOTAL }).map((_, i) => {
              const filled = i < filledGlasses;
              return (
                <button
                  key={i}
                  onClick={() => !filled && addWater(GLASS_ML)}
                  className="flex flex-col items-center gap-0.5 transition-all active:scale-90"
                  title={filled ? "Vaso completado" : `Añadir ${GLASS_ML}ml`}
                >
                  <span
                    style={{
                      fontSize: "1.4rem",
                      filter: filled ? "none" : "grayscale(1) opacity(0.4)",
                    }}
                  >
                    💧
                  </span>
                  <span
                    style={{
                      fontSize: "0.55rem",
                      color: filled ? "#22D3EE" : "rgba(240,240,245,0.25)",
                    }}
                  >
                    {GLASS_ML}ml
                  </span>
                </button>
              );
            })}
          </div>
          <div
            className="w-full h-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.min((water / WATER_GOAL) * 100, 100)}%`,
                background: "#22D3EE",
              }}
            />
          </div>
        </Card>

        {/* Heart Rate */}
        <Card className="flex flex-col gap-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(236,72,153,0.15)" }}
          >
            <Heart size={18} style={{ color: "#EC4899" }} />
          </div>
          <div>
            <p
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#F0F0F5",
                lineHeight: 1.1,
              }}
            >
              72
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(240,240,245,0.5)",
                  marginLeft: 3,
                }}
              >
                bpm
              </span>
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "rgba(240,240,245,0.45)",
                marginTop: 2,
              }}
            >
              Frec. cardíaca
            </p>
          </div>
        </Card>

        {/* Completed Workouts */}
        <Card className="flex flex-col gap-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(168,85,247,0.15)" }}
          >
            <span style={{ fontSize: "1rem" }}>🏋️</span>
          </div>
          <div>
            <p
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#F0F0F5",
                lineHeight: 1.1,
              }}
            >
              {completedWorkouts}
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(240,240,245,0.5)",
                  marginLeft: 3,
                }}
              >
                sesiones
              </span>
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "rgba(240,240,245,0.45)",
                marginTop: 2,
              }}
            >
              Entrenamientos
            </p>
          </div>
        </Card>
      </div>

      {/* Weekly Activity Chart */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3
              style={{ color: "#F0F0F5", fontWeight: 700, fontSize: "0.95rem" }}
            >
              Actividad Semanal
            </h3>
            <p style={{ color: "rgba(240,240,245,0.45)", fontSize: "0.72rem" }}>
              Calorías quemadas
            </p>
          </div>
          <div
            className="flex items-center gap-1"
            style={{ color: "#A855F7", fontSize: "0.75rem", fontWeight: 600 }}
          >
            <TrendingUp size={14} />
            +12%
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={weeklyActivity} barSize={28}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fill: "rgba(240,240,245,0.4)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <Bar
              dataKey="calorias"
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Heart Rate Chart */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3
              style={{ color: "#F0F0F5", fontWeight: 700, fontSize: "0.95rem" }}
            >
              Frecuencia Cardíaca
            </h3>
            <p style={{ color: "rgba(240,240,245,0.45)", fontSize: "0.72rem" }}>
              Hoy
            </p>
          </div>
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full"
            style={{
              background: "rgba(236,72,153,0.15)",
              color: "#EC4899",
              fontSize: "0.72rem",
              fontWeight: 600,
            }}
          >
            <Heart size={12} fill="#EC4899" />
            72 bpm
          </div>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={heartRateData}>
            <defs>
              <linearGradient id="hrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              tick={{ fill: "rgba(240,240,245,0.4)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[50, 140]} />
            <Tooltip content={<HRTooltip />} />
            <Area
              type="monotone"
              dataKey="bpm"
              stroke="#EC4899"
              strokeWidth={2}
              fill="url(#hrGradient)"
              dot={{ fill: "#EC4899", r: 3, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Workouts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3
            style={{ color: "#F0F0F5", fontWeight: 700, fontSize: "0.95rem" }}
          >
            Entrenamientos Recientes
          </h3>
          <Link
            to="/workouts"
            style={{ color: "#A855F7", fontSize: "0.75rem", fontWeight: 600 }}
          >
            Ver todos
          </Link>
        </div>
        <div className="space-y-2 flex flex-col gap-1">
          {recentWorkouts.map((w, i) => (
            <Link to="/workouts" key={i}>
              <div
                className="rounded-2xl p-4 flex items-center gap-3 cursor-pointer"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${w.color}20` }}
                >
                  <span style={{ fontSize: "1.1rem" }}>
                    {w.type === "Cardio"
                      ? "🏃"
                      : w.type === "Fuerza"
                        ? "💪"
                        : "🧘"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: "#F0F0F5",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                    }}
                  >
                    {w.name}
                  </p>
                  <p
                    style={{
                      color: "rgba(240,240,245,0.45)",
                      fontSize: "0.72rem",
                    }}
                  >
                    {w.duration} · {w.calories} kcal
                  </p>
                </div>
                <div
                  className="px-2 py-0.5 rounded-full shrink-0"
                  style={{
                    background: `${w.color}15`,
                    color: w.color,
                    fontSize: "0.65rem",
                    fontWeight: 600,
                  }}
                >
                  {w.type}
                </div>
                <ChevronRight
                  size={14}
                  style={{ color: "rgba(240,240,245,0.3)" }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
