import React, { useState } from 'react';
import { Lock, ArrowLeft, ShieldAlert, Loader2 } from 'lucide-react';
import { SchoolLogo } from '../../components/SchoolLogo';
import { signInAdmin, isSupabaseConfigured } from '../../services/schoolService';

interface AdminLoginPageProps {
  onLoginSuccess: (email: string | null) => void;
  onBackToSite: () => void;
  accessDeniedReason?: string | null;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  onLoginSuccess,
  onBackToSite,
  accessDeniedReason,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(accessDeniedReason ?? null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      onLoginSuccess('demo@mashrab-maktab.uz');
      return;
    }

    setLoading(true);
    setError(null);
    const res = await signInAdmin(email.trim(), password);
    setLoading(false);

    if (!res.ok) {
      if (res.error === 'NOT_ADMIN') {
        setError('Kirish rad etildi: ushbu hisob public.admin_users jadvalida mavjud emas.');
      } else {
        setError('Email yoki parol noto\'g\'ri.');
      }
      return;
    }

    onLoginSuccess(res.email ?? email.trim());
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Saytga qaytish</span>
          </button>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
            {isSupabaseConfigured ? 'Supabase Auth' : 'Demo Rejim'}
          </span>
        </div>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center mb-3">
            <SchoolLogo className="w-14 h-14 rounded-2xl shadow-lg" />
          </div>
          <h1 className="text-xl font-extrabold text-white">Boborahim Mashrab CMS</h1>
          <p className="text-xs text-slate-400 mt-1">
            Maktab boshqaruv paneliga kirish (faqat vakolatli adminlar uchun)
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Email manzil *</label>
            <input
              type="email"
              required={isSupabaseConfigured}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mashrab-maktab.uz"
              className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-slate-700 focus:border-amber-500 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Parol *</label>
            <input
              type="password"
              required={isSupabaseConfigured}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-slate-700 focus:border-amber-500 text-sm text-white outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            <span>{loading ? 'Tekshirilmoqda...' : 'Admin panelga kirish'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
