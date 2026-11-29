import React from 'react';
import {
  Award,
  BookOpen,
  Users,
  Wallet,
  Newspaper,
  PhoneCall,
  ArrowRight,
} from 'lucide-react';
import { type Lang, TRANSLATIONS } from '../data/translations';

interface HomeDirectoryProps {
  lang: Lang;
  onNavigatePage: (pageId: string) => void;
}

export const HomeDirectory: React.FC<HomeDirectoryProps> = ({
  lang,
  onNavigatePage,
}) => {
  const t = TRANSLATIONS[lang];

  const cards = [
    {
      id: 'about',
      title: t.hubTabs.about,
      desc: t.about.badge,
      icon: Award,
    },
    {
      id: 'programs',
      title: t.hubTabs.programs,
      desc: t.programs.badge,
      icon: BookOpen,
    },
    {
      id: 'teachers',
      title: t.hubTabs.teachers,
      desc: t.teachers.badge,
      icon: Users,
    },
    {
      id: 'tuition',
      title: t.hubTabs.tuition,
      desc: t.tuition.badge,
      icon: Wallet,
    },
    {
      id: 'news',
      title: t.hubTabs.news,
      desc: t.news.badge,
      icon: Newspaper,
    },
    {
      id: 'contact',
      title: t.nav.contact,
      desc: t.contact.badge,
      icon: PhoneCall,
    },
  ];

  return (
    <section
      id="pages-directory"
      className="py-10 sm:py-14 theme-section-alt border-t theme-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-black theme-text mb-2">
            {t.pagesMenu.title}
          </h2>
          <p className="text-sm sm:text-base theme-muted">{t.pagesMenu.sub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {cards.map(({ id, title, desc, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigatePage(id)}
              className="group text-left theme-card rounded-2xl p-5 sm:p-6 border theme-border shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4 active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl theme-accent-btn text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold theme-text truncate">
                    {title}
                  </div>
                  <div className="text-xs theme-muted truncate mt-0.5">
                    {desc}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 theme-muted group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
