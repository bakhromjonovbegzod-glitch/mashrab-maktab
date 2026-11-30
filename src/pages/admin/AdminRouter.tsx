import React, { useState, useEffect, useCallback } from 'react';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminLayout, type AdminSectionId } from './AdminLayout';
import { DashboardSection } from './sections/DashboardSection';
import { ApplicationsSection } from './sections/ApplicationsSection';
import { StudentsSection } from './sections/StudentsSection';
import { NewsSection } from './sections/NewsSection';
import { GallerySection } from './sections/GallerySection';
import { TeachersSection } from './sections/TeachersSection';
import { AboutSectionAdmin } from './sections/AboutSectionAdmin';
import { FaqSectionAdmin } from './sections/FaqSectionAdmin';
import { SettingsSection } from './sections/SettingsSection';
import {
  isSupabaseConfigured,
  checkAdminSession,
  signOutAdmin,
  type ApplicationRecord,
  type ApplicationStatus,
  type NewsRecord,
  type GalleryRecord,
  fetchApplications,
  updateApplicationStatus,
  deleteApplication,
  fetchNews,
  createNews,
  updateNews,
  deleteNews,
  fetchGallery,
  createGalleryItem,
  deleteGalleryItem,
} from '../../services/schoolService';
import {
  type StudentRecord,
  type TeacherRecord,
  type FaqRecord,
  type SchoolSettingsRecord,
  DEFAULT_SCHOOL_SETTINGS,
  fetchStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  fetchTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  fetchFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
  fetchSchoolSettings,
  saveSchoolSettings,
} from '../../services/cmsService';
import { supabase } from '../../lib/supabase';

interface AdminRouterProps {
  pathname: string;
  onNavigateUrl: (path: string) => void;
}

