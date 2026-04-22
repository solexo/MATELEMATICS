import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Brain, Camera, Wrench, Fuel, Navigation } from 'lucide-react';

const products = [
  {
    icon: MapPin,
    title: 'AI GPS Fleet Tracking',
    desc: 'Sub-meter accuracy with real-time position updates every second. AI detects unusual patterns, unauthorized stops, and route deviations instantly.',
    color: '#00d4ff',
    tag: 'Core',
  },
  {
    icon: Brain,
    title: 'Driver Behavior Intelligence',
    desc: 'Machine learning models score every driver on acceleration, braking, cornering, and fatigue — triggering alerts before risk escalates.',
    color: '#00ffcc',
    tag: 'AI Powered',
  },
  {
    icon: Camera,
    title: 'Smart Dashcam System',
    desc: 'HD in-cab and road-facing cameras with edge AI processing. Automatic incident tagging, driver distraction detection, and cloud evidence vault.',
    color: '#3b82f6',
    tag: 'Vision AI',
  },
  {
    icon: Wrench,
    title: 'Predictive Maintenance AI',
    desc: 'Sensor fusion across OBD-II, CAN bus, and telemetry data predicts mechanical failures up to 30 days before they happen.',
    color: '#f59e0b',
    tag: 'Predictive',
  },
  {
    icon: Fuel,
    title: 'Fuel Optimization Engine',
    desc: 'Real-time fuel consumption monitoring with AI anomaly detection. Identifies theft, excessive idling, and inefficient driving patterns.',
    color: '#10b981',
    tag: 'Savings',
  },
  {
    icon: Navigation,
    title: 'Route Intelligence System',
    desc: 'Dynamic routing that adapts to live traffic, weather, delivery windows, and vehicle load — reducing total drive time by up to 22%.',
    color: '#f43f5e',
    tag: 'Logistics',
  },
];

export default function ProductEcosystem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} id="platform" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#040b16]" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff30] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff30] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00ffcc] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Platform Modules
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight mb-4">
            A modular AI platform
            <br />
            <span className="gradient-text-blue">built for enterprise fleets</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            Six deeply integrated intelligence modules that work independently or as a unified command layer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map(({ icon: Icon, title, desc, color, tag }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative glass rounded-2xl p-6 overflow-hidden hover:scale-[1.02] transition-transform duration-300 cursor-default"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 100%, ${color}12 0%, transparent 65%)` }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <span
                  className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                  style={{ color, background: `${color}15`, border: `1px solid ${color}20` }}
                >
                  {tag}
                </span>
              </div>

              <h3 className="font-display font-600 text-white text-base mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>

              {/* Bottom border on hover */}
              <div
                className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
