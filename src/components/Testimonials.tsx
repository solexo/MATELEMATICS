import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';

function getTestimonials(t: (key: string) => string, tObj: (key: string, options: any) => any) {
  const translatedTestimonials = tObj('testimonials.testimonials', { returnObjects: true }) as any[];
  return [
  {
    name: 'Carlos Mendez',
    title: 'Head of Fleet Operations',
    company: 'TransGlobal Logistics',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=2',
    quote:
      'MATELEMATICS changed everything. We reduced fuel spend by 31% in the first quarter alone. The AI doesn\'t just show you data — it tells you exactly what to do with it. Our fleet of 240 vehicles now basically runs itself.',
    metric: '31% fuel savings',
    metricColor: '#00ffcc',
  },
  {
    name: 'Amara Diallo',
    title: 'Chief Executive Officer',
    company: 'SwiftRoute Delivery',
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=2',
    quote:
      'We evaluated 6 fleet management platforms. Nothing came close to MATELEMATICS. The predictive maintenance AI alone saved us two catastrophic breakdowns in month one. Our insurance premium dropped 18% after 6 months of verified safety data.',
    metric: '18% insurance reduction',
    metricColor: '#00d4ff',
  },
  {
    name: 'James Okonkwo',
    title: 'Director of Transport & Infrastructure',
    company: 'Lagos Metropolitan Authority',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=2',
    quote:
      'Managing a government fleet of 800+ vehicles used to be a nightmare. MATELEMATICS gave us real-time visibility, accountability, and a 40% improvement in driver behavior scores within 90 days. This is the future of public fleet management.',
    metric: '40% safety improvement',
    metricColor: '#f59e0b',
  },
  ];
}

export default function Testimonials() {
  const { t } = useTranslation();
  const testimonials = getTestimonials(t, t);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#040b16]" />
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff25] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00d4ff] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            {t('testimonials.badge')}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-700 text-white tracking-tight">
            {t('testimonials.title')}
            <span className="gradient-text-blue">{t('testimonials.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ name, title, company, avatar, quote, metric, metricColor }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group glass rounded-2xl p-7 flex flex-col gap-5 hover:border-[rgba(0,212,255,0.25)] transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 text-[#f59e0b] fill-[#f59e0b]" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote className="w-6 h-6 text-[#00d4ff20]" />

              {/* Quote text */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1">"{quote}"</p>

              {/* Metric badge */}
              <div
                className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full text-[11px] font-600"
                style={{ color: metricColor, background: `${metricColor}15`, border: `1px solid ${metricColor}25` }}
              >
                {metric}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-[rgba(0,212,255,0.08)]">
                <img
                  src={avatar}
                  alt={name}
                  className="w-10 h-10 rounded-full object-cover border border-[rgba(0,212,255,0.15)]"
                />
                <div>
                  <div className="text-white text-sm font-600">{name}</div>
                  <div className="text-slate-500 text-xs">{title}</div>
                  <div className="text-xs mt-0.5" style={{ color: metricColor }}>{company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
