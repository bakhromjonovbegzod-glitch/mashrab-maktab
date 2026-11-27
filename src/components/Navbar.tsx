import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';

interface NavbarProps {
  onNavigate: (id: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'hero', label: 'Bosh sahifa' },
    { id: 'programs', label: 'Dasturlar' },
    { id: 'teachers', label: 'Ustozlar' },
    { id: 'tuition', label: 'To\'lov va Grant' },
    { id: 'contact', label: 'Aloqa' },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-3'
          : 'bg-[#0B132B]/90 backdrop-blur-sm border-b border-white/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logotip */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="flex items-center gap-3 text-left shrink-0"
        >
          <SchoolLogo className="w-10 h-10 shadow-md rounded-xl" />
          <div className="leading-tight">
            <span
              className={`block text-sm sm:text-base font-extrabold tracking-tight ${
                scrolled ? 'text-[#0B132B]' : 'text-white'
              }`}
            >
              BOBORAHIM MASHRAB
            </span>
            <span
              className={`block text-[11px] font-semibold uppercase tracking-wider ${
                scrolled ? 'text-amber-600' : 'text-amber-400'
              }`}
            >
              1–11 Xususiy Maktabi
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
                className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? scrolled
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-white/15 text-white'
                    : scrolled
                    ? 'text-slate-600 hover:text-[#0B132B] hover:bg-slate-100'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* O'ng tugma */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href="tel:+998901234567"
            className={`hidden md:flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${
              scrolled ? 'text-slate-700 hover:text-blue-700' : 'text-slate-200 hover:text-white'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
            <span>+998 90 123 45 67</span>
          </a>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap"
          >
            Qabulga yozilish
          </button>
        </div>

        {/* Mobil menyu tugmasi */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-xl border ${
            scrolled
              ? 'border-slate-200 text-slate-800 bg-slate-50'
              : 'border-white/20 text-white bg-white/10'
          }`}
          aria-label="Menyu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobil ochiluvchi menyu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 shadow-lg">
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
              className="mt-2 w-full py-3 rounded-xl bg-amber-500 text-white text-sm font-bold uppercase"
            >
              Qabulga yozilish
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
