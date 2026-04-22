import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronRight, MessageCircle } from 'lucide-react';

interface Vehicle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function makeVehicles(n: number): Vehicle[] {
  return Array.from({ length: n }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    vx: (Math.random() - 0.5) * 0.06,
    vy: (Math.random() - 0.5) * 0.06,
  }));
}

export default function FinalCTA() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [vehicles, setVehicles] = useState<Vehicle[]>(makeVehicles(14));

  useEffect(() => {
    const id = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          const nx = v.x + v.vx;
          const ny = v.y + v.vy;
          let nvx = v.vx;
          let nvy = v.vy;
          if (nx < 2 || nx > 98) nvx = -nvx;
          if (ny < 2 || ny > 98) nvy = -nvy;
          return { x: Math.max(2, Math.min(98, nx)), y: Math.max(2, Math.min(98, ny)), vx: nvx, vy: nvy };
        })
      );
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} id="cta" className="relative py-32 overflow-hidden">
      {/* BG layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1a] to-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-25" />

      {/* Animated blur map background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {vehicles.map((v, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#00d4ff40] transition-all duration-300"
            style={{ left: `${v.x}%`, top: `${v.y}%` }}
          />
        ))}
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#00d4ff08] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-5"
        >
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium text-[#00ffcc] tracking-widest uppercase animate-neon-border">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
            {t('finalCTA.badge')}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl lg:text-6xl font-700 leading-[1.06] tracking-tight mb-6"
        >
          <span className="text-white">{t('finalCTA.title')}</span>
          <br />
          <span className="gradient-text-blue">{t('finalCTA.titleHighlight')}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {t('finalCTA.description')} {' '}
          <span className="text-[#00ffcc] font-medium">{t('finalCTA.descriptionHighlight')}</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <a
            href="#"
            className="group flex items-center justify-center gap-2 bg-gradient-to-r from-[#00d4ff] to-[#00b8d9] text-black font-600 px-8 py-4 rounded-xl text-base glow-blue hover:scale-105 transition-transform duration-200"
          >
            {t('finalCTA.bookDemo')}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#"
            className="group flex items-center justify-center gap-2 glass border border-[rgba(0,212,255,0.25)] text-slate-300 hover:text-white hover:border-[rgba(0,212,255,0.5)] font-medium px-8 py-4 rounded-xl text-base transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5 text-[#00d4ff]" />
            {t('finalCTA.talkExpert')}
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8 text-sm text-slate-500"
        >
          {(t('finalCTA.trustIndicators', { returnObjects: true }) as string[]).map(
            (item: string) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#00d4ff]" />
                {item}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
