import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TrendingDown, ShieldCheck, Eye } from 'lucide-react';

function getStats(t: (key: string) => string, tObj: (key: string, options: any) => any) {
  const translatedStats = tObj('valueProposition.stats', { returnObjects: true }) as any[];
  return [
    {
      icon: TrendingDown,
      headline: translatedStats[0].headline,
      highlight: translatedStats[0].highlight,
      body: translatedStats[0].body,
      color: '#00ffcc',
      delay: 0,
    },
    {
      icon: ShieldCheck,
      headline: translatedStats[1].headline,
      highlight: translatedStats[1].highlight,
      body: translatedStats[1].body,
      color: '#00d4ff',
      delay: 0.15,
    },
    {
      icon: Eye,
      headline: translatedStats[2].headline,
      highlight: translatedStats[2].highlight,
      body: translatedStats[2].body,
      color: '#f59e0b',
      delay: 0.3,
    },
  ];
}

export default function ValueProposition() {
  const { t } = useTranslation();
  const stats = getStats(t, t);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#040b16] to-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00d4ff] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            {t('valueProposition.badge')}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight">
            {t('valueProposition.title')}
            <br />
            <span className="gradient-text-blue">{t('valueProposition.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {stats.map(({ icon: Icon, headline, highlight, body, color, delay }) => (
            <motion.div
              key={headline}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay }}
              className="group relative glass rounded-2xl p-8 overflow-hidden cursor-default hover:border-[rgba(0,212,255,0.3)] transition-all duration-300"
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${color}10 0%, transparent 60%)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              <h3 className="text-xl font-display font-600 text-white mb-1">{headline}</h3>
              <p className="text-2xl font-display font-700 mb-4" style={{ color }}>
                {highlight}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">{body}</p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
