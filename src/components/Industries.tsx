import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Truck, Car, HardHat, Landmark, Key, Package } from 'lucide-react';

function getIndustries(t: (key: string) => string, tObj: (key: string, options: any) => any) {
  const translatedIndustries = tObj('industries.industries', { returnObjects: true }) as any[];
  return [
    {
      icon: Truck,
      label: translatedIndustries[0].label,
      desc: translatedIndustries[0].desc,
      color: '#00d4ff',
    },
    {
      icon: Car,
      label: translatedIndustries[1].label,
      desc: translatedIndustries[1].desc,
      color: '#00ffcc',
    },
    {
      icon: HardHat,
      label: translatedIndustries[2].label,
      desc: translatedIndustries[2].desc,
      color: '#f59e0b',
    },
    {
      icon: Landmark,
      label: translatedIndustries[3].label,
      desc: translatedIndustries[3].desc,
      color: '#3b82f6',
    },
    {
      icon: Key,
      label: translatedIndustries[4].label,
      desc: translatedIndustries[4].desc,
      color: '#10b981',
    },
    {
      icon: Package,
      label: translatedIndustries[5].label,
      desc: translatedIndustries[5].desc,
      color: '#f43f5e',
    },
  ];
}

export default function Industries() {
  const { t } = useTranslation();
  const industries = getIndustries(t, t);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} id="industries" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#040b16]" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff25] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff25] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00ffcc] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            {t('industries.badge')}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight mb-4">
            {t('industries.title')}
            <span className="gradient-text-blue">{t('industries.titleHighlight')}</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            {t('industries.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {industries.map(({ icon: Icon, label, desc, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group glass rounded-2xl p-6 flex flex-col gap-4 hover:scale-[1.03] transition-transform duration-200 cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <div>
                <h3 className="font-display font-600 text-white text-base mb-1.5">{label}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
              <div
                className="mt-auto h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
