import React, { useState, useEffect } from 'react';
import { TUITION_PLANS } from '../data/schoolData';
import { Check, Award, Phone, MapPin, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface ApplicationRecord {
  id: string;
  parentName: string;
  phone: string;
  grade: string;
  note: string;
  createdAt: string;
}

interface TuitionAndContactProps {
  selectedGrade: string;
  onSelectGrade: (grade: string) => void;
  onAddApplication: (app: ApplicationRecord) => void;
}

export const TuitionAndContact: React.FC<TuitionAndContactProps> = ({
  selectedGrade,
  onSelectGrade,
  onAddApplication,
}) => {
  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    grade: selectedGrade || '1–4-sinflar',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedGrade) {
      setForm((prev) => ({ ...prev, grade: selectedGrade }));
    }
  }, [selectedGrade]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddApplication({
      id: Date.now().toString(),
      parentName: form.parentName,
      phone: form.phone,
      grade: form.grade,
      note: form.note,
      createdAt: new Date().toLocaleString('uz-UZ'),
    });
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <>
      {/* O'quv to'lovlari va grant */}
      <section id="tuition" className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              Shaffof to'lov tizimi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">
              O'quv to'lovlari va grantlar
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              To'lov ichiga darslar, barcha to'garaklar, 3 mahal issiq ovqat va qo'shimcha tayyorlov kurslari kiritilgan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TUITION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'bg-[#0B132B] text-white shadow-xl border-2 border-amber-400 relative'
                    : 'bg-white text-[#0F172A] border border-slate-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider">
                    Eng ommabop
                  </span>
                )}

                <div>
                  <div className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? 'text-amber-400' : 'text-blue-700'}`}>
                    {plan.grades}
                  </div>
                  <h3 className="text-2xl font-extrabold mt-1">{plan.title}</h3>

                  <div className="mt-5 pb-6 border-b border-current/10 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black">{plan.price}</span>
                    <span className={`text-xs font-medium ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-amber-400' : 'text-emerald-600'}`} />
                        <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectGrade(plan.grades);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`mt-8 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                    plan.popular
                      ? 'bg-amber-500 hover:bg-amber-600 text-white'
                      : 'bg-[#0B132B] hover:bg-blue-800 text-white'
                  }`}
                >
                  Qabulga yozilish
                </button>
              </div>
            ))}
          </div>

          {/* Grant banneri */}
          <div className="mt-10 rounded-2xl navy-gradient text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold">Iqtidorli o'quvchilar uchun Maxsus Grant va Chegirmalar</h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Kirish imtihonida yuqori ball to'plagan hamda bir oiladan 2 va undan ortiq farzandlar uchun 20% dan 100% gacha chegirma beriladi.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="shrink-0 px-6 py-3 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase tracking-wider"
            >
              Grant imtihoniga yozilish
            </button>
          </div>
        </div>
      </section>

      {/* Aloqa, Xarita va Onlayn Qabul */}
      <section id="contact" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Chap ma'lumotlar + Google Maps */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                Qabul bo'limi va Manzil
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B]">
                Maktabga ekskursiya va suhbatga yoziling
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ariza qoldiring — qabul bo'limi mutaxassisimiz siz bilan bog'lanib, maktab bilan jonli tanishish va sinov suhbati vaqtini belgilab beradi.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href="tel:+998901234567"
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors"
                >
                  <Phone className="w-5 h-5 text-blue-700 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Bir bosishda qo'ng'iroq</div>
                    <div className="text-base font-extrabold text-[#0B132B]">+998 90 123 45 67</div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Ish vaqti</div>
                    <div className="text-sm font-bold text-[#0B132B]">Dushanba – Shanba, 08:30 – 18:00</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <MapPin className="w-5 h-5 text-blue-700 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Manzilimiz</div>
                    <div className="text-sm font-bold text-[#0B132B]">Boborahim Mashrab ko'chasi, Zamonaviy Ta'lim Majmuasi</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#229ED9] hover:bg-[#1c89be] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Telegram orqali yozish</span>
                </a>
                <a
                  href="tel:+998901234567"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Qo'ng'iroq qilish</span>
                </a>
              </div>

              {/* Google Maps */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-48 bg-slate-100">
                <iframe
                  title="Maktab xaritasi"
                  src="https://maps.google.com/maps?q=Namangan%20Boborahim%20Mashrab&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* O'ng ariza shakli */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#0B132B]">Arizangiz muvaffaqiyatli qabul qilindi!</h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Rahmat, <strong>{form.parentName}</strong>! Tez orada qabul bo'limi xodimimiz <strong>{form.phone}</strong> raqamiga qo'ng'iroq qilib, batafsil ma'lumot beradi.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-[#0B132B] text-white text-xs font-bold uppercase"
                    >
                      Yana ariza yuborish
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B132B]">Onlayn qabul arizasi</h3>
                      <p className="text-xs text-slate-500 mt-1">Barcha maydonlarni to'ldiring — ariza darhol qabul bo'limiga tushadi.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Ota-ona ismi *</label>
                        <input
                          type="text"
                          required
                          value={form.parentName}
                          onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                          placeholder="Masalan: Dilnoza Karimova"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Telefon raqam *</label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+998 90 123 45 67"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Farzandingiz sinfi</label>
                      <select
                        value={form.grade}
                        onChange={(e) => setForm({ ...form, grade: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 focus:border-blue-600 text-sm outline-none"
                      >
                        <option value="1–4-sinflar">Boshlang'ich (1–4-sinf)</option>
                        <option value="5–9-sinflar">O'rta bo'g'in (5–9-sinf)</option>
                        <option value="10–11-sinflar">Yuqori sinf (10–11-sinf)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Qo'shimcha savol yoki izoh</label>
                      <textarea
                        rows={3}
                        value={form.note}
                        onChange={(e) => setForm({ ...form, note: e.target.value })}
                        placeholder="Qabul shartlari, avtobus xizmati yoki grant imtihoni haqida savolingiz bo'lsa yozing..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl theme-accent-btn text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      <span>Ariza yuborish</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
