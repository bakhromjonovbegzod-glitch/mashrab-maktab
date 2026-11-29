import React, { useState, useEffect } from 'react';
import { X, Plus, Users, Newspaper, ShieldCheck, Image as ImageIcon, Trash2, Edit2, LogOut, Lock } from 'lucide-react';
import {
  type ApplicationRecord,
  type ApplicationStatus,
  type NewsRecord,
  type GalleryRecord,
  isSupabaseConfigured,
  checkAdminSession,
  signInAdmin,
  signOutAdmin,
} from '../services/schoolService';
import { type Lang, TRANSLATIONS } from '../data/translations';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  applications: ApplicationRecord[];
  newsItems: NewsRecord[];
  galleryItems: GalleryRecord[];
  onRefreshData: () => Promise<void>;
  onUpdateAppStatus: (id: string, status: ApplicationStatus) => Promise<void>;
  onDeleteApp: (id: string) => Promise<void>;
  onAddNews: (payload: Omit<NewsRecord, 'id' | 'created_at'>) => Promise<void>;
  onUpdateNews: (id: string, patch: Partial<Omit<NewsRecord, 'id' | 'created_at'>>) => Promise<void>;
  onDeleteNews: (id: string) => Promise<void>;
  onAddGallery: (payload: Omit<GalleryRecord, 'id' | 'created_at'>) => Promise<void>;
  onDeleteGallery: (id: string) => Promise<void>;
  lang: Lang;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  open,
  onClose,
  applications,
  newsItems,
  galleryItems,
  onRefreshData,
  onUpdateAppStatus,
  onDeleteApp,
  onAddNews,
  onUpdateNews,
  onDeleteNews,
  onAddGallery,
  onDeleteGallery,
  lang,
}) => {
  const [tab, setTab] = useState<'apps' | 'news' | 'gallery'>('apps');
  const [isAuthenticated, setIsAuthenticated] = useState(!isSupabaseConfigured);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // News form state
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [titleUz, setTitleUz] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [categoryKey, setCategoryKey] = useState<'catNews' | 'catOlympiad' | 'catEvent' | 'catAdmission'>('catNews');
  const [descUz, setDescUz] = useState('');
  const [newsImageUrl, setNewsImageUrl] = useState('');

  // Gallery form state
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCategory, setGalleryCategory] = useState('Maktab');
  const [galleryImageUrl, setGalleryImageUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    if (!isSupabaseConfigured) {
      setIsAuthenticated(true);
      return;
    }
    checkAdminSession().then((res) => {
      setIsAuthenticated(res.isAdmin);
      setAdminEmail(res.email);
      if (res.isAdmin) {
        onRefreshData();
      }
    });
  }, [open]);

  if (!open) return null;

  const t = TRANSLATIONS[lang].admin;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    const res = await signInAdmin(emailInput.trim(), passwordInput);
    setAuthLoading(false);
    if (!res.ok) {
      setAuthError(res.error === 'NOT_ADMIN' ? t.notAdminError : t.loginError);
      return;
    }
    setIsAuthenticated(true);
    setAdminEmail(res.email ?? emailInput);
    setPasswordInput('');
    await onRefreshData();
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setIsAuthenticated(!isSupabaseConfigured);
    setAdminEmail(null);
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleUz.trim() || !descUz.trim()) return;
    const finalImage =
      newsImageUrl.trim() ||
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80';

    if (editingNewsId) {
      await onUpdateNews(editingNewsId, {
        title_uz: titleUz.trim(),
        title_ru: (titleRu || titleUz).trim(),
        title_en: (titleEn || titleUz).trim(),
        description_uz: descUz.trim(),
        description_ru: descUz.trim(),
        description_en: descUz.trim(),
        category: t[categoryKey],
        image_url: finalImage,
      });
      setEditingNewsId(null);
    } else {
      await onAddNews({
        title_uz: titleUz.trim(),
        title_ru: (titleRu || titleUz).trim(),
        title_en: (titleEn || titleUz).trim(),
        description_uz: descUz.trim(),
        description_ru: descUz.trim(),
        description_en: descUz.trim(),
        category: t[categoryKey],
        image_url: finalImage,
        published: true,
      });
    }
    setTitleUz('');
    setTitleRu('');
    setTitleEn('');
    setDescUz('');
    setNewsImageUrl('');
  };

  const startEditNews = (item: NewsRecord) => {
    setEditingNewsId(item.id);
    setTitleUz(item.title_uz);
    setTitleRu(item.title_ru);
    setTitleEn(item.title_en);
    setDescUz(item.description_uz);
    setNewsImageUrl(item.image_url);
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryTitle.trim() || !galleryImageUrl.trim()) return;
    await onAddGallery({
      title_uz: galleryTitle.trim(),
      title_ru: galleryTitle.trim(),
      title_en: galleryTitle.trim(),
      description_uz: '',
      description_ru: '',
      description_en: '',
      category: galleryCategory.trim() || 'Maktab',
      image_url: galleryImageUrl.trim(),
      published: true,
      sort_order: 0,
    });
    setGalleryTitle('');
    setGalleryImageUrl('');
  };

  const statusBadgeClass = (s: ApplicationStatus) => {
    if (s === 'accepted') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (s === 'reviewing') return 'bg-amber-100 text-amber-800 border-amber-200';
    if (s === 'rejected') return 'bg-rose-100 text-rose-800 border-rose-200';
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white text-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
        {/* Sarlavha */}
        <div className="px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-extrabold">{t.title}</h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    isSupabaseConfigured
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                  }`}
                >
                  {isSupabaseConfigured ? t.prodBadge : t.demoBadge}
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                {adminEmail ? `${t.subtitle} • ${adminEmail}` : t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isSupabaseConfigured && isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logoutBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeAriaLabel}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate (Supabase ulanganda) */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto w-full my-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-extrabold text-[#0B132B]">{t.loginTitle}</h4>
              <p className="text-xs text-slate-500 mt-1">{t.loginSubtitle}</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{t.emailLabel}</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{t.passwordLabel}</label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-600"
                />
              </div>
              {authError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-[#0B132B] hover:bg-blue-900 text-white text-xs font-bold uppercase tracking-wider"
              >
                {authLoading ? t.loggingInBtn : t.loginBtn}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Tablar */}
            <div className="px-6 pt-3 border-b border-slate-200 flex gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setTab('apps')}
                className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 whitespace-nowrap ${
                  tab === 'apps' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>{t.tabApps} ({applications.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('news')}
                className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 whitespace-nowrap ${
                  tab === 'news' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
                }`}
              >
                <Newspaper className="w-4 h-4" />
                <span>{t.tabNews} ({newsItems.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('gallery')}
                className={`px-4 py-2.5 text-xs font-bold uppercase rounded-t-xl flex items-center gap-2 border-b-2 whitespace-nowrap ${
                  tab === 'gallery' ? 'border-amber-500 text-[#0B132B]' : 'border-transparent text-slate-500'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>{t.tabGallery} ({galleryItems.length})</span>
              </button>
            </div>

            {/* Kontent */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              {tab === 'apps' && (
                applications.length === 0 ? (
                  <div className="text-center py-10 text-sm text-slate-500">{t.emptyApps}</div>
                ) : (
                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-extrabold text-[#0B132B]">{app.parent_name}</div>
                          <div className="text-xs text-slate-600 mt-0.5">
                            {t.phoneLabel} <strong>{app.phone}</strong> • {t.gradeLabel} <strong>{app.grade}</strong>
                            {app.student_name && (
                              <> • {t.studentLabel} <strong>{app.student_name}</strong></>
                            )}
                          </div>
                          {app.message && (
                            <div className="text-xs text-slate-500 mt-1">
                              {t.noteLabel} {app.message}
                            </div>
                          )}
                          <div className="text-[11px] text-slate-400 mt-1">
                            {new Date(app.created_at).toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            aria-label={t.statusLabel}
                            value={app.status}
                            onChange={(e) => onUpdateAppStatus(app.id, e.target.value as ApplicationStatus)}
                            className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold outline-none ${statusBadgeClass(app.status)}`}
                          >
                            <option value="new">{t.statusNew}</option>
                            <option value="reviewing">{t.statusReviewing}</option>
                            <option value="accepted">{t.statusAccepted}</option>
                            <option value="rejected">{t.statusRejected}</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => onDeleteApp(app.id)}
                            title={t.deleteBtn}
                            className="p-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

              {tab === 'news' && (
                <div className="space-y-6">
                  <form onSubmit={handleSaveNews} className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsTitleLabel}</label>
                        <input
                          type="text"
                          required
                          value={titleUz}
                          onChange={(e) => setTitleUz(e.target.value)}
                          placeholder={t.newsTitlePlaceholder}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsTitleRuLabel}</label>
                        <input
                          type="text"
                          value={titleRu}
                          onChange={(e) => setTitleRu(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsTitleEnLabel}</label>
                        <input
                          type="text"
                          value={titleEn}
                          onChange={(e) => setTitleEn(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsCategoryLabel}</label>
                        <select
                          value={categoryKey}
                          onChange={(e) => setCategoryKey(e.target.value as typeof categoryKey)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none"
                        >
                          <option value="catNews">{t.catNews}</option>
                          <option value="catOlympiad">{t.catOlympiad}</option>
                          <option value="catEvent">{t.catEvent}</option>
                          <option value="catAdmission">{t.catAdmission}</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.imageUrlLabel}</label>
                        <input
                          type="url"
                          value={newsImageUrl}
                          onChange={(e) => setNewsImageUrl(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">{t.newsSummaryLabel}</label>
                      <textarea
                        rows={2}
                        required
                        value={descUz}
                        onChange={(e) => setDescUz(e.target.value)}
                        placeholder={t.newsSummaryPlaceholder}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{editingNewsId ? t.saveBtn : t.addBtn}</span>
                      </button>
                      {editingNewsId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNewsId(null);
                            setTitleUz('');
                            setTitleRu('');
                            setTitleEn('');
                            setDescUz('');
                            setNewsImageUrl('');
                          }}
                          className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold uppercase"
                        >
                          {t.cancelBtn}
                        </button>
                      )}
                    </div>
                  </form>

                  {newsItems.length === 0 ? (
                    <div className="text-center py-6 text-sm text-slate-500">{t.emptyNews}</div>
                  ) : (
                    <div className="space-y-2.5">
                      {newsItems.map((item) => (
                        <div key={item.id} className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-amber-600">{item.category}</div>
                            <div className="text-sm font-extrabold text-[#0B132B] truncate">{item.title_uz}</div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEditNews(item)}
                              title={t.editBtn}
                              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteNews(item.id)}
                              title={t.deleteBtn}
                              className="p-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'gallery' && (
                <div className="space-y-6">
                  <form onSubmit={handleSaveGallery} className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.galleryTitleLabel}</label>
                        <input
                          type="text"
                          required
                          value={galleryTitle}
                          onChange={(e) => setGalleryTitle(e.target.value)}
                          placeholder={t.galleryTitlePlaceholder}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.galleryCategoryLabel}</label>
                        <input
                          type="text"
                          value={galleryCategory}
                          onChange={(e) => setGalleryCategory(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">{t.imageUrlLabel} *</label>
                        <input
                          type="url"
                          required
                          value={galleryImageUrl}
                          onChange={(e) => setGalleryImageUrl(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addPhotoBtn}</span>
                    </button>
                  </form>

                  {galleryItems.length === 0 ? (
                    <div className="text-center py-6 text-sm text-slate-500">{t.emptyGallery}</div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {galleryItems.map((g) => (
                        <div key={g.id} className="p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={g.image_url} alt={g.title_uz} className="w-14 h-12 rounded-xl object-cover shrink-0" />
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-amber-600">{g.category}</div>
                              <div className="text-sm font-extrabold text-[#0B132B] truncate">{g.title_uz}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteGallery(g.id)}
                            title={t.deleteBtn}
                            className="p-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
