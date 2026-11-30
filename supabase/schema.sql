-- ============================================================================
-- BOBORAHIM MASHRAB 1–11 XUSUSIY MAKTABI — SUPABASE POSTGRESQL SCHEMA & RLS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. ADMIN USERS TABLE (Haqiqiy admin vakolatini tekshirish uchun)
-- Eslatma: user_metadata orqali admin tekshirilmaydi!
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admin tekshiruvchi SECURITY DEFINER funksiya
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- Keraksiz PUBLIC / anon EXECUTE huquqlarini bekor qilish
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Faqat adminlar o'z admin yozuvini ko'ra oladi
CREATE POLICY "Admins can view admin_users"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 2. UPDATED_AT TRIGGER FUNCTION
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 3. APPLICATIONS TABLE (Onlayn qabul arizalari)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_name TEXT NOT NULL CHECK (char_length(trim(parent_name)) BETWEEN 2 AND 120),
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) BETWEEN 7 AND 30),
  student_name TEXT NOT NULL DEFAULT '' CHECK (char_length(student_name) <= 120),
  grade TEXT NOT NULL CHECK (char_length(trim(grade)) BETWEEN 1 AND 30),
  message TEXT DEFAULT '' CHECK (char_length(COALESCE(message, '')) <= 1000),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'accepted', 'rejected')),
  telegram_notified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON public.applications(created_at DESC);

DROP TRIGGER IF EXISTS trg_applications_updated_at ON public.applications;
CREATE TRIGGER trg_applications_updated_at
  BEFORE UPDATE ON public.applications
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- Ommaviy foydalanuvchilar faqat yangi ariza yubora oladi (status faqat 'new', telegram_notified faqat FALSE)
CREATE POLICY "Public can submit applications"
  ON public.applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND telegram_notified = FALSE
    AND char_length(trim(parent_name)) BETWEEN 2 AND 120
    AND char_length(trim(phone)) BETWEEN 7 AND 30
    AND char_length(trim(grade)) BETWEEN 1 AND 30
    AND char_length(COALESCE(message, '')) <= 1000
  );

-- Arizalarni ko'rish, statusini o'zgartirish va o'chirish faqat admin uchun
CREATE POLICY "Admins can select applications"
  ON public.applications
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update applications"
  ON public.applications
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete applications"
  ON public.applications
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. NEWS TABLE (Ko'p tilli yangiliklar va tadbirlar)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_uz TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_uz TEXT DEFAULT '',
  description_ru TEXT DEFAULT '',
  description_en TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Yangilik',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_published_created ON public.news(published, created_at DESC);

DROP TRIGGER IF EXISTS trg_news_updated_at ON public.news;
CREATE TRIGGER trg_news_updated_at
  BEFORE UPDATE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Ommaviy foydalanuvchilar faqat nashr qilingan yangiliklarni ko'ra oladi
CREATE POLICY "Anon can view published news"
  ON public.news
  FOR SELECT
  TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view news"
  ON public.news
  FOR SELECT
  TO authenticated
  USING (published = TRUE OR public.is_admin());

-- Yangiliklarni boshqarish faqat admin uchun
CREATE POLICY "Admins can insert news"
  ON public.news
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update news"
  ON public.news
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete news"
  ON public.news
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. GALLERY TABLE (Maktab sharoitlari va hayoti galereyasi)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_uz TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_uz TEXT DEFAULT '',
  description_ru TEXT DEFAULT '',
  description_en TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Maktab',
  image_url TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_published_sort ON public.gallery(published, sort_order ASC, created_at DESC);

DROP TRIGGER IF EXISTS trg_gallery_updated_at ON public.gallery;
CREATE TRIGGER trg_gallery_updated_at
  BEFORE UPDATE ON public.gallery
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon can view published gallery"
  ON public.gallery
  FOR SELECT
  TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view gallery"
  ON public.gallery
  FOR SELECT
  TO authenticated
  USING (published = TRUE OR public.is_admin());

CREATE POLICY "Admins can insert gallery"
  ON public.gallery
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update gallery"
  ON public.gallery
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete gallery"
  ON public.gallery
  FOR DELETE
  TO authenticated
  USING (public.is_admin());
