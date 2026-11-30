import React, { useState } from 'react';
import { getLocalizedData } from '../data/localizedData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { CheckCircle2, Clock, BookOpen, ArrowRight } from 'lucide-react';

interface ProgramsSectionProps {
  onSelectGrade: (grade: string) => void;
  lang: Lang;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onSelectGrade, lang }) => {
  const [activeId, setActiveId] = useState<'primary' | 'middle' | 'high'>('primary');
  const t = TRANSLATIONS[lang].programs;
  const stages = getLocalizedData(lang).programs;
  const current = stages.find((s) => s.id === activeId) || stages[0];

  return (
    <section id="programs" className="py-14 sm:py-20 lg:py-24 theme-section-alt border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            {t.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{t.title}</h1>
          <p className="mt-3 theme-muted text-sm sm:text-base">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          {stages.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`px-4 py-3 sm:px-5 rounded-2xl text-xs sm:text-sm font-bold transition-all border ${
                activeId === stage.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                  : 'theme-card-surface text-slate-200 hover:border-amber-400/50'
              }`}
            >
              {stage.badge} ({stage.grades})
            </button>
          ))}
        </div>

        <div className="theme-card-surface rounded-3xl border shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-52 sm:h-72 lg:h-[440px]">
              <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
                  {current.grades}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold theme-muted">
                  <Clock className="w-4 h-4 text-amber-400" />
                  {current.schedule}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{current.title}</h3>
                <p className="mt-2.5 theme-muted text-sm sm:text-base leading-relaxed">{current.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    {t.subjectsTitle}
                  </h4>
                  <ul className="space-y-2">
                    {current.subjects.map((sub, i) => (
                      <li key={i} className="text-sm text-slate-200 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                    {t.outcomesTitle}
                  </h4>
                  <ul className="space-y-2.5">
                    {current.outcomes.map((out, i) => (
                      <li key={i} className="text-sm text-slate-200 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectGrade(current.grades)}
                  className="px-6 py-3 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>{current.grades} {t.applyBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
