import React from 'react';
import { ArrowRight, Award, MapPin, GraduationCap, Wallet, BookOpen, PhoneCall } from 'lucide-react';
import { type Lang, TRANSLATIONS } from '../data/translations';

interface HeroProps {
  onApply: () => void;
  onExplore: () => void;
  lang: Lang;
}

export const Hero: React.FC<HeroProps> = ({ onApply, onExplore, lang }) => {
  const h = TRANSLATIONS[lang].hero;

  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 navy-gradient text-white overflow-hidden">
      {/* Orqa fon nurlari */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Chap ustun */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {h.badge}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
              {h.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {h.subtitle}
            </p>

            {/* 2 ta asosiy CTA + mobil qo'ng'iroq */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={onApply}
                className="px-7 py-4 rounded-xl theme-accent-btn text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{h.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplore}
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center transition-colors"
              >
                <span>{h.ctaSecondary}</span>
              </button>

              <a
                href="tel:+998901234567"
                className="sm:hidden px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Qo'ng'iroq qilish</span>
              </a>
            </div>

            {/* 5 soniyada tushunarli 4 ta asosiy ma'lumot */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/15">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-bold uppercase">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{h.quickGradesLabel}</span>
                </div>
                <div className="text-sm font-extrabold text-white mt-1">{h.quickGradesVal}</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-bold uppercase">
                  <Wallet className="w-3.5 h-3.5" />
                  <span>{h.quickPriceLabel}</span>
                </div>
                <div className="text-sm font-extrabold text-white mt-1">{h.quickPriceVal}</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-bold uppercase">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{h.quickFocusLabel}</span>
                </div>
                <div className="text-sm font-extrabold text-white mt-1 truncate" title={h.quickFocusVal}>
                  {h.quickFocusVal}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-bold uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{h.quickLocLabel}</span>
                </div>
                <div className="text-sm font-extrabold text-white mt-1 truncate">{h.quickLocVal}</div>
              </div>
            </div>
          </div>

          {/* O'ng ustun: Katta professional maktab fotosurati */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                alt="Boborahim Mashrab maktabi o'quvchilari"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-white/95 text-[#0B132B] p-4 rounded-2xl shadow-lg flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-amber-600">Iqtidorli o'quvchilar uchun</div>
                  <div className="text-sm font-extrabold">100% gacha Grant imkoniyati!</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
