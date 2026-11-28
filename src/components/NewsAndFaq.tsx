import React, { useState } from 'react';
import { type NewsItem, FAQ_ITEMS } from '../data/schoolData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { Calendar, ChevronDown, HelpCircle, Newspaper } from 'lucide-react';

interface NewsAndFaqProps {
  newsItems: NewsItem[];
  lang: Lang;
}

export const NewsAndFaq: React.FC<NewsAndFaqProps> = ({ newsItems, lang }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const tNews = TRANSLATIONS[lang].news;
  const tFaq = TRANSLATIONS[lang].faq;

  return (
    <>
      {/* Yangiliklar va Tadbirlar */}
      <section id="news" className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Newspaper className="w-3.5 h-3.5" />
              {tNews.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">{tNews.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <article key={item.id} className="school-card rounded-2xl overflow-hidden flex flex-col">
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold">
                        {item.category}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B132B] leading-snug">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.summary}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — Ko'p beriladigan savollar */}
      <section id="faq" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              {tFaq.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">{tFaq.title}</h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-[#0B132B]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3">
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
