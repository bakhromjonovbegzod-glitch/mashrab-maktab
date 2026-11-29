import React, { useState, useMemo } from 'react';
import { Search, Trash2, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { type ApplicationRecord, type ApplicationStatus } from '../../../services/schoolService';

interface ApplicationsSectionProps {
  applications: ApplicationRecord[];
  onUpdateStatus: (id: string, status: ApplicationStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const PAGE_SIZE = 8;

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'Yangi',
  reviewing: 'Ko\'rib chiqilmoqda',
  accepted: 'Qabul qilindi',
  rejected: 'Rad etildi',
};

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  applications,
  onUpdateStatus,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [page, setPage] = useState(1);
  const [detailApp, setDetailApp] = useState<ApplicationRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((a) => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.parent_name.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.student_name.toLowerCase().includes(q) ||
        a.grade.toLowerCase().includes(q)
      );
    });
  }, [applications, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="space-y-5">
      {/* Qidiruv va Filter */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Ism, telefon yoki sinf bo'yicha qidirish..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-sm text-white outline-none focus:border-amber-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as 'all' | ApplicationStatus);
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-sm text-white outline-none"
        >
          <option value="all">Barcha statuslar</option>
          <option value="new">Yangi</option>
          <option value="reviewing">Ko'rib chiqilmoqda</option>
          <option value="accepted">Qabul qilindi</option>
          <option value="rejected">Rad etildi</option>
        </select>
      </div>

      {/* Jadval */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden">
        {pageItems.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">Mos arizalar topilmadi.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/70 text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Ota-ona / O'quvchi</th>
                  <th className="px-5 py-3.5">Telefon</th>
                  <th className="px-5 py-3.5">Sinf</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Sana</th>
                  <th className="px-5 py-3.5 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {pageItems.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-white">{app.parent_name}</div>
                      {app.student_name && <div className="text-xs text-slate-400">{app.student_name}</div>}
                    </td>
                    <td className="px-5 py-3.5 text-slate-300 font-mono text-xs">{app.phone}</td>
                    <td className="px-5 py-3.5 text-slate-300">{app.grade}</td>
                    <td className="px-5 py-3.5">
                      <select
                        value={app.status}
                        onChange={(e) => onUpdateStatus(app.id, e.target.value as ApplicationStatus)}
                        className="px-2.5 py-1 rounded-lg bg-[#070B14] border border-slate-700 text-xs font-bold text-amber-300 outline-none"
                      >
                        {(Object.keys(STATUS_LABELS) as ApplicationStatus[]).map((k) => (
                          <option key={k} value={k}>
                            {STATUS_LABELS[k]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400">
                      {new Date(app.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => setDetailApp(app)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                        title="Batafsil"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(app.id)}
                        className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400"
                        title="O'chirish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Sahifa {currentPage} / {totalPages} (Jami: {filtered.length})
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-2 rounded-lg bg-[#0F172A] border border-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-2 rounded-lg bg-[#0F172A] border border-slate-800 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailApp && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">Ariza tafsilotlari</h3>
              <button type="button" onClick={() => setDetailApp(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <div><span className="text-slate-400">Ota-ona:</span> <strong className="text-white">{detailApp.parent_name}</strong></div>
              <div><span className="text-slate-400">O'quvchi:</span> <strong className="text-white">{detailApp.student_name || '—'}</strong></div>
              <div><span className="text-slate-400">Telefon:</span> <strong className="text-white">{detailApp.phone}</strong></div>
              <div><span className="text-slate-400">Sinf:</span> <strong className="text-white">{detailApp.grade}</strong></div>
              <div><span className="text-slate-400">Status:</span> <strong className="text-amber-400">{STATUS_LABELS[detailApp.status]}</strong></div>
              <div><span className="text-slate-400">Izoh:</span> <p className="mt-1 text-xs bg-[#070B14] p-3 rounded-xl border border-slate-800">{detailApp.message || 'Izoh yo\'q'}</p></div>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-base font-extrabold text-white">Arizani o'chirishni tasdiqlang</h3>
            <p className="text-xs text-slate-400">Ushbu ariza butunlay o'chiriladi. Davom etasizmi?</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300">
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={async () => {
                  await onDelete(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-xs font-bold text-white"
              >
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
