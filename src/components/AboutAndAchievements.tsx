import React from 'react';
import { getLocalizedData } from '../data/localizedData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { CheckCircle2, Trophy, Sparkles } from 'lucide-react';

interface AboutAndAchievementsProps {
  lang: Lang;
}

export const AboutAndAchievements: React.FC<AboutAndAchievementsProps> = ({ lang }) => {
  const tAbout = TRANSLATIONS[lang].about;
  const tAch = TRANSLATIONS[lang].achievements;
  const data = getLocalizedData(lang);

  return (
    <>
      {/* Maktab haqida va Nega biz? */}
      <section id="about" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {tAbout.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">{tAbout.title}</h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">{tAbout.desc}</p>
          </div>

          <h3 className="text-lg font-extrabold text-[#0B132B] mb-6">{tAbout.whyTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.whyUs.map((item, idx) => (
              <div key={idx} className="school-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider mb-3">
                    {item.tag}
                  </span>
                  <h4 className="text-base font-extrabold text-[#0B132B]">{item.title}</h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{tAbout.standardTag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Natijalar va Yutuqlar bloki */}
      <section id="achievements" className="py-20 navy-gradient text-white">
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
