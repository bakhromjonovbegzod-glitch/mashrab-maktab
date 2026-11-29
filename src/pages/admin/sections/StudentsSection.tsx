import React, { useState, useMemo } from 'react';
import { Plus, Search, Trash2, Edit2 } from 'lucide-react';
import { type StudentRecord, type StudentStatus } from '../../../services/cmsService';

interface StudentsSectionProps {
  students: StudentRecord[];
  onCreate: (payload: Omit<StudentRecord, 'id' | 'created_at'>) => Promise<void>;
  onUpdate: (id: string, patch: Partial<Omit<StudentRecord, 'id' | 'created_at'>>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const StudentsSection: React.FC<StudentsSectionProps> = ({
  students,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [grade, setGrade] = useState('1-sinf');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<StudentStatus>('active');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students
      .filter((s) => {
        if (gradeFilter !== 'all' && s.grade !== gradeFilter) return false;
        if (!q) return true;
        return s.full_name.toLowerCase().includes(q) || s.parent_name.toLowerCase().includes(q) || s.phone.includes(q);
      })
      .sort((a, b) => a.grade.localeCompare(b.grade));
  }, [students, search, gradeFilter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    if (editingId) {
      await onUpdate(editingId, { full_name: fullName, grade, parent_name: parentName, phone, status });
      setEditingId(null);
    } else {
      await onCreate({ full_name: fullName, grade, parent_name: parentName, phone, status, notes: '' });
    }
    setFullName('');
    setParentName('');
    setPhone('');
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-extrabold text-white">
          {editingId ? 'O\'quvchi ma\'lumotini tahrirlash' : 'Yangi o\'quvchi qo\'shish'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="O'quvchi F.I.Sh *"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          >
            {Array.from({ length: 11 }, (_, i) => `${i + 1}-sinf`).map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="Ota-ona ismi"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefon"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'Saqlash' : 'Qo\'shish'}</span>
          </button>
        </div>
      </form>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="O'quvchi yoki ota-ona bo'yicha qidirish..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-sm text-white outline-none"
          />
        </div>
        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-sm text-white outline-none"
        >
          <option value="all">Barcha sinflar</option>
          {Array.from({ length: 11 }, (_, i) => `${i + 1}-sinf`).map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">O'quvchilar ro'yxati bo'sh.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/70 text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3">F.I.Sh</th>
                  <th className="px-5 py-3">Sinf</th>
                  <th className="px-5 py-3">Ota-ona</th>
                  <th className="px-5 py-3">Telefon</th>
                  <th className="px-5 py-3 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3 font-bold text-white">{s.full_name}</td>
                    <td className="px-5 py-3 text-amber-400 font-semibold">{s.grade}</td>
                    <td className="px-5 py-3 text-slate-300">{s.parent_name || '—'}</td>
                    <td className="px-5 py-3 text-slate-300 font-mono text-xs">{s.phone || '—'}</td>
                    <td className="px-5 py-3 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(s.id);
                          setFullName(s.full_name);
                          setGrade(s.grade);
                          setParentName(s.parent_name);
                          setPhone(s.phone);
                          setStatus(s.status);
                        }}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(s.id)}
                        className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400"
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
    </div>
  );
};
