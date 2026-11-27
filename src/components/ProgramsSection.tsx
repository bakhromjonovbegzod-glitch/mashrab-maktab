import React, { useState } from 'react';
import { PROGRAM_STAGES } from '../data/schoolData';
import { CheckCircle2, Clock, BookOpen, ArrowRight } from 'lucide-react';

interface ProgramsSectionProps {
  onSelectGrade: (grade: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onSelectGrade }) => {
  const [activeId, setActiveId] = useState<'primary' | 'middle' | 'high'>('primary');
  const current = PROGRAM_STAGES.find((s) => s.id === activeId) || PROGRAM_STAGES[0];

  return (
    <section id="programs" className="py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            Ta'lim bosqichlari
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">
            1-sinfdan 11-sinfgacha uzluksiz rivojlanish
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Har bir yosh toifasi uchun maxsus ishlab chiqilgan o'quv dasturi farzandingizning bilimi va dunyoqarashini tizimli ravishda oshiradi.
          </p>
        </div>

        {/* Bosqich tanlash tugmalari */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {PROGRAM_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all border ${
                activeId === stage.id
                  ? 'bg-[#0B132B] text-white border-[#0B132B] shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              {stage.badge} ({stage.grades})
            </button>
          ))}
        </div>

        {/* Tanlangan bosqich tafsiloti */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-72 lg:h-[440px]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">
                  {current.grades}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Clock className="w-4 h-4 text-blue-600" />
                  {current.schedule}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B]">{current.title}</h3>
                <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    Asosiy fanlar va yo'nalishlar
                  </h4>
                  <ul className="space-y-2">
                    {current.subjects.map((sub, i) => (
                      <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
                    Kafolatlangan natijalar
                  </h4>
                  <ul className="space-y-2.5">
                    {current.outcomes.map((out, i) => (
                      <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectGrade(current.grades)}
                  className="px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>{current.grades} uchun ariza topshirish</span>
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
