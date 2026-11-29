import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Upload } from 'lucide-react';
import { type TeacherRecord, uploadSchoolImage } from '../../../services/cmsService';

interface TeachersSectionProps {
  teachers: TeacherRecord[];
  onCreate: (payload: Omit<TeacherRecord, 'id' | 'created_at'>) => Promise<void>;
  onUpdate: (id: string, patch: Partial<Omit<TeacherRecord, 'id' | 'created_at'>>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const TeachersSection: React.FC<TeachersSectionProps> = ({
  teachers,
  onCreate,
  onUpdate,
  onDelete,
  onNotify,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [experience, setExperience] = useState('');
  const [achievement, setAchievement] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadSchoolImage(file, 'teachers');
      setImageUrl(url);
      onNotify('success', 'O\'qituvchi rasmi yuklandi.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Xatolik');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const payload = {
      name: name.trim(),
      role_uz: role.trim(),
      role_ru: role.trim(),
      role_en: role.trim(),
      subject_uz: role.trim(),
      subject_ru: role.trim(),
      subject_en: role.trim(),
      experience_uz: experience.trim(),
      experience_ru: experience.trim(),
      experience_en: experience.trim(),
      achievement_uz: achievement.trim(),
      achievement_ru: achievement.trim(),
      achievement_en: achievement.trim(),
      image_url:
        imageUrl.trim() ||
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
      sort_order: 0,
      published: true,
    };

    if (editingId) {
      await onUpdate(editingId, payload);
      setEditingId(null);
    } else {
      await onCreate(payload);
    }
    setName('');
    setRole('');
    setExperience('');
    setAchievement('');
    setImageUrl('');
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-extrabold text-white">
          {editingId ? 'O\'qituvchini tahrirlash' : 'Yangi o\'qituvchi qo\'shish'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="F.I.Sh *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Fan / Lavozim *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="text"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="Tajriba (masalan: 10 yil)"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="text"
            value={achievement}
            onChange={(e) => setAchievement(e.target.value)}
            placeholder="Yutuq (masalan: IELTS 8.5)"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Rasm URL"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <label className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer flex items-center justify-center gap-2">
            <Upload className="w-4 h-4 text-amber-400" />
            <span>Rasm yuklash</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" />
          </label>
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>{editingId ? 'Saqlash' : 'Qo\'shish'}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {teachers.length === 0 ? (
          <div className="col-span-full bg-[#0F172A] border border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-400">
            Maxsus qo'shilgan o'qituvchilar yo'q (saytda standart ustozlar ko'rinmoqda).
          </div>
        ) : (
          teachers.map((t) => (
            <div key={t.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img src={t.image_url} alt={t.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">{t.name}</div>
                  <div className="text-xs text-amber-400 truncate">{t.role_uz}</div>
                </div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(t.id);
                    setName(t.name);
                    setRole(t.role_uz);
                    setExperience(t.experience_uz);
                    setAchievement(t.achievement_uz);
                    setImageUrl(t.image_url);
                  }}
                  className="p-2 rounded-lg bg-slate-800 text-slate-200"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(t.id)}
                  className="p-2 rounded-lg bg-rose-500/15 text-rose-400"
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
