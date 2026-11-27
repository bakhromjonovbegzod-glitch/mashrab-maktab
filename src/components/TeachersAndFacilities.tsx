import React from 'react';
import { TEACHERS, FACILITIES, TESTIMONIALS } from '../data/schoolData';
import { Award, Quote } from 'lucide-react';

export const TeachersAndFacilities: React.FC = () => {
  return (
    <>
      {/* Ustozlar jamoasi */}
      <section id="teachers" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              Kuchli pedagoglar
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">
              Tajribali va fidoyi ustozlar jamoasi
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Maktabimizda o'z sohasining eng kuchli mutaxassislari, xalqaro sertifikatga ega mentorlar va olimpiada trenerlari dars beradi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEACHERS.map((teacher, idx) => (
              <div key={idx} className="school-card rounded-2xl overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden bg-slate-100">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                      {teacher.experience}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B132B] mt-1">{teacher.name}</h3>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">{teacher.role}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-amber-700 font-semibold">
                    <Award className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                    <span>{teacher.achievement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maktab sharoitlari */}
      <section id="facilities" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
              Infratuzilma
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">
              Zamonaviy va xavfsiz maktab muhiti
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              O'quvchilarning bilim olishi, sport bilan shug'ullanishi va dam olishi uchun barcha qulayliklar yaratilgan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACILITIES.map((item, idx) => (
              <div key={idx} className="school-card rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 h-48 sm:h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B132B] mt-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ota-onalar fikrlari */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-[#0B132B]">Ota-onalar biz haqimizda</h2>
            <p className="mt-2 text-slate-600 text-sm">Farzandini bizga ishonib topshirgan ota-onalarning samimiy fikrlari</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="school-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <Quote className="w-8 h-8 text-amber-400 mb-3" />
                  <p className="text-sm text-slate-700 leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="text-sm font-extrabold text-[#0B132B]">{t.parent}</div>
                  <div className="text-xs text-slate-500">{t.child}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
