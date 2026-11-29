import React from 'react';
import { Sparkles, BookOpen, Users, Wallet, Newspaper } from 'lucide-react';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { type NewsRecord, type GalleryRecord } from '../services/schoolService';
import { AboutAndAchievements } from './AboutAndAchievements';
import { ProgramsSection } from './ProgramsSection';
import { TeachersAndFacilities } from './TeachersAndFacilities';
import { NewsAndFaq } from './NewsAndFaq';
import { TuitionAndContact } from './TuitionAndContact';

export type HubTabId = 'about' | 'programs' | 'teachers' | 'tuition' | 'news';

interface SchoolInfoHubProps {
  activeTab: HubTabId;
  onChangeTab: (tab: HubTabId) => void;
  lang: Lang;
  customGallery: GalleryRecord[];
  customNews: NewsRecord[];
  selectedGrade: string;
  onSelectGrade: (grade: string) => void;
  onGoToContact: () => void;
}

export const SchoolInfoHub: React.FC<SchoolInfoHubProps> = ({
  activeTab,
  onChangeTab,
  lang,
  customGallery,
  customNews,
  selectedGrade,
  onSelectGrade,
  onGoToContact,
}) => {
  const tTabs = TRANSLATIONS[lang].hubTabs;

  const tabs: { id: HubTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'about', label: tTabs.about, icon: Sparkles },
    { id: 'programs', label: tTabs.programs, icon: BookOpen },
    { id: 'teachers', label: tTabs.teachers, icon: Users },
    { id: 'tuition', label: tTabs.tuition, icon: Wallet },
    { id: 'news', label: tTabs.news, icon: Newspaper },
  ];

  return (
    <section id="school-hub" className="theme-section">
      {/* Bitta ixcham menyu (Tab) paneli */}
      <div className="sticky top-[62px] sm:top-[68px] z-30 bg-[#070D1F]/95 backdrop-blur-md border-b border-white/10 py-3">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-2 no-scrollbar">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 rounded-xl text-xs font-extrabold uppercase tracking-wide transition-all border ${
                    active
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'theme-card-surface text-slate-200 hover:border-amber-400/50'
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tanlangan bo'lim kontenti */}
      <div>
        {activeTab === 'about' && <AboutAndAchievements lang={lang} />}

        {activeTab === 'programs' && (
          <ProgramsSection
            lang={lang}
            onSelectGrade={(grade) => {
              onSelectGrade(grade);
              onGoToContact();
            }}
          />
        )}

        {activeTab === 'teachers' && (
          <TeachersAndFacilities lang={lang} customGallery={customGallery} />
        )}

        {activeTab === 'tuition' && (
          <TuitionAndContact
            lang={lang}
            mode="tuition-only"
            selectedGrade={selectedGrade}
            onSelectGrade={onSelectGrade}
            onApplicationSubmitted={() => {}}
          />
        )}

        {activeTab === 'news' && <NewsAndFaq customNews={customNews} lang={lang} />}
      </div>
    </section>
  );
};
