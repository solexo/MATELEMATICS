import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, CheckCircle, Zap, TrendingUp, Bell } from 'lucide-react';

interface Vehicle {
  id: number;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  status: 'moving' | 'idle' | 'alert';
  driver: string;
  score: number;
  fuel: number;
}

const statusColor = { moving: '#00d4ff', idle: '#f59e0b', alert: '#ef4444' };

const prefixes = ['TRK', 'VAN', 'CAR', 'BUS', 'HVY'];
const drivers = ['J. Martinez', 'K. Osei', 'L. Zhang', 'S. Patel', 'A. Nkosi', 'M. Torres', 'R. Hassan', 'B. Ivanov'];

function makeVehicles(n: number): Vehicle[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    name: `${prefixes[i % prefixes.length]}-${String(i + 1).padStart(3, '0')}`,
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    speed: Math.floor(Math.random() * 90) + 20,
    status: i % 8 === 0 ? 'alert' : i % 4 === 0 ? 'idle' : 'moving',
    driver: drivers[i % drivers.length],
    score: Math.floor(Math.random() * 25) + 72,
    fuel: Math.floor(Math.random() * 60) + 30,
  }));
}

const alertMessages = [
  { text: 'TRK-007 exceeded 90 km/h limit', type: 'alert' as const },
  { text: 'AI optimized 4 routes — saving 34 min', type: 'info' as const },
  { text: 'VAN-012: Fuel anomaly detected', type: 'warn' as const },
  { text: 'Driver fatigue — HVY-003', type: 'alert' as const },
  { text: 'Predictive maintenance — CAR-019', type: 'warn' as const },
  { text: 'Geofence breach — BUS-002', type: 'alert' as const },
  { text: 'Fleet score improved +2.4 pts', type: 'info' as const },
];

interface FuelBar { label: string; value: number; color: string }
const fuelData: FuelBar[] = [
  { label: 'Mon', value: 82, color: '#00d4ff' },
  { label: 'Tue', value: 74, color: '#00d4ff' },
  { label: 'Wed', value: 91, color: '#00d4ff' },
  { label: 'Thu', value: 68, color: '#00ffcc' },
  { label: 'Fri', value: 77, color: '#00d4ff' },
  { label: 'Sat', value: 55, color: '#00d4ff' },
  { label: 'Sun', value: 42, color: '#00d4ff' },
];

