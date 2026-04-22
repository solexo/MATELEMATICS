import { Zap, Twitter, Linkedin, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const links = t('footer.links', { returnObjects: true }) as Record<string, string[]>;

  return (
    <footer className="relative border-t border-[rgba(0,212,255,0.1)] bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00ffcc] flex items-center justify-center glow-blue">
                <Zap className="w-4 h-4 text-black fill-black" />
              </div>
              <span className="font-display font-700 text-[17px] tracking-tight text-white">
                MATE<span className="gradient-text-blue">LEMATICS</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-[#00d4ff] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-600 text-slate-400 uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-[#00d4ff] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[rgba(255,255,255,0.05)]">
          <p className="text-slate-600 text-sm">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
            <span className="text-xs text-slate-500">{t('footer.status')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
