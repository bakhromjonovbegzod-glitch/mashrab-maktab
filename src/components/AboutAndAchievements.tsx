import React from 'react';
import { getLocalizedData } from '../data/localizedData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { type SchoolSettingsRecord } from '../services/cmsService';
import { CheckCircle2, Trophy, Sparkles } from 'lucide-react';

interface AboutAndAchievementsProps {
  lang: Lang;
  settings?: SchoolSettingsRecord;
}

export const AboutAndAchievements: React.FC<AboutAndAchievementsProps> = ({ lang, settings }) => {
  const tAbout = TRANSLATIONS[lang].about;
  const tAch = TRANSLATIONS[lang].achievements;
  const data = getLocalizedData(lang);
  const customDesc = settings
    ? lang === 'ru'
      ? settings.about_history_ru
      : lang === 'en'
      ? settings.about_history_en
      : settings.about_history_uz
    : '';
  const aboutDesc = customDesc?.trim() ? customDesc : tAbout.desc;

  return (
    <>
      {/* Maktab haqida va Nega biz? */}
      <section id="about" className="py-14 sm:py-20 theme-section border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {tAbout.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{tAbout.title}</h1>
            <p className="mt-3 theme-muted text-sm sm:text-base leading-relaxed">{aboutDesc}</p>
          </div>

          <h3 className="text-lg font-extrabold text-white mb-6">{tAbout.whyTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.whyUs.map((item, idx) => (
              <div key={idx} className="school-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-400/25 text-[11px] font-bold uppercase tracking-wider mb-3">
                    {item.tag}
                  </span>
                  <h4 className="text-base font-extrabold text-white">{item.title}</h4>
                  <p className="text-sm theme-muted mt-2 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{tAbout.standardTag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Natijalar va Yutuqlar bloki */}
      <section id="achievements" className="py-14 sm:py-20 navy-gradient text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Trophy className="w-3.5 h-3.5" />
              {tAch.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">{tAch.title}</h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">{tAch.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.achievements.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/10 border border-white/15 p-6 backdrop-blur-sm hover:bg-white/15 transition-colors"
              >
                <div className="text-4xl sm:text-5xl font-black text-amber-400">{item.value}</div>
                <div className="text-base font-extrabold text-white mt-2">{item.label}</div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
