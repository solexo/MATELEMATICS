import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Play, Shield, Zap, TrendingDown } from 'lucide-react';

interface Vehicle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  status: 'moving' | 'idle' | 'alert';
  speed: number;
}

function useVehicles(count: number) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      status: i % 7 === 0 ? 'alert' : i % 3 === 0 ? 'idle' : 'moving',
      speed: Math.floor(Math.random() * 80) + 30,
    }))
  );

  useEffect(() => {
    const id = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          let nx = v.x + v.vx;
          let ny = v.y + v.vy;
          let nvx = v.vx;
          let nvy = v.vy;
          if (nx < 2 || nx > 98) nvx = -nvx;
          if (ny < 2 || ny > 98) nvy = -nvy;
          nx = Math.max(2, Math.min(98, nx));
          ny = Math.max(2, Math.min(98, ny));
          return { ...v, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
    }, 50);
    return () => clearInterval(id);
  }, []);

  return vehicles;
}

const statusColor: Record<string, string> = {
  moving: '#00d4ff',
  idle: '#f59e0b',
  alert: '#ef4444',
};

export default function Hero() {
  const { t } = useTranslation();
  const vehicles = useVehicles(22);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw route lines between nearby vehicles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(0,212,255,0.06)';
    ctx.lineWidth = 1;
    vehicles.forEach((v, i) => {
      vehicles.slice(i + 1).forEach((w) => {
        const dx = v.x - w.x;
        const dy = v.y - w.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 18) {
          ctx.beginPath();
          ctx.moveTo((v.x / 100) * canvas.width, (v.y / 100) * canvas.height);
          ctx.lineTo((w.x / 100) * canvas.width, (w.y / 100) * canvas.height);
          ctx.stroke();
        }
      });
    });
  }, [vehicles]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1a] to-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[#00d4ff06] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-[#00ffcc04] blur-[80px] pointer-events-none" />

      {/* Map canvas for vehicle trails */}
      <canvas
        ref={canvasRef}
        width={1400}
        height={900}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
      />

      {/* Vehicle dots on map */}
      <div className="absolute inset-0 pointer-events-none">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="absolute"
            style={{ left: `${v.x}%`, top: `${v.y}%`, transform: 'translate(-50%,-50%)' }}
          >
            {/* Ping ring */}
            <div
              className="absolute rounded-full animate-vehicle-ping"
              style={{
                width: 18,
                height: 18,
                top: -5,
                left: -5,
                border: `1px solid ${statusColor[v.status]}`,
                animationDelay: `${v.id * 0.15}s`,
              }}
            />
            {/* Dot */}
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: statusColor[v.status], boxShadow: `0 0 6px ${statusColor[v.status]}` }}
            />
          </div>
        ))}
      </div>

      {/* Globe wireframe suggestion lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="50%" cy="50%" rx="38%" ry="30%" stroke="#00d4ff" strokeWidth="0.5" fill="none" />
        <ellipse cx="50%" cy="50%" rx="25%" ry="30%" stroke="#00d4ff" strokeWidth="0.5" fill="none" />
        <ellipse cx="50%" cy="50%" rx="38%" ry="10%" stroke="#00d4ff" strokeWidth="0.3" fill="none" />
        <ellipse cx="50%" cy="50%" rx="38%" ry="20%" stroke="#00d4ff" strokeWidth="0.3" fill="none" />
        <line x1="12%" y1="50%" x2="88%" y2="50%" stroke="#00d4ff" strokeWidth="0.4" />
        <line x1="50%" y1="20%" x2="50%" y2="80%" stroke="#00d4ff" strokeWidth="0.4" />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 animate-neon-border"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
            <span className="text-xs font-medium text-[#00ffcc] tracking-widest uppercase">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-display text-5xl lg:text-7xl font-700 leading-[1.06] tracking-tight mb-6"
          >
            <span className="text-white">{t('hero.headline.line1')}</span>
            <br />
            <span className="gradient-text-blue text-glow-blue animate-flicker">
              {t('hero.headline.line2')}
            </span>
            <br />
            <span className="text-white">{t('hero.headline.line3')}</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg"
          >
            {t('hero.sub')}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#cta"
              className="group flex items-center gap-2 bg-gradient-to-r from-[#00d4ff] to-[#00b8d9] text-black font-600 px-7 py-3.5 rounded-xl text-sm glow-blue hover:scale-105 transition-transform duration-200"
            >
              {t('hero.cta.requestDemo')}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#dashboard"
              className="group flex items-center gap-2 glass border border-[rgba(0,212,255,0.25)] text-slate-300 hover:text-white hover:border-[rgba(0,212,255,0.5)] font-medium px-7 py-3.5 rounded-xl text-sm transition-all duration-200"
            >
              <Play className="w-4 h-4 text-[#00d4ff]" />
              {t('hero.cta.watchDashboard')}
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { icon: TrendingDown, key: 'fuelSavings', color: '#00ffcc' },
              { icon: Shield, key: 'fewerAccidents', color: '#00d4ff' },
              { icon: Zap, key: 'uptime', color: '#f59e0b' },
            ].map(({ icon: Icon, key, color }) => (
              <div key={key} className="flex items-center gap-2">
                <Icon className="w-4 h-4" style={{ color }} />
                <span className="text-xs text-slate-400 font-medium">{t(`hero.trust.${key}`)}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Floating dashboard widget */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="hidden lg:block"
        >
          <HeroDashboardCard vehicles={vehicles} />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />
    </section>
  );
}

