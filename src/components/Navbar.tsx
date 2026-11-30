import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, Palette, Check, Globe } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';
import { type Lang, TRANSLATIONS } from '../data/translations';

export type SchoolTheme = 'navy' | 'emerald' | 'royal' | 'dark';

interface NavbarProps {
  onNavigate: (id: string) => void;
  activeSection: string;
  theme: SchoolTheme;
  onChangeTheme: (theme: SchoolTheme) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

const THEME_IDS: { id: SchoolTheme; color: string }[] = [
  { id: 'navy', color: '#0B132B' },
  { id: 'emerald', color: '#064E3B' },
  { id: 'royal', color: '#1D4ED8' },
  { id: 'dark', color: '#111827' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  activeSection,
  theme,
  onChangeTheme,
  lang,
  onChangeLang,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!paletteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen]);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'programs', label: t.nav.programs },
    { id: 'teachers', label: t.nav.teachers },
    { id: 'tuition', label: t.nav.tuition },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070D1F]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-[#070D1F]/80 backdrop-blur-sm border-b border-white/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logotip */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="flex items-center gap-2 sm:gap-2.5 text-left shrink-0 min-w-0"
        >
          <SchoolLogo className="w-8 h-8 sm:w-10 sm:h-10 shadow-md rounded-xl shrink-0" />
          <div className="leading-tight min-w-0">
            <span className="block text-[11px] sm:text-sm xl:text-base font-extrabold tracking-tight text-white truncate max-w-[150px] sm:max-w-none">
              {t.brandName}
            </span>
            <span className="block text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-amber-400 truncate">
              {t.brandSub}
            </span>
          </div>
        </button>

        {/* Desktop menyu */}
        <nav className="hidden xl:flex items-center gap-0.5 min-w-0">
          {links.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-2.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* O'ng tugmalar: Til + Rang + Qabul */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* 3 til tanlagichi (UZ / RU / EN) */}
          <div className="hidden sm:flex items-center rounded-xl border border-white/20 bg-white/10 text-white p-0.5 text-[11px] font-bold">
            {(['uz', 'ru', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2 py-1 rounded-lg uppercase transition-colors ${
                  lang === code
                    ? 'bg-amber-500 text-white'
                    : 'hover:bg-white/10 opacity-80 hover:opacity-100'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Rang o'zgartirish tugmasi */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPaletteOpen(!paletteOpen)}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 text-xs font-bold transition-colors"
              title={t.colorTooltip}
            >
              <Palette className="w-4 h-4 text-amber-400" />
              <span className="hidden md:inline">{t.colorBtn}</span>
            </button>

            {paletteOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#0F172A] border border-slate-700 shadow-2xl p-2 z-50 text-slate-100">
                <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t.colorMenuTitle}
                </div>
                {THEME_IDS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onChangeTheme(item.id);
                      setPaletteOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      theme === item.id ? 'bg-amber-500/20 text-amber-300' : 'hover:bg-slate-800 text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-4 h-4 rounded-full border border-slate-500"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{t.themes[item.id]}</span>
                    </span>
                    {theme === item.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="tel:+998901234567"
            className="hidden 2xl:flex items-center gap-1.5 text-xs font-bold whitespace-nowrap text-slate-200 hover:text-white"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.ctaPhone}</span>
          </a>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase tracking-wider shadow-sm whitespace-nowrap"
          >
            {t.ctaApply}
          </button>

          {/* Mobil menyu tugmasi */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 rounded-xl border border-white/20 text-white bg-white/10"
            aria-label={t.menuAriaLabel}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil ochiluvchi menyu */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0B132B] border-b border-white/10 px-4 py-4 shadow-lg text-white">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> {t.mobileLangLabel}
            </span>
            <div className="flex gap-1">
              {(['uz', 'ru', 'en'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
                    lang === code ? 'bg-amber-500 text-white' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            {links.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-bold ${
                  activeSection === item.id
                    ? 'bg-white/15 text-amber-400'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 w-full py-3 rounded-xl theme-accent-btn text-white text-sm font-bold uppercase"
            >
              {t.ctaApply}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
