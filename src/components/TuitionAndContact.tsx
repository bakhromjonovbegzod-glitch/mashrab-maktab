import React, { useState, useEffect } from 'react';
import { getLocalizedData } from '../data/localizedData';
import { type Lang, TRANSLATIONS } from '../data/translations';
import { submitApplication, type ApplicationRecord } from '../services/schoolService';
import { type SchoolSettingsRecord } from '../services/cmsService';
import { Check, Award, Phone, MapPin, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TuitionAndContactProps {
  selectedGrade: string;
  onSelectGrade: (grade: string) => void;
  onApplicationSubmitted: (app: ApplicationRecord) => void;
  lang: Lang;
  mode?: 'full' | 'tuition-only' | 'contact-only';
  settings?: SchoolSettingsRecord;
}

export const TuitionAndContact: React.FC<TuitionAndContactProps> = ({
  selectedGrade,
  onSelectGrade,
  onApplicationSubmitted,
  lang,
  mode = 'full',
  settings,
}) => {
  const [form, setForm] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    grade: selectedGrade || '1–4',
    note: '',
    website: '', // Anti-spam honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const tT = TRANSLATIONS[lang].tuition;
  const tC = TRANSLATIONS[lang].contact;
  const plans = getLocalizedData(lang).tuition;

  useEffect(() => {
    if (selectedGrade) {
      const normalized = selectedGrade.includes('10')
        ? '10–11'
        : selectedGrade.includes('5')
        ? '5–9'
        : '1–4';
      setForm((prev) => ({ ...prev, grade: normalized }));
    }
  }, [selectedGrade]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website.trim() !== '') {
      setSubmitted(true);
      return;
    }

    const lastTs = Number(localStorage.getItem('mashrab_last_submit') || '0');
    const currentSignature = `${form.phone.trim()}|${form.grade}|${form.parentName.trim().toLowerCase()}`;
    const lastSignature = localStorage.getItem('mashrab_last_payload');
    if (Date.now() - lastTs < 60_000 || (lastSignature === currentSignature && Date.now() - lastTs < 600_000)) {
      setSubmitError(tC.rateLimitError);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await submitApplication({
        parent_name: form.parentName,
        phone: form.phone,
        student_name: form.studentName,
        grade: form.grade,
        message: form.note,
      });
      localStorage.setItem('mashrab_last_submit', String(Date.now()));
      localStorage.setItem('mashrab_last_payload', currentSignature);
      onApplicationSubmitted(res.record);
      setSubmitted(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch {
      setSubmitError(tC.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {mode !== 'contact-only' && (
      <section id="tuition" className="py-14 sm:py-20 theme-section-alt border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              {tT.badge}
            </span>
            {mode === 'tuition-only' ? (
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{tT.title}</h1>
            ) : (
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{tT.title}</h2>
            )}
            <p className="mt-3 theme-muted text-sm sm:text-base">{tT.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'navy-gradient text-white shadow-2xl border-2 border-amber-400 relative'
                    : 'school-card'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
                    {tT.popularBadge}
                  </span>
                )}

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {plan.grades}
                  </div>
                  <h3 className="text-2xl font-extrabold mt-1 text-white">{plan.title}</h3>

                  <div className="mt-5 pb-6 border-b border-white/10 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-xs font-medium text-slate-300">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                        <span className="text-slate-200">{feat}</span>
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
                  className="mt-8 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors theme-accent-btn text-white"
                >
                  {tT.applyBtn}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl navy-gradient border border-white/15 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold">{tT.grantTitle}</h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{tT.grantDesc}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="shrink-0 px-6 py-3 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase tracking-wider"
            >
              {tT.grantBtn}
            </button>
          </div>
        </div>
      </section>
      )}

      {mode !== 'tuition-only' && (
      <section id="contact" className="py-14 sm:py-20 theme-section border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                {tC.badge}
              </span>
              {mode === 'contact-only' ? (
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{tC.title}</h1>
              ) : (
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{tC.title}</h2>
              )}
              <p className="text-sm sm:text-base theme-muted leading-relaxed">{tC.subtitle}</p>

              <div className="space-y-3 pt-1">
                <a
                  href={`tel:${(settings?.phone || '+998901234567').replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl theme-card-surface border hover:border-amber-400/50 transition-colors"
                >
                  <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-xs theme-muted font-semibold">{tC.callLabel}</div>
                    <div className="text-base font-extrabold text-white">{settings?.phone || '+998 90 123 45 67'}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl theme-card-surface border">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-xs theme-muted font-semibold">{tC.hoursLabel}</div>
                    <div className="text-sm font-bold text-white">{tC.hoursVal}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl theme-card-surface border">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-xs theme-muted font-semibold">{tC.addressLabel}</div>
                    <div className="text-sm font-bold text-white">
                      {(lang === 'ru'
                        ? settings?.address_ru
                        : lang === 'en'
                        ? settings?.address_en
                        : settings?.address_uz) || tC.addressVal}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={settings?.telegram_url || 'https://t.me'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#229ED9] hover:bg-[#1c89be] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{tC.tgBtn}</span>
                </a>
                <a
                  href={`tel:${(settings?.phone || '+998901234567').replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{tC.callBtn}</span>
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/15 h-48 bg-slate-900">
                <iframe
                  title={tC.mapTitle}
                  src="https://maps.google.com/maps?q=Namangan%20Boborahim%20Mashrab&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="theme-card-surface border rounded-3xl p-6 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">{tC.successTitle}</h3>
                    <p className="text-sm theme-muted max-w-md mx-auto">
                      {tC.successDesc1} <strong className="text-white">{form.parentName}</strong>! {tC.successDesc2} <strong className="text-white">{form.phone}</strong> {tC.successDesc3}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl theme-accent-btn text-white text-xs font-bold uppercase"
                    >
                      {tC.againBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      className="hidden"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-white">{tC.formTitle}</h3>
                      <p className="text-xs theme-muted mt-1">{tC.formSubtitle}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-200 mb-1.5">{tC.nameLabel}</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          value={form.parentName}
                          onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                          placeholder={tC.namePlaceholder}
                          className="w-full px-4 py-3 rounded-xl theme-input border focus:border-amber-500 text-sm outline-none placeholder-slate-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-200 mb-1.5">{tC.studentNameLabel}</label>
                        <input
                          type="text"
                          maxLength={120}
                          value={form.studentName}
                          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                          placeholder={tC.studentNamePlaceholder}
                          className="w-full px-4 py-3 rounded-xl theme-input border focus:border-amber-500 text-sm outline-none placeholder-slate-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-200 mb-1.5">{tC.phoneLabel}</label>
                        <input
                          type="tel"
                          required
                          minLength={7}
                          maxLength={30}
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+998 90 123 45 67"
                          className="w-full px-4 py-3 rounded-xl theme-input border focus:border-amber-500 text-sm outline-none placeholder-slate-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-200 mb-1.5">{tC.gradeLabel}</label>
                        <select
                          value={form.grade}
                          onChange={(e) => setForm({ ...form, grade: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl theme-input border focus:border-amber-500 text-sm outline-none"
                        >
                          <option value="1–4">{tC.gradeOpt1}</option>
                          <option value="5–9">{tC.gradeOpt2}</option>
                          <option value="10–11">{tC.gradeOpt3}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-200 mb-1.5">{tC.noteLabel}</label>
                      <textarea
                        rows={3}
                        maxLength={1000}
                        value={form.note}
                        onChange={(e) => setForm({ ...form, note: e.target.value })}
                        placeholder={tC.notePlaceholder}
                        className="w-full px-4 py-3 rounded-xl theme-input border focus:border-amber-500 text-sm outline-none resize-none placeholder-slate-500"
                      />
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 rounded-xl theme-accent-btn text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? tC.submittingBtn : tC.submitBtn}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
};