export default function LiveDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [vehicles, setVehicles] = useState<Vehicle[]>(makeVehicles(18));
  const [alerts, setAlerts] = useState(alertMessages.slice(0, 4));
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          let nx = v.x + v.vx;
          let ny = v.y + v.vy;
          let nvx = v.vx;
          let nvy = v.vy;
          if (nx < 5 || nx > 95) nvx = -nvx;
          if (ny < 5 || ny > 95) nvy = -nvy;
          nx = Math.max(5, Math.min(95, nx));
          ny = Math.max(5, Math.min(95, ny));
          return { ...v, x: nx, y: ny, vx: nvx, vy: nvy, speed: Math.max(0, v.speed + (Math.random() - 0.5) * 4) };
        })
      );
      setTime(new Date().toLocaleTimeString());
    }, 60);

    const alertId = setInterval(() => {
      const msg = alertMessages[Math.floor(Math.random() * alertMessages.length)];
      setAlerts((prev) => [{ ...msg }, ...prev.slice(0, 3)]);
    }, 3000);

    return () => {
      clearInterval(id);
      clearInterval(alertId);
    };
  }, []);

  const moving = vehicles.filter((v) => v.status === 'moving').length;
  const alertCount = vehicles.filter((v) => v.status === 'alert').length;
  const avgScore = Math.round(vehicles.reduce((a, v) => a + v.score, 0) / vehicles.length);

  return (
    <section ref={ref} id="dashboard" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#040b16] to-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#00d4ff] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Live Command Center
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight mb-4">
            Military-grade fleet control.
            <br />
            <span className="gradient-text-blue">In your browser.</span>
          </h2>
        </motion.div>

        {/* Dashboard shell */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-3xl overflow-hidden border border-[rgba(0,212,255,0.15)] animate-neon-border"
        >
          {/* Titlebar */}
          <div className="flex items-center justify-between px-5 py-3 bg-[rgba(0,0,0,0.4)] border-b border-[rgba(0,212,255,0.1)]">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
              <span className="text-xs text-slate-500 ml-3 font-mono">MATELEMATICS · COMMAND CENTER v3.8</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
              <span className="text-[10px] text-[#00ffcc] font-medium font-mono">{time}</span>
            </div>
          </div>

          {/* Main grid */}
          <div className="grid lg:grid-cols-3 gap-0">
            {/* Left: Map */}
            <div className="lg:col-span-2 relative bg-[#050d1a] h-[420px] border-r border-[rgba(0,212,255,0.08)]">
              <div className="absolute inset-0 grid-bg opacity-40" />

              {/* Map decorations */}
              <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
                <circle cx="50%" cy="50%" r="35%" stroke="#00d4ff" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
                <circle cx="50%" cy="50%" r="20%" stroke="#00d4ff" strokeWidth="0.4" fill="none" strokeDasharray="2 6" />
              </svg>

              {/* Vehicles */}
              {vehicles.map((v) => (
                <div
                  key={v.id}
                  className="absolute transition-all duration-200 group"
                  style={{ left: `${v.x}%`, top: `${v.y}%`, transform: 'translate(-50%,-50%)' }}
                >
                  <div
                    className="absolute rounded-full animate-vehicle-ping"
                    style={{
                      width: 16,
                      height: 16,
                      top: -5,
                      left: -5,
                      border: `1px solid ${statusColor[v.status]}`,
                      animationDelay: `${v.id * 0.2}s`,
                    }}
                  />
                  <div
                    className="w-2 h-2 rounded-full cursor-pointer z-10 relative"
                    style={{ background: statusColor[v.status], boxShadow: `0 0 6px ${statusColor[v.status]}` }}
                  />
                  {/* Tooltip */}
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-20 whitespace-nowrap bg-[#0a0f1e] border border-[rgba(0,212,255,0.2)] rounded-lg px-2.5 py-1.5">
                    <p className="text-[10px] text-white font-medium">{v.name}</p>
                    <p className="text-[9px] text-slate-400">{Math.round(v.speed)} km/h · {v.driver}</p>
                  </div>
                </div>
              ))}

              {/* Map overlay stats */}
              <div className="absolute top-3 left-3 flex gap-2">
                {[
                  { label: `${moving} Moving`, color: '#00d4ff' },
                  { label: `${alertCount} Alerts`, color: '#ef4444' },
                ].map(({ label, color }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 bg-[rgba(0,0,0,0.6)] rounded-lg px-2.5 py-1 border"
                    style={{ borderColor: `${color}30` }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />
                    <span className="text-[10px] font-medium" style={{ color }}>{label}</span>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-3 right-3 text-[9px] font-mono text-slate-600">
                GPS · {vehicles.length} units tracked
              </div>
            </div>

            {/* Right: Panels */}
            <div className="flex flex-col divide-y divide-[rgba(0,212,255,0.08)]">
              {/* AI Score */}
              <div className="p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Fleet AI Score</div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-display font-700 gradient-text-blue">{avgScore}</span>
                  <span className="text-slate-500 text-sm mb-1">/100</span>
                  <span className="text-[#00ffcc] text-xs mb-1 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +2.4
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(0,212,255,0.1)] rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${avgScore}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.5 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#00ffcc]"
                  />
                </div>
              </div>

              {/* Fuel chart */}
              <div className="p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Fuel Consumption</div>
                <div className="flex items-end gap-1 h-16">
                  {fuelData.map(({ label, value, color }) => (
                    <div key={label} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={inView ? { height: `${(value / 100) * 60}px` } : {}}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="w-full rounded-sm"
                        style={{ background: color, opacity: 0.7 }}
                      />
                      <span className="text-[8px] text-slate-600">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div className="p-4 flex-1 overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest">AI Alerts</div>
                  <Bell className="w-3.5 h-3.5 text-[#00d4ff]" />
                </div>
                <div className="space-y-2">
                  {alerts.map((a, idx) => (
                    <motion.div
                      key={`${a.text}-${idx}`}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-2 bg-[rgba(0,0,0,0.25)] rounded-lg px-2.5 py-2"
                    >
                      {a.type === 'alert' ? (
                        <AlertTriangle className="w-3 h-3 text-[#ef4444] flex-shrink-0 mt-0.5" />
                      ) : a.type === 'warn' ? (
                        <Zap className="w-3 h-3 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                      )}
                      <p className="text-[10px] text-slate-300 leading-tight">{a.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex items-center gap-6 px-5 py-3 bg-[rgba(0,0,0,0.4)] border-t border-[rgba(0,212,255,0.08)]">
            {[
              { label: 'Total Vehicles', value: vehicles.length, color: '#00d4ff' },
              { label: 'Active Routes', value: moving, color: '#00ffcc' },
              { label: 'Open Alerts', value: alertCount, color: '#ef4444' },
              { label: 'Avg Speed', value: `${Math.round(vehicles.reduce((a, v) => a + v.speed, 0) / vehicles.length)} km/h`, color: '#f59e0b' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-[10px] text-slate-600">{label}:</span>
                <span className="text-xs font-display font-600" style={{ color }}>{value}</span>
              </div>
            ))}
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
              <span className="text-[10px] text-[#00ffcc] font-medium">AI Engine Active</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
