-- ============================================================================
-- BOBORAHIM MASHRAB 1–11 XUSUSIY MAKTABI — MIGRATION 002 (CMS & STORAGE)
-- Eslatma: Mavjud jadvallar va ma'lumotlarni o'chirmaydi (faqat qo'shimcha).
-- ============================================================================

-- 1. Gallery jadvaliga album ustunini qo'shish
ALTER TABLE public.gallery
  ADD COLUMN IF NOT EXISTS album TEXT NOT NULL DEFAULT 'Umumiy';

-- ----------------------------------------------------------------------------
-- 2. STUDENTS TABLE (O'quvchilar ro'yxati — faqat admin uchun)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  grade TEXT NOT NULL CHECK (char_length(trim(grade)) BETWEEN 1 AND 30),
  parent_name TEXT NOT NULL DEFAULT '' CHECK (char_length(parent_name) <= 120),
  phone TEXT NOT NULL DEFAULT '' CHECK (char_length(phone) <= 30),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'graduated', 'paused')),
  notes TEXT DEFAULT '' CHECK (char_length(COALESCE(notes, '')) <= 1000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_students_grade ON public.students(grade);
CREATE INDEX IF NOT EXISTS idx_students_status ON public.students(status);

DROP TRIGGER IF EXISTS trg_students_updated_at ON public.students;
CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can select students"
  ON public.students FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can insert students"
  ON public.students FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update students"
  ON public.students FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete students"
  ON public.students FOR DELETE TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 3. TEACHERS TABLE (O'qituvchilar profillari)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.teachers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  role_uz TEXT NOT NULL DEFAULT '',
  role_ru TEXT NOT NULL DEFAULT '',
  role_en TEXT NOT NULL DEFAULT '',
  subject_uz TEXT NOT NULL DEFAULT '',
  subject_ru TEXT NOT NULL DEFAULT '',
  subject_en TEXT NOT NULL DEFAULT '',
  experience_uz TEXT NOT NULL DEFAULT '',
  experience_ru TEXT NOT NULL DEFAULT '',
  experience_en TEXT NOT NULL DEFAULT '',
  achievement_uz TEXT NOT NULL DEFAULT '',
  achievement_ru TEXT NOT NULL DEFAULT '',
  achievement_en TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_teachers_published_sort ON public.teachers(published, sort_order ASC);

DROP TRIGGER IF EXISTS trg_teachers_updated_at ON public.teachers;
CREATE TRIGGER trg_teachers_updated_at
  BEFORE UPDATE ON public.teachers
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon can view published teachers"
  ON public.teachers FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view teachers"
  ON public.teachers FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());

CREATE POLICY "Admins can insert teachers"
  ON public.teachers FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update teachers"
  ON public.teachers FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete teachers"
  ON public.teachers FOR DELETE TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. FAQS TABLE (Ko'p beriladigan savollar)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_uz TEXT NOT NULL,
  question_ru TEXT NOT NULL DEFAULT '',
  question_en TEXT NOT NULL DEFAULT '',
  answer_uz TEXT NOT NULL,
  answer_ru TEXT NOT NULL DEFAULT '',
  answer_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faqs_published_sort ON public.faqs(published, sort_order ASC);

DROP TRIGGER IF EXISTS trg_faqs_updated_at ON public.faqs;
CREATE TRIGGER trg_faqs_updated_at
  BEFORE UPDATE ON public.faqs
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon can view published faqs"
  ON public.faqs FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view faqs"
  ON public.faqs FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());

CREATE POLICY "Admins can insert faqs"
  ON public.faqs FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update faqs"
  ON public.faqs FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete faqs"
  ON public.faqs FOR DELETE TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. SCHOOL SETTINGS & ABOUT TABLE (Maktab ma'lumotlari va sozlamalar)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.school_settings (
  id TEXT PRIMARY KEY DEFAULT 'main',
  phone TEXT NOT NULL DEFAULT '+998 90 123 45 67',
  email TEXT NOT NULL DEFAULT 'info@mashrab-maktab.uz',
  address_uz TEXT NOT NULL DEFAULT 'Boborahim Mashrab ko''chasi, Zamonaviy Ta''lim Majmuasi',
  address_ru TEXT NOT NULL DEFAULT 'ул. Боборахима Машраба, Современный Образовательный Комплекс',
  address_en TEXT NOT NULL DEFAULT 'Boborahim Mashrab Street, Modern Education Campus',
  telegram_url TEXT NOT NULL DEFAULT 'https://t.me',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com',
  about_history_uz TEXT NOT NULL DEFAULT '',
  about_history_ru TEXT NOT NULL DEFAULT '',
  about_history_en TEXT NOT NULL DEFAULT '',
  about_mission_uz TEXT NOT NULL DEFAULT '',
  about_mission_ru TEXT NOT NULL DEFAULT '',
  about_mission_en TEXT NOT NULL DEFAULT '',
  about_goals_uz TEXT NOT NULL DEFAULT '',
  about_goals_ru TEXT NOT NULL DEFAULT '',
  about_goals_en TEXT NOT NULL DEFAULT '',
  stats_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_school_settings_updated_at ON public.school_settings;
CREATE TRIGGER trg_school_settings_updated_at
  BEFORE UPDATE ON public.school_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.school_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view school_settings"
  ON public.school_settings FOR SELECT TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admins can insert school_settings"
  ON public.school_settings FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update school_settings"
  ON public.school_settings FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- 6. SUPABASE STORAGE BUCKET (school-media)
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'school-media',
  'school-media',
  TRUE,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS policies
CREATE POLICY "Public can view school-media"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'school-media');

CREATE POLICY "Admins can upload school-media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'school-media' AND public.is_admin());

CREATE POLICY "Admins can update school-media"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'school-media' AND public.is_admin());

CREATE POLICY "Admins can delete school-media"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'school-media' AND public.is_admin());
