import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Upload, Eye, EyeOff } from 'lucide-react';
import { type NewsRecord } from '../../../services/schoolService';
import { uploadSchoolImage } from '../../../services/cmsService';

interface NewsSectionProps {
  newsItems: NewsRecord[];
  onCreate: (payload: Omit<NewsRecord, 'id' | 'created_at'>) => Promise<void>;
  onUpdate: (id: string, patch: Partial<Omit<NewsRecord, 'id' | 'created_at'>>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  newsItems,
  onCreate,
  onUpdate,
  onDelete,
  onNotify,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleUz, setTitleUz] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descUz, setDescUz] = useState('');
  const [category, setCategory] = useState('Yangilik');
  const [imageUrl, setImageUrl] = useState('');
  const [published, setPublished] = useState(true);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadSchoolImage(file, 'news');
      setImageUrl(url);
      onNotify('success', 'Rasm muvaffaqiyatli yuklandi.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Rasm yuklashda xatolik.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleUz.trim()) return;
    const finalImg =
      imageUrl.trim() ||
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80';

    const payload = {
      title_uz: titleUz.trim(),
      title_ru: (titleRu || titleUz).trim(),
      title_en: (titleEn || titleUz).trim(),
      description_uz: descUz.trim(),
      description_ru: descUz.trim(),
      description_en: descUz.trim(),
      category,
      image_url: finalImg,
      published,
    };

    if (editingId) {
      await onUpdate(editingId, payload);
      setEditingId(null);
    } else {
      await onCreate(payload);
    }

    setTitleUz('');
    setTitleRu('');
    setTitleEn('');
    setDescUz('');
    setImageUrl('');
    setPublished(true);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-extrabold text-white">
          {editingId ? 'Yangilikni tahrirlash' : 'Yangi yangilik qo\'shish'}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={titleUz}
            onChange={(e) => setTitleUz(e.target.value)}
            placeholder="Sarlavha (UZ) *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
          <input
            type="text"
            value={titleRu}
            onChange={(e) => setTitleRu(e.target.value)}
            placeholder="Sarlavha (RU)"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="text"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder="Sarlavha (EN)"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          >
            <option value="Yangilik">Yangilik</option>
            <option value="Olimpiada">Olimpiada</option>
            <option value="Tadbir">Tadbir</option>
            <option value="Qabul">Qabul</option>
          </select>

          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Rasm URL yoki fayl yuklang"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />

          <label className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer flex items-center justify-center gap-2">
            <Upload className="w-4 h-4 text-amber-400" />
            <span>{uploading ? 'Yuklanmoqda...' : 'Rasm yuklash (max 5MB)'}</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        <textarea
          rows={3}
          required
          value={descUz}
          onChange={(e) => setDescUz(e.target.value)}
          placeholder="Yangilik matni *"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded accent-amber-500"
            />
            <span>Ommaga ko'rsatish (Published) — aks holda Draft</span>
          </label>

          <div className="flex gap-2">
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitleUz('');
                  setTitleRu('');
                  setTitleEn('');
                  setDescUz('');
                  setImageUrl('');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
              >
                Bekor qilish
              </button>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Saqlash' : 'Qo\'shish'}</span>
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        {newsItems.length === 0 ? (
          <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-400">
            Qo'shilgan yangiliklar yo'q.
          </div>
        ) : (
          newsItems.map((n) => (
            <div key={n.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img src={n.image_url} alt={n.title_uz} className="w-16 h-12 rounded-xl object-cover shrink-0 bg-slate-800" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="text-amber-400">{n.category}</span>
                    <span className={n.published ? 'text-emerald-400' : 'text-slate-400'}>
                      {n.published ? '• Published' : '• Draft'}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white truncate">{n.title_uz}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdate(n.id, { published: !n.published })}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                  title={n.published ? 'Draftga olish' : 'Nashr qilish'}
                >
                  {n.published ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-400" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(n.id);
                    setTitleUz(n.title_uz);
                    setTitleRu(n.title_ru);
                    setTitleEn(n.title_en);
                    setDescUz(n.description_uz);
                    setCategory(n.category);
                    setImageUrl(n.image_url);
                    setPublished(n.published);
                  }}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(n.id)}
                  className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
