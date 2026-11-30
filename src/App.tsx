import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Navbar, type SchoolTheme } from './components/Navbar';
import { Hero } from './components/Hero';
import { HomeDirectory } from './components/HomeDirectory';
import { AboutAndAchievements } from './components/AboutAndAchievements';
import { ProgramsSection } from './components/ProgramsSection';
import { TeachersAndFacilities } from './components/TeachersAndFacilities';
import { TuitionAndContact } from './components/TuitionAndContact';
import { NewsAndFaq } from './components/NewsAndFaq';
import { SchoolLogo } from './components/SchoolLogo';
import { type Lang, TRANSLATIONS, validateTranslations } from './data/translations';
import { PhoneCall, ArrowRight, ArrowLeft, AlertTriangle } from 'lucide-react';
import {
  type NewsRecord,
  type GalleryRecord,
  fetchNews,
  fetchGallery,
} from './services/schoolService';
import {
  type TeacherRecord,
  type FaqRecord,
  type SchoolSettingsRecord,
  DEFAULT_SCHOOL_SETTINGS,
  fetchTeachers,
  fetchFaqs,
  fetchSchoolSettings,
} from './services/cmsService';

const AdminRouter = lazy(() =>
  import('./pages/admin/AdminRouter').then((m) => ({ default: m.AdminRouter }))
);

type PageId =
  | 'hero'
  | 'about'
  | 'programs'
  | 'teachers'
  | 'tuition'
  | 'news'
  | 'contact'
  | 'not-found';

const PAGE_ROUTES: Record<Exclude<PageId, 'not-found'>, string> = {
  hero: '/',
  about: '/about',
  programs: '/programs',
  teachers: '/teachers',
  tuition: '/tuition',
  news: '/news',
  contact: '/contact',
};

function getPageFromPathname(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(PAGE_ROUTES) as [Exclude<PageId, 'not-found'>, string][]).find(
    ([, route]) => route === clean
  );
  return entry ? entry[0] : 'not-found';
}

