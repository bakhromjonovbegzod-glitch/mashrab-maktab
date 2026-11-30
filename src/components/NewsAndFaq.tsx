import React, { useState } from 'react';
import { type NewsRecord } from '../services/schoolService';
import { type FaqRecord } from '../services/cmsService';
import { getLocalizedData } from '../data/localizedData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { Calendar, ChevronDown, HelpCircle, Newspaper } from 'lucide-react';

interface NewsAndFaqProps {
  customNews: NewsRecord[];
  customFaqs?: FaqRecord[];
  lang: Lang;
}

export const NewsAndFaq: React.FC<NewsAndFaqProps> = ({ customNews, customFaqs = [], lang }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const tNews = TRANSLATIONS[lang].news;
  const tFaq = TRANSLATIONS[lang].faq;
  const localized = getLocalizedData(lang);

  const mappedFaqs = customFaqs
    .filter((f) => f.published)
    .map((f) => ({
      q: lang === 'ru' ? f.question_ru || f.question_uz : lang === 'en' ? f.question_en || f.question_uz : f.question_uz,
      a: lang === 'ru' ? f.answer_ru || f.answer_uz : lang === 'en' ? f.answer_en || f.answer_uz : f.answer_uz,
    }));

  const allFaqs = [...mappedFaqs, ...localized.faq];

  const mappedCustom = customNews
    .filter((n) => n.published)
    .map((n) => ({
      id: n.id,
      date: new Date(n.created_at).toLocaleDateString(lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ'),
      category: n.category,
      title: lang === 'ru' ? n.title_ru || n.title_uz : lang === 'en' ? n.title_en || n.title_uz : n.title_uz,
      summary:
        lang === 'ru'
          ? n.description_ru || n.description_uz
          : lang === 'en'
          ? n.description_en || n.description_uz
          : n.description_uz,
      image: n.image_url,
    }));

  const allNews = [...mappedCustom, ...localized.news];

  return (
    <>
      <section id="news" className="py-14 sm:py-20 theme-section-alt border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Newspaper className="w-3.5 h-3.5" />
              {tNews.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{tNews.title}</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allNews.slice(0, 6).map((item) => (
              <article key={item.id} className="school-card rounded-2xl overflow-hidden flex flex-col">
                <div className="h-48 overflow-hidden bg-slate-900">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-400/25 font-bold">
                        {item.category}
                      </span>
                      <span className="theme-muted flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-white leading-snug">{item.title}</h3>
                    <p className="text-sm theme-muted mt-2 leading-relaxed">{item.summary}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-14 sm:py-20 theme-section border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              {tFaq.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{tFaq.title}</h2>
          </div>

          <div className="space-y-3">
            {allFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border theme-card-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-amber-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm theme-muted leading-relaxed border-t border-white/10 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
