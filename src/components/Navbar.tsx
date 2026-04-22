import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Zap, Menu, X, ChevronRight, Globe } from 'lucide-react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { key: 'platform', href: '#platform' },
    { key: 'dashboard', href: '#dashboard' },
    { key: 'howItWorks', href: '#how-it-works' },
    { key: 'industries', href: '#industries' },
    { key: 'pricing', href: '#cta' },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-[rgba(0,212,255,0.15)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00ffcc] flex items-center justify-center glow-blue">
            <Zap className="w-4 h-4 text-black fill-black" />
          </div>
          <span className="font-display font-700 text-[17px] tracking-tight text-white">
            MATE<span className="gradient-text-blue">LEMATICS</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm text-slate-400 hover:text-[#00d4ff] transition-colors duration-200 font-medium"
            >
              {t(`navbar.nav.${link.key}`)}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => changeLanguage(i18n.language === 'en' ? 'fr' : 'en')}
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-medium px-3 py-2 rounded-lg"
          >
            <Globe className="w-4 h-4" />
            <span className="text-xs uppercase">{i18n.language === 'en' ? 'FR' : 'EN'}</span>
          </button>
          <a
            href="#cta"
            className="text-sm text-slate-300 hover:text-white transition-colors font-medium px-4 py-2"
          >
            {t('navbar.signIn')}
          </a>
          <a
            href="#cta"
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#00d4ff] to-[#00b8d9] text-black font-600 text-sm px-5 py-2.5 rounded-lg glow-blue hover:scale-105 transition-transform duration-200"
          >
            {t('navbar.requestDemo')} <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-slate-300 p-2"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-[rgba(0,212,255,0.1)] px-6 py-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-[#00d4ff] transition-colors font-medium"
              >
                {t(`navbar.nav.${link.key}`)}
              </a>
            ))}
            <button
              onClick={() => {
                changeLanguage(i18n.language === 'en' ? 'fr' : 'en');
                setMobileOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 text-slate-300 hover:text-[#00d4ff] transition-colors font-medium px-3 py-2 rounded-lg"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs uppercase">{i18n.language === 'en' ? 'FR' : 'EN'}</span>
            </button>
            <a
              href="#cta"
              onClick={() => setMobileOpen(false)}
              className="bg-gradient-to-r from-[#00d4ff] to-[#00b8d9] text-black font-600 text-sm px-5 py-2.5 rounded-lg text-center mt-2"
            >
              {t('navbar.requestDemo')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