const NOT_FOUND_COPY: Record<Lang, { title: string; desc: string; btn: string }> = {
  uz: {
    title: '404 — Sahifa topilmadi',
    desc: 'Siz qidirayotgan sahifa mavjud emas yoki ko‘chirilgan.',
    btn: 'Bosh sahifaga qaytish',
  },
  ru: {
    title: '404 — Страница не найдена',
    desc: 'Запрашиваемая страница не существует или была перемещена.',
    btn: 'Вернуться на главную',
  },
  en: {
    title: '404 — Page Not Found',
    desc: 'The page you are looking for does not exist or has been moved.',
    btn: 'Back to Home',
  },
};

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [selectedGrade, setSelectedGrade] = useState('1–4');

  const [theme, setTheme] = useState<SchoolTheme>(() => {
    return (localStorage.getItem('mashrab_theme') as SchoolTheme) || 'navy';
  });

  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('mashrab_lang') as Lang) || 'uz';
  });

  const [customNews, setCustomNews] = useState<NewsRecord[]>([]);
  const [customGallery, setCustomGallery] = useState<GalleryRecord[]>([]);
  const [customTeachers, setCustomTeachers] = useState<TeacherRecord[]>([]);
  const [customFaqs, setCustomFaqs] = useState<FaqRecord[]>([]);
  const [schoolSettings, setSchoolSettings] = useState<SchoolSettingsRecord>(DEFAULT_SCHOOL_SETTINGS);

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const activePage = getPageFromPathname(pathname);

  const navigateUrl = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadPublicData = useCallback(async () => {
    try {
      const [news, gallery, teachers, faqs, settings] = await Promise.all([
        fetchNews(),
        fetchGallery(),
        fetchTeachers(),
        fetchFaqs(),
        fetchSchoolSettings(),
      ]);
      setCustomNews(news);
      setCustomGallery(gallery);
      setCustomTeachers(teachers);
      setCustomFaqs(faqs);
      setSchoolSettings(settings);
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

    const t = TRANSLATIONS[lang];
    const pageMeta: Record<PageId, { title: string; desc: string }> = {
      hero: { title: t.documentTitle, desc: t.hero.subtitle },
      about: { title: `${t.nav.about} — ${t.brandName}`, desc: t.about.desc },
      programs: { title: `${t.nav.programs} — ${t.brandName}`, desc: t.programs.subtitle },
      teachers: { title: `${t.nav.teachers} — ${t.brandName}`, desc: t.teachers.subtitle },
      tuition: { title: `${t.nav.tuition} — ${t.brandName}`, desc: t.tuition.subtitle },
      news: { title: `${t.hubTabs.news} — ${t.brandName}`, desc: t.news.badge },
      contact: { title: `${t.nav.contact} — ${t.brandName}`, desc: t.contact.subtitle },
      'not-found': { title: `${NOT_FOUND_COPY[lang].title} — ${t.brandName}`, desc: NOT_FOUND_COPY[lang].desc },
    };

    const meta = pageMeta[activePage];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      const route = activePage === 'not-found' ? '/' : PAGE_ROUTES[activePage];
      canonicalEl.setAttribute('href', `https://mashrab-maktab.vercel.app${route}`);
    }
  }, [lang, isAdminRoute, activePage]);

  const handleChangeTheme = (next: SchoolTheme) => {
    setTheme(next);
    localStorage.setItem('mashrab_theme', next);
  };

  const handleChangeLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem('mashrab_lang', next);
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#070B14] text-slate-300 flex items-center justify-center text-sm font-semibold">
            Yuklanmoqda...
          </div>
        }
      >
        <AdminRouter pathname={pathname} onNavigateUrl={navigateUrl} />
      </Suspense>
    );
  }

  const handleNavigate = (id: string) => {
    if (id === 'achievements') {
      navigateUrl(PAGE_ROUTES.about);
      return;
    }
    const targetPage = (id in PAGE_ROUTES ? id : 'hero') as Exclude<PageId, 'not-found'>;
    navigateUrl(PAGE_ROUTES[targetPage]);
  };

  const t = TRANSLATIONS[lang];

  const subPagePills: { id: Exclude<PageId, 'hero' | 'not-found'>; label: string }[] = [
    { id: 'about', label: t.hubTabs.about },
    { id: 'programs', label: t.hubTabs.programs },
    { id: 'teachers', label: t.hubTabs.teachers },
    { id: 'tuition', label: t.hubTabs.tuition },
    { id: 'news', label: t.hubTabs.news },
    { id: 'contact', label: t.nav.contact },
  ];

  const phoneHref = `tel:${(schoolSettings.phone || '+998901234567').replace(/\s+/g, '')}`;

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col theme-page">
      <Navbar
        onNavigate={handleNavigate}
        activeSection={activePage}
        theme={theme}
        onChangeTheme={handleChangeTheme}
        lang={lang}
        onChangeLang={handleChangeLang}
      />

      <main className="flex-1">
        {activePage === 'hero' ? (
          <>
            <Hero
              onApply={() => handleNavigate('contact')}
              onExplore={() => handleNavigate('about')}
              lang={lang}
            />
            <HomeDirectory lang={lang} onNavigatePage={handleNavigate} />
          </>
        ) : activePage === 'not-found' ? (
          <section className="pt-32 pb-20 px-4 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
              {NOT_FOUND_COPY[lang].title}
            </h1>
            <p className="text-sm sm:text-base theme-muted mb-7">
              {NOT_FOUND_COPY[lang].desc}
            </p>
            <button
              type="button"
              onClick={() => handleNavigate('hero')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{NOT_FOUND_COPY[lang].btn}</span>
            </button>
          </section>
        ) : (
          <>
            {/* Alohida sahifa navigatsiya paneli */}
            <div className="pt-20 sm:pt-24 pb-3 theme-section-alt border-b theme-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => handleNavigate('hero')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold theme-text hover:opacity-80 w-fit py-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.pagesMenu.backHome}</span>
                </button>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {subPagePills.map((pill) => {
                    const isActive = activePage === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => handleNavigate(pill.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                          isActive
                            ? 'theme-accent-btn text-white shadow-sm'
                            : 'theme-card theme-text border theme-border hover:opacity-85'
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {activePage === 'about' && (
              <AboutAndAchievements lang={lang} settings={schoolSettings} />
            )}
            {activePage === 'programs' && (
              <ProgramsSection
                lang={lang}
                onSelectGrade={(grade) => {
                  setSelectedGrade(grade);
                  handleNavigate('contact');
                }}
              />
            )}
            {activePage === 'teachers' && (
              <TeachersAndFacilities
                lang={lang}
                customGallery={customGallery}
                customTeachers={customTeachers}
              />
            )}
            {activePage === 'tuition' && (
              <TuitionAndContact
                lang={lang}
                mode="tuition-only"
                selectedGrade={selectedGrade}
                onSelectGrade={setSelectedGrade}
                onApplicationSubmitted={() => {}}
                settings={schoolSettings}
              />
            )}
            {activePage === 'news' && (
              <NewsAndFaq
                lang={lang}
                customNews={customNews}
                customFaqs={customFaqs}
              />
            )}
            {activePage === 'contact' && (
              <TuitionAndContact
                lang={lang}
                mode="contact-only"
                selectedGrade={selectedGrade}
                onSelectGrade={setSelectedGrade}
                onApplicationSubmitted={() => {}}
                settings={schoolSettings}
              />
            )}
          </>
        )}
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
            <button type="button" onClick={() => handleNavigate('teachers')} className="hover:text-white">{t.nav.teachers}</button>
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
          href={phoneHref}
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
