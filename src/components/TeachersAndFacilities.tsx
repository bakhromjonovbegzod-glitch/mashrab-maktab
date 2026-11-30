import React from 'react';
import { getLocalizedData } from '../data/localizedData';
import { type GalleryRecord } from '../services/schoolService';
import { type TeacherRecord } from '../services/cmsService';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { Award, Quote } from 'lucide-react';

interface TeachersAndFacilitiesProps {
  lang: Lang;
  customGallery?: GalleryRecord[];
  customTeachers?: TeacherRecord[];
}

export const TeachersAndFacilities: React.FC<TeachersAndFacilitiesProps> = ({
  lang,
  customGallery = [],
  customTeachers = [],
}) => {
  const t = TRANSLATIONS[lang].teachers;
  const data = getLocalizedData(lang);

  const mappedTeachers = customTeachers
    .filter((item) => item.published)
    .map((item) => ({
      name: item.name,
      role: lang === 'ru' ? item.role_ru || item.role_uz : lang === 'en' ? item.role_en || item.role_uz : item.role_uz,
      experience:
        lang === 'ru'
          ? item.experience_ru || item.experience_uz
          : lang === 'en'
          ? item.experience_en || item.experience_uz
          : item.experience_uz,
      achievement:
        lang === 'ru'
          ? item.achievement_ru || item.achievement_uz
          : lang === 'en'
          ? item.achievement_en || item.achievement_uz
          : item.achievement_uz,
      image:
        item.image_url ||
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    }));

  const allTeachers = [...mappedTeachers, ...data.teachers];

  const mappedGallery = customGallery
    .filter((g) => g.published)
    .map((g) => ({
      title: lang === 'ru' ? g.title_ru || g.title_uz : lang === 'en' ? g.title_en || g.title_uz : g.title_uz,
      category: g.category,
      desc:
        lang === 'ru'
          ? g.description_ru || g.description_uz
          : lang === 'en'
          ? g.description_en || g.description_uz
          : g.description_uz,
      image: g.image_url,
    }));

  const allFacilities = [...mappedGallery, ...data.facilities];

  return (
    <>
      <section id="teachers" className="py-14 sm:py-20 theme-section border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              {t.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{t.title}</h1>
            <p className="mt-3 theme-muted text-sm sm:text-base">{t.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allTeachers.map((teacher, idx) => (
              <div key={idx} className="school-card rounded-2xl overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden bg-slate-900">
                  <img src={teacher.image} alt={teacher.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                      {teacher.experience}
                    </div>
                    <h3 className="text-lg font-extrabold text-white mt-1">{teacher.name}</h3>
                    <p className="text-xs font-medium theme-muted mt-0.5">{teacher.role}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-start gap-2 text-xs text-amber-300 font-semibold">
                    <Award className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    <span>{teacher.achievement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" className="py-14 sm:py-20 theme-section-alt border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              {t.facBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{t.facTitle}</h2>
            <p className="mt-3 theme-muted text-sm sm:text-base">{t.facSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allFacilities.map((item, idx) => (
              <div key={idx} className="school-card rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 h-48 sm:h-full">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">{item.title}</h3>
                  {item.desc && <p className="text-sm theme-muted mt-2 leading-relaxed">{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 theme-section border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-white">{t.testTitle}</h2>
            <p className="mt-2 theme-muted text-sm">{t.testSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.testimonials.map((item, idx) => (
              <div key={idx} className="school-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <Quote className="w-8 h-8 text-amber-400 mb-3" />
                  <p className="text-sm text-slate-200 leading-relaxed">"{item.text}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="text-sm font-extrabold text-white">{item.parent}</div>
                  <div className="text-xs theme-muted">{item.child}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
