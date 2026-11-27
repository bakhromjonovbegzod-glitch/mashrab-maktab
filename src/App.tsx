import React, { useState, useEffect } from 'react';
import { Navbar, type SchoolTheme } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgramsSection } from './components/ProgramsSection';
import { TeachersAndFacilities } from './components/TeachersAndFacilities';
import { TuitionAndContact } from './components/TuitionAndContact';
import { SchoolLogo } from './components/SchoolLogo';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedGrade, setSelectedGrade] = useState('1–4-sinflar');
  const [theme, setTheme] = useState<SchoolTheme>(() => {
    const saved = localStorage.getItem('mashrab_theme') as SchoolTheme | null;
    return saved || 'navy';
  });

  const handleChangeTheme = (next: SchoolTheme) => {
    setTheme(next);
    localStorage.setItem('mashrab_theme', next);
  };

  useEffect(() => {
    const ids = ['hero', 'programs', 'teachers', 'tuition', 'contact'];
    const onScroll = () => {
      const y = window.scrollY + 200;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActiveSection((prev) => (prev !== id ? id : prev));
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col theme-page">
      <Navbar
        onNavigate={handleNavigate}
        activeSection={activeSection}
        theme={theme}
        onChangeTheme={handleChangeTheme}
      />

      <main className="flex-1">
        <Hero
          onApply={() => handleNavigate('contact')}
          onExplore={() => handleNavigate('programs')}
        />

        <ProgramsSection
          onSelectGrade={(grade) => {
            setSelectedGrade(grade);
            handleNavigate('contact');
          }}
        />

        <TeachersAndFacilities />

        <TuitionAndContact
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
        />
      </main>

      {/* Footer */}
      <footer className="navy-gradient text-slate-300 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SchoolLogo className="w-10 h-10 rounded-xl border border-amber-400/30" />
            <div>
              <div className="text-sm font-extrabold text-white uppercase">Boborahim Mashrab</div>
              <div className="text-[11px] text-amber-400 font-semibold">1–11 Xususiy Maktabi</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
            <button type="button" onClick={() => handleNavigate('hero')} className="hover:text-white">Bosh sahifa</button>
            <button type="button" onClick={() => handleNavigate('programs')} className="hover:text-white">Dasturlar</button>
            <button type="button" onClick={() => handleNavigate('teachers')} className="hover:text-white">Ustozlar</button>
            <button type="button" onClick={() => handleNavigate('tuition')} className="hover:text-white">To'lov va Grant</button>
            <button type="button" onClick={() => handleNavigate('contact')} className="hover:text-white">Qabul</button>
          </div>

          <div className="text-xs text-slate-400">
            © 2026 Boborahim Mashrab 1–11 Xususiy Maktabi. Barcha huquqlar himoyalangan.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
