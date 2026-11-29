import React from 'react';
import { FileText, Sparkles, Users, Newspaper, ArrowRight } from 'lucide-react';
import { type ApplicationRecord } from '../../../services/schoolService';
import { type AdminSectionId } from '../AdminLayout';

interface DashboardSectionProps {
  applications: ApplicationRecord[];
  studentsCount: number;
  newsCount: number;
  onNavigate: (section: AdminSectionId) => void;
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({
  applications,
  studentsCount,
  newsCount,
  onNavigate,
}) => {
  const newAppsCount = applications.filter((a) => a.status === 'new').length;
  const recentApps = applications.slice(0, 5);

  const cards = [
    { label: 'Jami arizalar', value: applications.length, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/15' },
    { label: 'Yangi arizalar', value: newAppsCount, icon: Sparkles, color: 'text-amber-400', bg: 'bg-amber-500/15' },
    { label: 'O\'quvchilar soni', value: studentsCount, icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
    { label: 'Yangiliklar soni', value: newsCount, icon: Newspaper, color: 'text-purple-400', bg: 'bg-purple-500/15' },
  ];

  return (
    <div className="space-y-8">
      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-400">{c.label}</div>
              <div className="text-3xl font-black text-white mt-1">{c.value}</div>
            </div>
            <div className={`w-12 h-12 rounded-2xl ${c.bg} ${c.color} flex items-center justify-center`}>
              <c.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Tezkor amallar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('applications')}
          className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/50 text-left flex items-center justify-between transition-colors"
        >
          <div>
            <div className="text-sm font-bold text-white">Arizalarni ko'rib chiqish</div>
            <div className="text-xs text-slate-400 mt-0.5">{newAppsCount} ta yangi ariza kutmoqda</div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('news')}
          className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/50 text-left flex items-center justify-between transition-colors"
        >
          <div>
            <div className="text-sm font-bold text-white">Yangilik qo'shish</div>
            <div className="text-xs text-slate-400 mt-0.5">Tadbir yoki e'lon nashr qilish</div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/50 text-left flex items-center justify-between transition-colors"
        >
          <div>
            <div className="text-sm font-bold text-white">Galereyani boshqarish</div>
            <div className="text-xs text-slate-400 mt-0.5">Yangi maktab rasmlarini yuklash</div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400" />
        </button>
      </div>

      {/* Oxirgi arizalar */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Oxirgi arizalar</h2>
          <button
            type="button"
            onClick={() => onNavigate('applications')}
            className="text-xs font-bold text-amber-400 hover:text-amber-300"
          >
            Barchasi →
          </button>
        </div>

        {recentApps.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">Hozircha arizalar kelib tushmagan.</div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {recentApps.map((a) => (
              <div key={a.id} className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-bold text-white">{a.parent_name}</span>
                  <span className="text-slate-400 text-xs ml-2">({a.phone} • {a.grade})</span>
                </div>
                <span className="text-xs font-semibold text-amber-400 uppercase">{a.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
