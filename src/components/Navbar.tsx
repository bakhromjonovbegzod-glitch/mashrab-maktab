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
    { id: 'achievements', label: t.nav.achievements },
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
          ? theme === 'dark'
            ? 'bg-[#0B101D]/95 backdrop-blur-md shadow-sm border-b border-slate-800 py-3'
            : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-3'
          : 'bg-[#0B132B]/90 backdrop-blur-sm border-b border-white/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logotip */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="flex items-center gap-2.5 text-left shrink-0"
        >
          <SchoolLogo className="w-9 h-9 sm:w-10 sm:h-10 shadow-md rounded-xl" />
          <div className="leading-tight">
            <span
              className={`block text-xs sm:text-base font-extrabold tracking-tight ${
                scrolled && theme !== 'dark' ? 'text-[#0B132B]' : 'text-white'
              }`}
            >
              {t.brandName}
            </span>
            <span
              className={`block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider ${
                scrolled && theme !== 'dark' ? 'text-amber-600' : 'text-amber-400'
              }`}
            >
              {t.brandSub}
            </span>
          </div>
        </button>

        {/* Desktop menyu */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? scrolled && theme !== 'dark'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-white/15 text-white'
                    : scrolled && theme !== 'dark'
                    ? 'text-slate-600 hover:text-[#0B132B] hover:bg-slate-100'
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
          <div
            className={`hidden sm:flex items-center rounded-xl border p-0.5 text-[11px] font-bold ${
              scrolled && theme !== 'dark'
                ? 'border-slate-200 bg-slate-50 text-slate-700'
                : 'border-white/20 bg-white/10 text-white'
            }`}
          >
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
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                scrolled && theme !== 'dark'
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
              title={t.colorTooltip}
            >
              <Palette className="w-4 h-4 text-amber-500" />
              <span className="hidden md:inline">{t.colorBtn}</span>
            </button>

            {paletteOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-50 text-slate-800">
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
                      theme === item.id ? 'bg-amber-50 text-amber-700' : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-4 h-4 rounded-full border border-slate-300"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{t.themes[item.id]}</span>
                    </span>
                    {theme === item.id && <Check className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="tel:+998901234567"
            className={`hidden xl:flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${
              scrolled && theme !== 'dark' ? 'text-slate-700 hover:text-blue-700' : 'text-slate-200 hover:text-white'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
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
            className={`lg:hidden p-2 rounded-xl border ${
              scrolled && theme !== 'dark'
                ? 'border-slate-200 text-slate-800 bg-slate-50'
                : 'border-white/20 text-white bg-white/10'
            }`}
            aria-label={t.menuAriaLabel}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil ochiluvchi menyu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 shadow-lg text-slate-800">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> {t.mobileLangLabel}
            </span>
            <div className="flex gap-1">
              {(['uz', 'ru', 'en'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
                    lang === code ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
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
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50'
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
