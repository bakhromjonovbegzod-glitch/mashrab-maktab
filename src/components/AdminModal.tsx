import React, { useState } from 'react';
import { X, Plus, Users, Newspaper, ShieldCheck } from 'lucide-react';
import { type NewsItem } from '../data/schoolData';
import { type ApplicationRecord } from './TuitionAndContact';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  applications: ApplicationRecord[];
  newsItems: NewsItem[];
  onAddNews: (item: NewsItem) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  open,
  onClose,
  applications,
  newsItems,
  onAddNews,
}) => {
  const [tab, setTab] = useState<'apps' | 'news'>('apps');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Yangilik');
  const [summary, setSummary] = useState('');

  if (!open) return null;

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    onAddNews({
      id: Date.now().toString(),
      date: 'Bugun',
      category,
      title,
      summary,
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    });
    setTitle('');
    setSummary('');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white text-slate-900 rounded-3xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
        {/* Sarlavha */}
        <div className="px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-extrabold">Maktab Admin Paneli (Boshqaruv)</h3>
              <p className="text-[11px] text-slate-300">Kelgan arizalar va yangiliklarni boshqarish</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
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
            <span>Arizalar ({applications.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('news')}
            className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 ${
              tab === 'news' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Yangilik qo'shish ({newsItems.length})</span>
          </button>
        </div>

        {/* Kontent */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {tab === 'apps' ? (
            applications.length === 0 ? (
              <div className="text-center py-10 text-sm text-slate-500">
                Hozircha yangi ariza yo'q. Saytdagi "Qabul" formasidan ariza yuborib ko'ring — shu yerda darhol ko'rinadi!
              </div>
            ) : (
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-extrabold text-[#0B132B]">{app.parentName}</div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Telefon: <strong>{app.phone}</strong> • Sinf: <strong>{app.grade}</strong>
                      </div>
                      {app.note && <div className="text-xs text-slate-500 mt-1">Izoh: {app.note}</div>}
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Yangilik sarlavhasi *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Masalan: IELTS imtihonidan 8.0 natija!"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Toifa</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  >
                    <option value="Yangilik">Yangilik</option>
                    <option value="Olimpiada">Olimpiada</option>
                    <option value="Tadbir">Tadbir</option>
                    <option value="Qabul">Qabul</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Qisqacha matn *</label>
                <textarea
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Yangilik tafsilotini yozing..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Saytga qo'shish</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
