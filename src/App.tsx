import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, type SchoolTheme } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndAchievements } from './components/AboutAndAchievements';
import { ProgramsSection } from './components/ProgramsSection';
import { TeachersAndFacilities } from './components/TeachersAndFacilities';
import { NewsAndFaq } from './components/NewsAndFaq';
import { TuitionAndContact } from './components/TuitionAndContact';
import { AdminModal } from './components/AdminModal';
import { SchoolLogo } from './components/SchoolLogo';
import { type Lang, TRANSLATIONS, validateTranslations } from './data/translations';
import {
  type ApplicationRecord,
  type ApplicationStatus,
  type NewsRecord,
  type GalleryRecord,
  fetchApplications,
  updateApplicationStatus,
  deleteApplication,
  fetchNews,
  createNews,
  updateNews,
  deleteNews,
  fetchGallery,
  createGalleryItem,
  deleteGalleryItem,
} from './services/schoolService';
import { Lock } from 'lucide-react';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedGrade, setSelectedGrade] = useState('1–4');
  const [adminOpen, setAdminOpen] = useState(false);

  const [theme, setTheme] = useState<SchoolTheme>(() => {
    return (localStorage.getItem('mashrab_theme') as SchoolTheme) || 'navy';
  });

  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('mashrab_lang') as Lang) || 'uz';
  });

  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [customNews, setCustomNews] = useState<NewsRecord[]>([]);
  const [customGallery, setCustomGallery] = useState<GalleryRecord[]>([]);

  const loadAllData = useCallback(async () => {
    const [apps, news, gallery] = await Promise.all([
      fetchApplications(),
      fetchNews(),
      fetchGallery(),
    ]);
    setApplications(apps);
    setCustomNews(news);
    setCustomGallery(gallery);
  }, []);

  useEffect(() => {
    validateTranslations();
    loadAllData();
  }, [loadAllData]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].documentTitle;
  }, [lang]);

  const handleChangeTheme = (next: SchoolTheme) => {
    setTheme(next);
    localStorage.setItem('mashrab_theme', next);
  };

  const handleChangeLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem('mashrab_lang', next);
  };

  const handleApplicationSubmitted = (record: ApplicationRecord) => {
    setApplications((prev) => [record, ...prev]);
  };

  const handleUpdateAppStatus = async (id: string, status: ApplicationStatus) => {
    await updateApplicationStatus(id, status);
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const handleDeleteApp = async (id: string) => {
    await deleteApplication(id);
    setApplications((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddNews = async (payload: Omit<NewsRecord, 'id' | 'created_at'>) => {
    const created = await createNews(payload);
    setCustomNews((prev) => [created, ...prev]);
  };

  const handleUpdateNews = async (
    id: string,
    patch: Partial<Omit<NewsRecord, 'id' | 'created_at'>>
  ) => {
    await updateNews(id, patch);
    setCustomNews((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  };

  const handleDeleteNews = async (id: string) => {
    await deleteNews(id);
    setCustomNews((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAddGallery = async (payload: Omit<GalleryRecord, 'id' | 'created_at'>) => {
    const created = await createGalleryItem(payload);
    setCustomGallery((prev) => [created, ...prev]);
  };

  const handleDeleteGallery = async (id: string) => {
    await deleteGalleryItem(id);
    setCustomGallery((prev) => prev.filter((g) => g.id !== id));
  };

  useEffect(() => {
    const ids = ['hero', 'about', 'programs', 'achievements', 'teachers', 'tuition', 'contact'];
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

        <AboutAndAchievements lang={lang} />

        <ProgramsSection
          lang={lang}
          onSelectGrade={(grade) => {
            setSelectedGrade(grade);
            handleNavigate('contact');
          }}
        />

        <TeachersAndFacilities lang={lang} customGallery={customGallery} />

        <NewsAndFaq customNews={customNews} lang={lang} />

        <TuitionAndContact
          lang={lang}
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
          onApplicationSubmitted={handleApplicationSubmitted}
        />
      </main>

      <footer className="navy-gradient text-slate-300 py-12 border-t border-white/10">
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
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.footer.adminBtn}</span>
            </button>
          </div>

          <div className="text-xs text-slate-400 text-center md:text-right">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        applications={applications}
        newsItems={customNews}
        galleryItems={customGallery}
        onRefreshData={loadAllData}
        onUpdateAppStatus={handleUpdateAppStatus}
        onDeleteApp={handleDeleteApp}
        onAddNews={handleAddNews}
        onUpdateNews={handleUpdateNews}
        onDeleteNews={handleDeleteNews}
        onAddGallery={handleAddGallery}
        onDeleteGallery={handleDeleteGallery}
        lang={lang}
      />
    </div>
  );
};

export default App;
