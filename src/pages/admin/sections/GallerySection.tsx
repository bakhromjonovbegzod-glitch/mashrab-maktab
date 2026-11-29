import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import { type GalleryRecord } from '../../../services/schoolService';
import { uploadSchoolImage, deleteSchoolImage } from '../../../services/cmsService';

interface GallerySectionProps {
  galleryItems: GalleryRecord[];
  onCreate: (payload: Omit<GalleryRecord, 'id' | 'created_at'>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  galleryItems,
  onCreate,
  onDelete,
  onNotify,
}) => {
  const [title, setTitle] = useState('');
  const [album, setAlbum] = useState('Maktab hayoti');
  const [desc, setDesc] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadSchoolImage(file, 'gallery');
      setImageUrl(url);
      onNotify('success', 'Rasm Storage ga yuklandi.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Yuklashda xatolik.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;
    await onCreate({
      title_uz: title.trim(),
      title_ru: title.trim(),
      title_en: title.trim(),
      description_uz: desc.trim(),
      description_ru: desc.trim(),
      description_en: desc.trim(),
      category: album,
      album,
      image_url: imageUrl.trim(),
      published: true,
      sort_order: 0,
    });
    setTitle('');
    setDesc('');
    setImageUrl('');
  };

  const handleDelete = async (g: GalleryRecord) => {
    await deleteSchoolImage(g.image_url);
    await onDelete(g.id);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-extrabold text-white">Galereyaga rasm qo'shish (Supabase Storage)</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Rasm nomi *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
          <select
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          >
            <option value="Maktab hayoti">Maktab hayoti</option>
            <option value="Sinf xonalari">Sinf xonalari</option>
            <option value="IT Laboratoriya">IT Laboratoriya</option>
            <option value="Sport va Tadbirlar">Sport va Tadbirlar</option>
          </select>
          <label className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer flex items-center justify-center gap-2">
            <Upload className="w-4 h-4 text-amber-400" />
            <span>{uploading ? 'Yuklanmoqda...' : 'Fayldan yuklash (JPG/PNG/WebP)'}</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="url"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Rasm havolasi (avtomatik to'ldiriladi) *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Qisqa tavsif"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
        </div>

        {imageUrl && (
          <img src={imageUrl} alt="Preview" className="w-40 h-28 object-cover rounded-xl border border-slate-700" />
        )}

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Galereyaga saqlash</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryItems.length === 0 ? (
          <div className="col-span-full bg-[#0F172A] border border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-400">
            Galereya rasmlari hali qo'shilmagan.
          </div>
        ) : (
          galleryItems.map((g) => (
            <div key={g.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
              <img src={g.image_url} alt={g.title_uz} className="w-full h-40 object-cover" />
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-amber-400">{g.album || g.category}</div>
                  <div className="text-sm font-bold text-white truncate">{g.title_uz}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(g)}
                  className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 shrink-0"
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
