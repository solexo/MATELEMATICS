import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Cpu, Cloud, BrainCircuit, LucideIcon } from 'lucide-react';

interface Step {
  step: string;
  title: string;
  desc: string;
}

export default function HowItWorks() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const steps = (t('howItWorks.steps', { returnObjects: true }) as Step[]).map((step: Step, index: number) => ({
    ...step,
    icon: [Cpu, Cloud, BrainCircuit][index] as LucideIcon,
    color: ['#00d4ff', '#00ffcc', '#f59e0b'][index],
  }));

  return (
    <section ref={ref} id="how-it-works" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#030712]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00d4ff06] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00d4ff] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            {t('howItWorks.badge')}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight">
            {t('howItWorks.title')}
            <span className="gradient-text-blue"> {t('howItWorks.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[16.66%] right-[16.66%] h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="h-full bg-gradient-to-r from-[#00d4ff] via-[#00ffcc] to-[#f59e0b] origin-left"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(({ step, icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Step circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                      boxShadow: `0 0 30px ${color}20`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color }} />
                  </div>
                  {/* Step number badge */}
                  <div
                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-display font-700"
                    style={{ background: color, color: '#000' }}
                  >
                    {i + 1}
                  </div>
                </div>

                <div className="text-[10px] font-mono font-600 tracking-widest mb-2" style={{ color }}>
                  STEP {step}
                </div>
                <h3 className="font-display font-600 text-white text-xl mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