function HeroDashboardCard({ vehicles }: { vehicles: Vehicle[] }) {
  const { t } = useTranslation();
  const moving = vehicles.filter((v) => v.status === 'moving').length;
  const alerts = vehicles.filter((v) => v.status === 'alert').length;
  const idle = vehicles.filter((v) => v.status === 'idle').length;

  const [notifications, setNotifications] = useState([
    { id: 1, text: t('hero.dashboard.notifications.exceededSpeed'), type: 'alert', time: '0s ago' },
    { id: 2, text: t('hero.dashboard.notifications.optimizedRoute'), type: 'info', time: '12s ago' },
    { id: 3, text: t('hero.dashboard.notifications.fuelAnomaly'), type: 'warn', time: '31s ago' },
  ]);

  useEffect(() => {
    const messages = [
      { text: t('hero.dashboard.notifications.predictiveMaintenance'), type: 'warn' },
      { text: t('hero.dashboard.notifications.aiRerouted'), type: 'info' },
      { text: t('hero.dashboard.notifications.driverFatigue'), type: 'alert' },
      { text: t('hero.dashboard.notifications.geofenceBreach'), type: 'alert' },
      { text: t('hero.dashboard.notifications.efficiencyUp'), type: 'info' },
    ];
    let i = 0;
    const id = setInterval(() => {
      const msg = messages[i % messages.length];
      setNotifications((prev) => [
        { id: Date.now(), text: msg.text, type: msg.type, time: 'just now' },
        ...prev.slice(0, 2),
      ]);
      i++;
    }, 3500);
    return () => clearInterval(id);
  }, [t]);

  return (
    <div className="animate-float relative">
      {/* Main card */}
      <div className="glass rounded-2xl p-5 animate-neon-border w-[380px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">{t('hero.dashboard.fleetCommand')}</div>
            <div className="text-sm font-display font-600 text-white">{t('hero.dashboard.aiControlCenter')}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-pulse" />
            <span className="text-[10px] text-[#00ffcc] font-medium">{t('hero.dashboard.live')}</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { key: 'active', value: moving, color: '#00d4ff' },
            { key: 'idle', value: idle, color: '#f59e0b' },
            { key: 'alerts', value: alerts, color: '#ef4444' },
          ].map(({ key, value, color }) => (
            <div key={key} className="bg-[rgba(0,0,0,0.3)] rounded-xl p-3 text-center">
              <div className="text-2xl font-display font-700" style={{ color }}>
                {value}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">{t(`hero.dashboard.${key}`)}</div>
            </div>
          ))}
        </div>

        {/* Mini map */}
        <div className="relative h-28 bg-[#050d1a] rounded-xl overflow-hidden mb-4 border border-[rgba(0,212,255,0.08)]">
          <div className="absolute inset-0 grid-bg opacity-50" />
          {vehicles.slice(0, 12).map((v) => (
            <div
              key={v.id}
              className="absolute w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{
                left: `${v.x}%`,
                top: `${v.y}%`,
                transform: 'translate(-50%,-50%)',
                background: statusColor[v.status],
                boxShadow: `0 0 4px ${statusColor[v.status]}`,
              }}
            />
          ))}
          <div className="absolute bottom-2 left-2 text-[9px] text-[#00d4ff] font-medium opacity-70">
            {t('hero.dashboard.liveTracking')}
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-2">
          {notifications.map((n, idx) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2.5 bg-[rgba(0,0,0,0.25)] rounded-lg px-3 py-2"
            >
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                style={{
                  background: n.type === 'alert' ? '#ef4444' : n.type === 'warn' ? '#f59e0b' : '#00d4ff',
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-slate-300 leading-tight">{n.text}</p>
                <p className="text-[9px] text-slate-600 mt-0.5">{idx === 0 ? n.time : `${(idx + 1) * 12}s ago`}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating speed chip */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -right-8 top-8 glass rounded-xl px-3 py-2 border border-[rgba(0,212,255,0.2)]"
      >
        <div className="text-[10px] text-slate-500 mb-0.5">{t('hero.dashboard.avgSpeed')}</div>
        <div className="text-lg font-display font-700 gradient-text-blue">64 km/h</div>
      </motion.div>

      {/* AI score chip */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -left-10 bottom-16 glass rounded-xl px-3 py-2 border border-[rgba(255,204,0,0.2)]"
      >
        <div className="text-[10px] text-slate-500 mb-0.5">{t('hero.dashboard.aiScore')}</div>
        <div className="text-lg font-display font-700 text-[#00ffcc]">94.2</div>
      </motion.div>
    </div>
  );
}