export const AdminRouter: React.FC<AdminRouterProps> = ({ pathname, onNavigateUrl }) => {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [accessDeniedReason, setAccessDeniedReason] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [newsItems, setNewsItems] = useState<NewsRecord[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryRecord[]>([]);
  const [teachers, setTeachers] = useState<TeacherRecord[]>([]);
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [settings, setSettings] = useState<SchoolSettingsRecord>(DEFAULT_SCHOOL_SETTINGS);

  const notify = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const loadAll = useCallback(async () => {
    const [apps, studs, news, gal, tchs, fq, sett] = await Promise.all([
      fetchApplications(),
      fetchStudents(),
      fetchNews(),
      fetchGallery(),
      fetchTeachers(),
      fetchFaqs(),
      fetchSchoolSettings(),
    ]);
    setApplications(apps);
    setStudents(studs);
    setNewsItems(news);
    setGalleryItems(gal);
    setTeachers(tchs);
    setFaqs(fq);
    setSettings(sett);
  }, []);

  useEffect(() => {
    let mounted = true;
    const verify = async () => {
      if (!isSupabaseConfigured) {
        if (import.meta.env.PROD) {
          setAccessDeniedReason('Supabase sozlanmagan: production muhitida admin kirish bloklangan.');
          setIsAdmin(false);
          setCheckingAuth(false);
          if (pathname !== '/admin/login') {
            onNavigateUrl('/admin/login');
          }
          return;
        }
        // Demo rejim (faqat lokal dev uchun)
        if (pathname === '/admin/login') {
          setCheckingAuth(false);
          return;
        }
        setIsAdmin(true);
        setAdminEmail('demo@mashrab-maktab.uz');
        await loadAll();
        setCheckingAuth(false);
        return;
      }

      const session = await checkAdminSession();
      if (!mounted) return;

      if (!session.isAdmin) {
        // Agar oddiy foydalanuvchi login qilgan bo'lsa, Access Denied ko'rsatamiz
        const userRes = supabase ? await supabase.auth.getUser() : null;
        if (userRes?.data?.user) {
          setAccessDeniedReason('Kirish rad etildi: sizning hisobingizda admin huquqi mavjud emas.');
        }
        setIsAdmin(false);
        setCheckingAuth(false);
        if (pathname !== '/admin/login') {
          onNavigateUrl('/admin/login');
        }
        return;
      }

      setIsAdmin(true);
      setAdminEmail(session.email);
      await loadAll();
      setCheckingAuth(false);
      if (pathname === '/admin/login') {
        onNavigateUrl('/admin');
      }
    };

    verify();
    return () => {
      mounted = false;
    };
  }, [pathname, loadAll, onNavigateUrl]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#070B14] text-slate-300 flex items-center justify-center text-sm font-semibold">
        Tekshirilmoqda...
      </div>
    );
  }

  if (!isAdmin || pathname === '/admin/login') {
    return (
      <AdminLoginPage
        accessDeniedReason={accessDeniedReason}
        onBackToSite={() => onNavigateUrl('/')}
        onLoginSuccess={async (email) => {
          setIsAdmin(true);
          setAdminEmail(email);
          setAccessDeniedReason(null);
          await loadAll();
          onNavigateUrl('/admin');
        }}
      />
    );
  }

  const handleLogout = async () => {
    await signOutAdmin();
    setIsAdmin(false);
    setAdminEmail(null);
    onNavigateUrl('/admin/login');
  };

  return (
    <AdminLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      adminEmail={adminEmail}
      onLogout={handleLogout}
      onBackToSite={() => onNavigateUrl('/')}
      toast={toast}
    >
      {activeSection === 'dashboard' && (
        <DashboardSection
          applications={applications}
          studentsCount={students.length}
          newsCount={newsItems.length}
          onNavigate={setActiveSection}
        />
      )}

      {activeSection === 'applications' && (
        <ApplicationsSection
          applications={applications}
          onUpdateStatus={async (id, status: ApplicationStatus) => {
            try {
              await updateApplicationStatus(id, status);
              setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
              notify('success', 'Ariza statusi yangilandi.');
            } catch {
              notify('error', 'Statusni yangilashda xatolik.');
            }
          }}
          onDelete={async (id) => {
            try {
              await deleteApplication(id);
              setApplications((prev) => prev.filter((a) => a.id !== id));
              notify('success', 'Ariza o\'chirildi.');
            } catch {
              notify('error', 'O\'chirishda xatolik.');
            }
          }}
        />
      )}

      {activeSection === 'students' && (
        <StudentsSection
          students={students}
          onCreate={async (payload) => {
            const created = await createStudent(payload);
            setStudents((prev) => [created, ...prev]);
            notify('success', 'O\'quvchi qo\'shildi.');
          }}
          onUpdate={async (id, patch) => {
            await updateStudent(id, patch);
            setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
            notify('success', 'O\'quvchi ma\'lumoti yangilandi.');
          }}
          onDelete={async (id) => {
            await deleteStudent(id);
            setStudents((prev) => prev.filter((s) => s.id !== id));
            notify('success', 'O\'quvchi o\'chirildi.');
          }}
        />
      )}

      {activeSection === 'news' && (
        <NewsSection
          newsItems={newsItems}
          onNotify={notify}
          onCreate={async (payload) => {
            const created = await createNews(payload);
            setNewsItems((prev) => [created, ...prev]);
            notify('success', 'Yangilik qo\'shildi.');
          }}
          onUpdate={async (id, patch) => {
            await updateNews(id, patch);
            setNewsItems((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
            notify('success', 'Yangilik yangilandi.');
          }}
          onDelete={async (id) => {
            await deleteNews(id);
            setNewsItems((prev) => prev.filter((n) => n.id !== id));
            notify('success', 'Yangilik o\'chirildi.');
          }}
        />
      )}

      {activeSection === 'gallery' && (
        <GallerySection
          galleryItems={galleryItems}
          onNotify={notify}
          onCreate={async (payload) => {
            const created = await createGalleryItem(payload);
            setGalleryItems((prev) => [created, ...prev]);
            notify('success', 'Rasm galereyaga qo\'shildi.');
          }}
          onDelete={async (id) => {
            await deleteGalleryItem(id);
            setGalleryItems((prev) => prev.filter((g) => g.id !== id));
            notify('success', 'Rasm o\'chirildi.');
          }}
        />
      )}

      {activeSection === 'teachers' && (
        <TeachersSection
          teachers={teachers}
          onNotify={notify}
          onCreate={async (payload) => {
            const created = await createTeacher(payload);
            setTeachers((prev) => [created, ...prev]);
            notify('success', 'O\'qituvchi qo\'shildi.');
          }}
          onUpdate={async (id, patch) => {
            await updateTeacher(id, patch);
            setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
            notify('success', 'O\'qituvchi yangilandi.');
          }}
          onDelete={async (id) => {
            await deleteTeacher(id);
            setTeachers((prev) => prev.filter((t) => t.id !== id));
            notify('success', 'O\'qituvchi o\'chirildi.');
          }}
        />
      )}

      {activeSection === 'about' && (
        <AboutSectionAdmin
          settings={settings}
          onSave={async (next) => {
            const saved = await saveSchoolSettings(next);
            setSettings(saved);
            notify('success', 'Maktab haqida ma\'lumotlar saqlandi.');
          }}
        />
      )}

      {activeSection === 'faq' && (
        <FaqSectionAdmin
          faqs={faqs}
          onCreate={async (payload) => {
            const created = await createFaq(payload);
            setFaqs((prev) => [...prev, created]);
            notify('success', 'Savol-javob qo\'shildi.');
          }}
          onUpdate={async (id, patch) => {
            await updateFaq(id, patch);
            setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
            notify('success', 'Savol-javob yangilandi.');
          }}
          onDelete={async (id) => {
            await deleteFaq(id);
            setFaqs((prev) => prev.filter((f) => f.id !== id));
            notify('success', 'Savol-javob o\'chirildi.');
          }}
        />
      )}

      {activeSection === 'settings' && (
        <SettingsSection
          settings={settings}
          onSave={async (next) => {
            const saved = await saveSchoolSettings(next);
            setSettings(saved);
            notify('success', 'Sozlamalar saqlandi.');
          }}
        />
      )}
    </AdminLayout>
  );
};
