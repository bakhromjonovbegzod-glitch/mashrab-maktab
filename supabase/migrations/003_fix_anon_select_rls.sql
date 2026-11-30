-- ============================================================================
-- MIGRATION 003: Fix anon SELECT RLS policies (prevent 401 permission denied for is_admin)
-- ============================================================================

-- 1. NEWS
DROP POLICY IF EXISTS "Public can view published news" ON public.news;
DROP POLICY IF EXISTS "Anon can view published news" ON public.news;
DROP POLICY IF EXISTS "Authenticated can view news" ON public.news;

CREATE POLICY "Anon can view published news"
  ON public.news FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view news"
  ON public.news FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());

-- 2. GALLERY
DROP POLICY IF EXISTS "Public can view published gallery" ON public.gallery;
DROP POLICY IF EXISTS "Anon can view published gallery" ON public.gallery;
DROP POLICY IF EXISTS "Authenticated can view gallery" ON public.gallery;

CREATE POLICY "Anon can view published gallery"
  ON public.gallery FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view gallery"
  ON public.gallery FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());

-- 3. TEACHERS
DROP POLICY IF EXISTS "Public can view published teachers" ON public.teachers;
DROP POLICY IF EXISTS "Anon can view published teachers" ON public.teachers;
DROP POLICY IF EXISTS "Authenticated can view teachers" ON public.teachers;

CREATE POLICY "Anon can view published teachers"
  ON public.teachers FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view teachers"
  ON public.teachers FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());

-- 4. FAQS
DROP POLICY IF EXISTS "Public can view published faqs" ON public.faqs;
DROP POLICY IF EXISTS "Anon can view published faqs" ON public.faqs;
DROP POLICY IF EXISTS "Authenticated can view faqs" ON public.faqs;

CREATE POLICY "Anon can view published faqs"
  ON public.faqs FOR SELECT TO anon
  USING (published = TRUE);

CREATE POLICY "Authenticated can view faqs"
  ON public.faqs FOR SELECT TO authenticated
  USING (published = TRUE OR public.is_admin());
