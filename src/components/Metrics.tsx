import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Fuel, ShieldAlert, MapPin, Zap } from 'lucide-react';

interface Metric {
  icon: typeof Fuel;
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  color: string;
  desc: string;
}

function getMetrics(t: (key: string) => string): Metric[] {
  return [
    {
      icon: Fuel,
      prefix: '',
      value: 28,
      suffix: '%',
      label: t('metrics.fuelCostReduced.label'),
      color: '#00ffcc',
      desc: t('metrics.fuelCostReduced.desc'),
    },
    {
      icon: ShieldAlert,
      prefix: '',
      value: 35,
      suffix: '%',
      label: t('metrics.accidentReduction.label'),
      color: '#ef4444',
      desc: t('metrics.accidentReduction.desc'),
    },
    {
      icon: MapPin,
      prefix: '',
      value: 99.9,
      suffix: '%',
      label: t('metrics.trackingAccuracy.label'),
      color: '#00d4ff',
      desc: t('metrics.trackingAccuracy.desc'),
    },
    {
      icon: Zap,
      prefix: '+',
      value: 42,
      suffix: '%',
      label: t('metrics.efficiencyGain.label'),
      color: '#f59e0b',
      desc: t('metrics.efficiencyGain.desc'),
    },
  ];
}

function useCounter(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(id);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);
    return () => clearInterval(id);
  }, [inView, target, duration]);
  return count;
}

function MetricCard({ metric, inView, delay }: { metric: Metric; inView: boolean; delay: number }) {
  const { icon: Icon, prefix, value, suffix, label, color, desc } = metric;
  const count = useCounter(value, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="group relative glass rounded-2xl p-8 text-center overflow-hidden hover:scale-[1.03] transition-transform duration-200"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 50%, ${color}10, transparent 70%)` }}
      />

      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-5"
        style={{ background: `${color}15`, border: `1px solid ${color}25` }}
      >
        <Icon className="w-6 h-6" style={{ color }} />
      </div>

      <div className="font-display font-700 text-5xl mb-2" style={{ color }}>
        {prefix}{value % 1 !== 0 ? count.toFixed(1) : Math.round(count)}{suffix}
      </div>
      <div className="text-white font-600 text-base mb-2">{label}</div>
      <div className="text-slate-500 text-xs leading-relaxed">{desc}</div>

      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-40"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
    </motion.div>
  );
}

export default function Metrics() {
  const { t } = useTranslation();
  const metrics = getMetrics(t);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1a] to-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-25" />

      {/* Center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00d4ff05] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00d4ff] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            {t('metrics.badge')}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight">
            {t('metrics.title')}
            <span className="gradient-text-blue"> {t('metrics.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} metric={m} inView={inView} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
