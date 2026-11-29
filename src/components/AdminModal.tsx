import React, { useState } from 'react';
import { X, Plus, Users, Newspaper, ShieldCheck } from 'lucide-react';
import { type NewsItem } from '../data/schoolData';
import { type ApplicationRecord } from './TuitionAndContact';
import { type Lang, TRANSLATIONS } from '../data/translations';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  applications: ApplicationRecord[];
  newsItems: NewsItem[];
  onAddNews: (item: NewsItem) => void;
  lang: Lang;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  open,
  onClose,
  applications,
  newsItems,
  onAddNews,
  lang,
}) => {
  const [tab, setTab] = useState<'apps' | 'news'>('apps');
  const [title, setTitle] = useState('');
  const [categoryKey, setCategoryKey] = useState<'catNews' | 'catOlympiad' | 'catEvent' | 'catAdmission'>('catNews');
  const [summary, setSummary] = useState('');

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const t = TRANSLATIONS[lang].admin;

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    onAddNews({
      id: Date.now().toString(),
      date: t.todayLabel,
      category: t[categoryKey],
      title,
      summary,
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    });
    setTitle('');
    setSummary('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white text-slate-900 rounded-3xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
        {/* Sarlavha */}
        <div className="px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-extrabold">{t.title}</h3>
              <p className="text-[11px] text-slate-300">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAriaLabel}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tablar */}
        <div className="px-6 pt-4 border-b border-slate-200 flex gap-2">
          <button
            type="button"
            onClick={() => setTab('apps')}
            className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 ${
              tab === 'apps' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{t.tabApps} ({applications.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('news')}
            className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 ${
              tab === 'news' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>{t.tabNews} ({newsItems.length})</span>
          </button>
        </div>

        {/* Kontent */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {tab === 'apps' ? (
            applications.length === 0 ? (
              <div className="text-center py-10 text-sm text-slate-500">{t.emptyApps}</div>
            ) : (
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-extrabold text-[#0B132B]">{app.parentName}</div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {t.phoneLabel} <strong>{app.phone}</strong> • {t.gradeLabel} <strong>{app.grade}</strong>
                      </div>
                      {app.note && (
                        <div className="text-xs text-slate-500 mt-1">
                          {t.noteLabel} {app.note}
                        </div>
                      )}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 shrink-0">{app.createdAt}</div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form onSubmit={handleAddNews} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsTitleLabel}</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t.newsTitlePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsCategoryLabel}</label>
                  <select
                    value={categoryKey}
                    onChange={(e) => setCategoryKey(e.target.value as typeof categoryKey)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  >
                    <option value="catNews">{t.catNews}</option>
                    <option value="catOlympiad">{t.catOlympiad}</option>
                    <option value="catEvent">{t.catEvent}</option>
                    <option value="catAdmission">{t.catAdmission}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsSummaryLabel}</label>
                <textarea
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={t.newsSummaryPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
