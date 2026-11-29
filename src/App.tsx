import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, type SchoolTheme } from './components/Navbar';
import { Hero } from './components/Hero';
import { SchoolInfoHub, type HubTabId } from './components/SchoolInfoHub';
import { TuitionAndContact } from './components/TuitionAndContact';
import { SchoolLogo } from './components/SchoolLogo';
import { AdminRouter } from './pages/admin/AdminRouter';
import { type Lang, TRANSLATIONS, validateTranslations } from './data/translations';
import { PhoneCall, ArrowRight } from 'lucide-react';
import {
  type NewsRecord,
  type GalleryRecord,
  fetchNews,
  fetchGallery,
} from './services/schoolService';

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeHubTab, setActiveHubTab] = useState<HubTabId>('about');
  const [selectedGrade, setSelectedGrade] = useState('1–4');

  const [theme, setTheme] = useState<SchoolTheme>(() => {
    return (localStorage.getItem('mashrab_theme') as SchoolTheme) || 'navy';
  });

  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('mashrab_lang') as Lang) || 'uz';
  });

  const [customNews, setCustomNews] = useState<NewsRecord[]>([]);
  const [customGallery, setCustomGallery] = useState<GalleryRecord[]>([]);

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  const navigateUrl = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
      window.scrollTo({ top: 0 });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadPublicData = useCallback(async () => {
    try {
      const [news, gallery] = await Promise.all([fetchNews(), fetchGallery()]);
      setCustomNews(news);
      setCustomGallery(gallery);
    } catch {
      // Supabase ulanmaganda ommaviy sahifa crash bo'lmaydi
    }
  }, []);

  useEffect(() => {
    validateTranslations();
    if (!isAdminRoute) {
      loadPublicData();
    }
  }, [isAdminRoute, loadPublicData]);

  useEffect(() => {
    if (isAdminRoute) return;
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].documentTitle;
  }, [lang, isAdminRoute]);

  const handleChangeTheme = (next: SchoolTheme) => {
    setTheme(next);
    localStorage.setItem('mashrab_theme', next);
  };

  const handleChangeLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem('mashrab_lang', next);
  };

  if (isAdminRoute) {
    return <AdminRouter pathname={pathname} onNavigateUrl={navigateUrl} />;
  }

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    if (id === 'about' || id === 'achievements') {
      setActiveHubTab('about');
      document.getElementById('school-hub')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'programs') {
      setActiveHubTab('programs');
      document.getElementById('school-hub')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'teachers') {
      setActiveHubTab('teachers');
      document.getElementById('school-hub')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'tuition') {
      setActiveHubTab('tuition');
      document.getElementById('school-hub')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const t = TRANSLATIONS[lang];

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col theme-page">
      <Navbar
        onNavigate={handleNavigate}
        activeSection={activeSection}
        theme={theme}
        onChangeTheme={handleChangeTheme}
        lang={lang}
        onChangeLang={handleChangeLang}
      />

      <main className="flex-1">
        <Hero
          onApply={() => handleNavigate('contact')}
          onExplore={() => handleNavigate('about')}
          lang={lang}
        />

        {/* Barcha maktab ma'lumotlari bitta ixcham Tab bo'limida */}
        <SchoolInfoHub
          activeTab={activeHubTab}
          onChangeTab={(tab) => {
            setActiveHubTab(tab);
            document.getElementById('school-hub')?.scrollIntoView({ behavior: 'smooth' });
          }}
          lang={lang}
          customGallery={customGallery}
          customNews={customNews}
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
          onGoToContact={() => handleNavigate('contact')}
        />

        {/* Qabul va Manzil */}
        <TuitionAndContact
          lang={lang}
          mode="contact-only"
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
          onApplicationSubmitted={() => {}}
        />
      </main>

      <footer className="navy-gradient text-slate-300 pt-12 pb-24 sm:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SchoolLogo className="w-10 h-10 rounded-xl border border-amber-400/30" />
            <div>
              <div className="text-sm font-extrabold text-white uppercase">{t.brandName}</div>
              <div className="text-[11px] text-amber-400 font-semibold">{t.brandSub}</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-xs font-semibold">
            <button type="button" onClick={() => handleNavigate('hero')} className="hover:text-white">{t.nav.home}</button>
            <button type="button" onClick={() => handleNavigate('about')} className="hover:text-white">{t.nav.about}</button>
            <button type="button" onClick={() => handleNavigate('programs')} className="hover:text-white">{t.nav.programs}</button>
            <button type="button" onClick={() => handleNavigate('tuition')} className="hover:text-white">{t.nav.tuition}</button>
            <button type="button" onClick={() => handleNavigate('contact')} className="hover:text-white">{t.nav.contact}</button>
          </div>

          <div className="text-xs text-slate-400 text-center md:text-right">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      {/* Mobil ekranlar uchun pastki tezkor tugmalar paneli */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070D1F]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 flex items-center gap-2.5 shadow-2xl">
        <a
          href="tel:+998901234567"
          className="flex-1 py-3 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5"
        >
          <PhoneCall className="w-4 h-4" />
          <span>{t.contact.callBtn}</span>
        </a>
        <button
          type="button"
          onClick={() => handleNavigate('contact')}
          className="flex-1 py-3 rounded-xl theme-accent-btn text-white text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5"
        >
          <span>{t.ctaApply}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default App;
