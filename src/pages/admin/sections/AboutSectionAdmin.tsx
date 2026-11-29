import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { type SchoolSettingsRecord } from '../../../services/cmsService';

interface AboutSectionAdminProps {
  settings: SchoolSettingsRecord;
  onSave: (next: SchoolSettingsRecord) => Promise<void>;
}

export const AboutSectionAdmin: React.FC<AboutSectionAdminProps> = ({ settings, onSave }) => {
  const [form, setForm] = useState(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 space-y-5 max-w-4xl">
      <div className="text-sm font-extrabold text-white">Maktab haqida: Tarix, Missiya va Maqsadlar</div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5">Maktab tarixi (UZ)</label>
        <textarea
          rows={3}
          value={form.about_history_uz}
          onChange={(e) => setForm({ ...form, about_history_uz: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5">Missiya (UZ)</label>
        <textarea
          rows={2}
          value={form.about_mission_uz}
          onChange={(e) => setForm({ ...form, about_mission_uz: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5">Asosiy maqsadlar (UZ)</label>
        <textarea
          rows={2}
          value={form.about_goals_uz}
          onChange={(e) => setForm({ ...form, about_goals_uz: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />
      </div>

      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase inline-flex items-center gap-2"
      >
        <Save className="w-4 h-4" />
        <span>O'zgarishlarni saqlash</span>
      </button>
    </form>
  );
};
