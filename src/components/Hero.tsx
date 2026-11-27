import React from 'react';
import { ArrowRight, Award, Users, BookOpen, ShieldCheck, Utensils } from 'lucide-react';

interface HeroProps {
  onApply: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onApply, onExplore }) => {
  return (
    <section id="hero" className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 navy-gradient text-white overflow-hidden">
      {/* Dekorativ fon shakllari */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Chap ustun: Matn va tugmalar */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              2026–2027 o'quv yili uchun qabul boshlandi
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Boborahim Mashrab
              <span className="block text-amber-400 mt-1">1–11 Xususiy Maktabi</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Farzandingiz uchun zamonaviy bilim, mustahkam tarbiya va xalqaro standartlar maskani. Chuqurlashtirilgan <strong className="text-white">Ingliz tili, IT va Matematika</strong> — barchasi bitta maktabda, repetitorsiz!
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button
                type="button"
                onClick={onApply}
                className="px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <span>Qabulga yozilish</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplore}
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center transition-colors"
              >
                <span>Dasturlar bilan tanishish</span>
              </button>
            </div>

            {/* Tezkor ishonch ko'rsatkichlari */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15">
              <div>
                <div className="text-2xl font-extrabold text-amber-400">1–11</div>
                <div className="text-xs text-slate-300">Barcha sinflar</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">18 ta</div>
                <div className="text-xs text-slate-300">Sinfdagi maksimal bola</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-amber-400">3 mahal</div>
                <div className="text-xs text-slate-300">Sog'lom issiq ovqat</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">IELTS/SAT</div>
                <div className="text-xs text-slate-300">Maktab ichida tayyorlov</div>
              </div>
            </div>
          </div>

          {/* O'ng ustun: Rasm va suzuvchi kartacha */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                alt="Boborahim Mashrab maktabi o'quvchilari"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-white/95 text-[#0B132B] p-4 rounded-2xl shadow-lg flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-amber-600">Iqtidorli bolalar uchun</div>
                  <div className="text-sm font-extrabold">100% gacha Grant imkoniyati!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pastki afzalliklar qatori */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {[
            { icon: BookOpen, title: 'Sifatli ta\'lim', desc: 'Cambridge va milliy dastur uyg\'unligi' },
            { icon: Users, title: 'Kichik sinflar', desc: 'Har bir o\'quvchiga individual yondashuv' },
            { icon: Utensils, title: '3 mahal ovqat', desc: 'Parhezbop, halol va vitaminlarga boy taomlar' },
            { icon: ShieldCheck, title: 'To\'liq xavfsizlik', desc: '24/7 kuzatuv kameralari va Face-ID kirish' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">{item.title}</div>
                <div className="text-xs text-slate-300 mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
