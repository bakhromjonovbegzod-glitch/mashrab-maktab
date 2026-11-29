import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { type FaqRecord } from '../../../services/cmsService';

interface FaqSectionAdminProps {
  faqs: FaqRecord[];
  onCreate: (payload: Omit<FaqRecord, 'id' | 'created_at'>) => Promise<void>;
  onUpdate: (id: string, patch: Partial<Omit<FaqRecord, 'id' | 'created_at'>>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const FaqSectionAdmin: React.FC<FaqSectionAdminProps> = ({
  faqs,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sortOrder, setSortOrder] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    const payload = {
      question_uz: question.trim(),
      question_ru: question.trim(),
      question_en: question.trim(),
      answer_uz: answer.trim(),
      answer_ru: answer.trim(),
      answer_en: answer.trim(),
      sort_order: Number(sortOrder) || 0,
      published: true,
    };

    if (editingId) {
      await onUpdate(editingId, payload);
      setEditingId(null);
    } else {
      await onCreate(payload);
    }
    setQuestion('');
    setAnswer('');
    setSortOrder(0);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-extrabold text-white">
          {editingId ? 'Savol-javobni tahrirlash' : 'Yangi savol-javob qo\'shish'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Savol *"
            className="sm:col-span-3 px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
          />
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            placeholder="Tartib (0, 1, 2)"
            className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none"
          />
        </div>
        <textarea
          rows={3}
          required
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Javob matni *"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white outline-none focus:border-amber-500"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>{editingId ? 'Saqlash' : 'Qo\'shish'}</span>
        </button>
      </form>

      <div className="space-y-3">
        {faqs.length === 0 ? (
          <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-400">
            Qo'shimcha FAQ qo'shilmagan (saytda standart FAQ ko'rinmoqda).
          </div>
        ) : (
          faqs.map((f) => (
            <div key={f.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-amber-400">Tartib: #{f.sort_order}</div>
                <div className="text-sm font-bold text-white mt-0.5">{f.question_uz}</div>
                <div className="text-xs text-slate-400 mt-1">{f.answer_uz}</div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(f.id);
                    setQuestion(f.question_uz);
                    setAnswer(f.answer_uz);
                    setSortOrder(f.sort_order);
                  }}
                  className="p-2 rounded-lg bg-slate-800 text-slate-200"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(f.id)}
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
