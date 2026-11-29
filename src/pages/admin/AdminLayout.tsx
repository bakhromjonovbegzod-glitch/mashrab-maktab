import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Users,
  Newspaper,
  Image as ImageIcon,
  GraduationCap,
  Info,
  HelpCircle,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { SchoolLogo } from '../../components/SchoolLogo';

export type AdminSectionId =
  | 'dashboard'
  | 'applications'
  | 'students'
  | 'news'
  | 'gallery'
  | 'teachers'
  | 'about'
  | 'faq'
  | 'settings';

interface AdminLayoutProps {
  activeSection: AdminSectionId;
  onSelectSection: (id: AdminSectionId) => void;
  adminEmail: string | null;
  onLogout: () => void;
  onBackToSite: () => void;
  toast: { type: 'success' | 'error'; text: string } | null;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AdminSectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'applications', label: 'Arizalar', icon: FileText },
  { id: 'students', label: 'O\'quvchilar', icon: Users },
  { id: 'news', label: 'Yangiliklar', icon: Newspaper },
  { id: 'gallery', label: 'Galereya', icon: ImageIcon },
  { id: 'teachers', label: 'O\'qituvchilar', icon: GraduationCap },
  { id: 'about', label: 'Maktab haqida', icon: Info },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'settings', label: 'Sozlamalar', icon: Settings },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeSection,
  onSelectSection,
  adminEmail,
  onLogout,
  onBackToSite,
  toast,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentItem = NAV_ITEMS.find((i) => i.id === activeSection) || NAV_ITEMS[0];

  const handleNav = (id: AdminSectionId) => {
    onSelectSection(id);
    setDrawerOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0B1120] border-r border-slate-800/80 text-slate-200">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SchoolLogo className="w-9 h-9 rounded-xl" />
          <div className="leading-tight">
            <div className="text-xs font-extrabold text-white uppercase">Mashrab CMS</div>
            <div className="text-[10px] text-amber-400 font-semibold">Boshqaruv paneli</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                active
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        {adminEmail && (
          <div className="px-2 text-[11px] text-slate-400 truncate" title={adminEmail}>
            {adminEmail}
          </div>
        )}
        <button
          type="button"
          onClick={onBackToSite}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-xs font-semibold text-slate-200"
        >
          <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          <span>Ommaviy saytga o'tish</span>
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-xs font-semibold text-rose-300 border border-rose-500/20"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Chiqish</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-64 max-w-[80vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-white"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-extrabold text-white">{currentItem.label}</h1>
          </div>

          <button
            type="button"
            onClick={onBackToSite}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>Saytni ko'rish</span>
          </button>
        </header>

        {toast && (
          <div className="px-4 sm:px-8 pt-4">
            <div
              className={`p-3.5 rounded-xl text-xs font-bold border ${
                toast.type === 'success'
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
              }`}
            >
              {toast.text}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
};
