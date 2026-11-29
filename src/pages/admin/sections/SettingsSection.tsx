import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { type SchoolSettingsRecord } from '../../../services/cmsService';

interface SettingsSectionProps {
  settings: SchoolSettingsRecord;
  onSave: (next: SchoolSettingsRecord) => Promise<void>;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ settings, onSave }) => {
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
      <div className="text-sm font-extrabold text-white">Sayt va Aloqa Sozlamalari</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Telefon raqam</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Email manzil</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5">Manzil (UZ)</label>
        <input
          type="text"
          value={form.address_uz}
          onChange={(e) => setForm({ ...form, address_uz: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Telegram havola</label>
          <input
            type="url"
            value={form.telegram_url}
            onChange={(e) => setForm({ ...form, telegram_url: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Instagram havola</label>
          <input
            type="url"
            value={form.instagram_url}
            onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
        </div>
      </div>

      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase inline-flex items-center gap-2"
      >
        <Save className="w-4 h-4" />
        <span>Sozlamalarni saqlash</span>
      </button>
    </form>
  );
};
