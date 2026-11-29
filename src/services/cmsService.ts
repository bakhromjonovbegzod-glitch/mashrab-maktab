import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type StudentStatus = 'active' | 'graduated' | 'paused';

export interface StudentRecord {
  id: string;
  full_name: string;
  grade: string;
  parent_name: string;
  phone: string;
  status: StudentStatus;
  notes: string;
  created_at: string;
}

export interface TeacherRecord {
  id: string;
  name: string;
  role_uz: string;
  role_ru: string;
  role_en: string;
  subject_uz: string;
  subject_ru: string;
  subject_en: string;
  experience_uz: string;
  experience_ru: string;
  experience_en: string;
  achievement_uz: string;
  achievement_ru: string;
  achievement_en: string;
  image_url: string;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export interface FaqRecord {
  id: string;
  question_uz: string;
  question_ru: string;
  question_en: string;
  answer_uz: string;
  answer_ru: string;
  answer_en: string;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export interface SchoolSettingsRecord {
  id: string;
  phone: string;
  email: string;
  address_uz: string;
  address_ru: string;
  address_en: string;
  telegram_url: string;
  instagram_url: string;
  about_history_uz: string;
  about_history_ru: string;
  about_history_en: string;
  about_mission_uz: string;
  about_mission_ru: string;
  about_mission_en: string;
  about_goals_uz: string;
  about_goals_ru: string;
  about_goals_en: string;
  stats_json: { value: string; label_uz: string; label_ru: string; label_en: string }[];
}

export const DEFAULT_SCHOOL_SETTINGS: SchoolSettingsRecord = {
  id: 'main',
  phone: '+998 90 123 45 67',
  email: 'info@mashrab-maktab.uz',
  address_uz: 'Boborahim Mashrab ko\'chasi, Zamonaviy Ta\'lim Majmuasi',
  address_ru: 'ул. Боборахима Машраба, Современный Образовательный Комплекс',
  address_en: 'Boborahim Mashrab Street, Modern Education Campus',
  telegram_url: 'https://t.me',
  instagram_url: 'https://instagram.com',
  about_history_uz: 'Boborahim Mashrab nomidagi 1–11 xususiy maktabi zamonaviy bilim va milliy tarbiyani birlashtirish maqsadida tashkil etilgan.',
  about_history_ru: 'Частная школа Боборахим Машраб 1–11 создана для объединения современных знаний и национального воспитания.',
  about_history_en: 'Boborahim Mashrab 1–11 Private School was founded to unite modern education with strong character.',
  about_mission_uz: 'Har bir o\'quvchining salohiyatini ochib, xalqaro darajadagi raqobatbardosh shaxsni tarbiyalash.',
  about_mission_ru: 'Раскрыть потенциал каждого ученика и воспитать конкурентоспособную личность мирового уровня.',
  about_mission_en: 'To unlock every student’s potential and nurture globally competitive leaders.',
  about_goals_uz: 'IT, Ingliz tili, Matematika va IELTS/SAT yo\'nalishlarida repetitorsiz 100% natija ko\'rsatish.',
  about_goals_ru: 'Обеспечить 100% результат по IT, английскому, математике и IELTS/SAT без репетиторов.',
  about_goals_en: 'Deliver 100% readiness in IT, English, Math, and IELTS/SAT without external tutoring.',
  stats_json: [
    { value: '45+', label_uz: 'Olimpiada medallari', label_ru: 'Медалей олимпиад', label_en: 'Olympiad Medals' },
    { value: '92%', label_uz: 'OTM ga kirish', label_ru: 'Поступление в вузы', label_en: 'University Acceptance' },
    { value: '7.5', label_uz: 'O\'rtacha IELTS', label_ru: 'Средний IELTS', label_en: 'Average IELTS' },
    { value: '18 ta', label_uz: 'Sinf sig\'imi', label_ru: 'Максимум в классе', label_en: 'Max Class Size' },
  ],
};

const LS_STUDENTS = 'mashrab_students';
const LS_TEACHERS = 'mashrab_teachers';
const LS_FAQS = 'mashrab_faqs';
const LS_SETTINGS = 'mashrab_settings';

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

/* ============================================================================
 * STUDENTS CRUD
 * ========================================================================== */
export async function fetchStudents(): Promise<StudentRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as StudentRecord[];
  }
  return readLS<StudentRecord[]>(LS_STUDENTS, []);
}

export async function createStudent(
  payload: Omit<StudentRecord, 'id' | 'created_at'>
): Promise<StudentRecord> {
  if (supabase) {
    const { data, error } = await supabase.from('students').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as StudentRecord;
  }
  const item: StudentRecord = { ...payload, id: Date.now().toString(), created_at: new Date().toISOString() };
  const list = readLS<StudentRecord[]>(LS_STUDENTS, []);
  writeLS(LS_STUDENTS, [item, ...list]);
  return item;
}

export async function updateStudent(
  id: string,
  patch: Partial<Omit<StudentRecord, 'id' | 'created_at'>>
): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('students').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<StudentRecord[]>(LS_STUDENTS, []);
  writeLS(LS_STUDENTS, list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
}

export async function deleteStudent(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('students').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<StudentRecord[]>(LS_STUDENTS, []);
  writeLS(LS_STUDENTS, list.filter((s) => s.id !== id));
}

/* ============================================================================
 * TEACHERS CRUD
 * ========================================================================== */
export async function fetchTeachers(): Promise<TeacherRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('teachers')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (!error && data) return data as TeacherRecord[];
  }
  return readLS<TeacherRecord[]>(LS_TEACHERS, []);
}

export async function createTeacher(
  payload: Omit<TeacherRecord, 'id' | 'created_at'>
): Promise<TeacherRecord> {
  if (supabase) {
    const { data, error } = await supabase.from('teachers').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as TeacherRecord;
  }
  const item: TeacherRecord = { ...payload, id: Date.now().toString(), created_at: new Date().toISOString() };
  const list = readLS<TeacherRecord[]>(LS_TEACHERS, []);
  writeLS(LS_TEACHERS, [item, ...list]);
  return item;
}

export async function updateTeacher(
  id: string,
  patch: Partial<Omit<TeacherRecord, 'id' | 'created_at'>>
): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('teachers').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<TeacherRecord[]>(LS_TEACHERS, []);
  writeLS(LS_TEACHERS, list.map((t) => (t.id === id ? { ...t, ...patch } : t)));
}

export async function deleteTeacher(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('teachers').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<TeacherRecord[]>(LS_TEACHERS, []);
  writeLS(LS_TEACHERS, list.filter((t) => t.id !== id));
}

/* ============================================================================
 * FAQS CRUD
 * ========================================================================== */
export async function fetchFaqs(): Promise<FaqRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (!error && data) return data as FaqRecord[];
  }
  return readLS<FaqRecord[]>(LS_FAQS, []);
}

export async function createFaq(
  payload: Omit<FaqRecord, 'id' | 'created_at'>
): Promise<FaqRecord> {
  if (supabase) {
    const { data, error } = await supabase.from('faqs').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as FaqRecord;
  }
  const item: FaqRecord = { ...payload, id: Date.now().toString(), created_at: new Date().toISOString() };
  const list = readLS<FaqRecord[]>(LS_FAQS, []);
  writeLS(LS_FAQS, [...list, item]);
  return item;
}

export async function updateFaq(
  id: string,
  patch: Partial<Omit<FaqRecord, 'id' | 'created_at'>>
): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('faqs').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<FaqRecord[]>(LS_FAQS, []);
  writeLS(LS_FAQS, list.map((f) => (f.id === id ? { ...f, ...patch } : f)));
}

export async function deleteFaq(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const list = readLS<FaqRecord[]>(LS_FAQS, []);
  writeLS(LS_FAQS, list.filter((f) => f.id !== id));
}

/* ============================================================================
 * SCHOOL SETTINGS & ABOUT
 * ========================================================================== */
export async function fetchSchoolSettings(): Promise<SchoolSettingsRecord> {
  if (supabase) {
    const { data, error } = await supabase
      .from('school_settings')
      .select('*')
      .eq('id', 'main')
      .maybeSingle();
    if (!error && data) return data as SchoolSettingsRecord;
  }
  return readLS<SchoolSettingsRecord>(LS_SETTINGS, DEFAULT_SCHOOL_SETTINGS);
}

export async function saveSchoolSettings(
  settings: SchoolSettingsRecord
): Promise<SchoolSettingsRecord> {
  if (supabase) {
    const { data, error } = await supabase
      .from('school_settings')
      .upsert({ ...settings, id: 'main' })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as SchoolSettingsRecord;
  }
  writeLS(LS_SETTINGS, settings);
  return settings;
}

/* ============================================================================
 * SUPABASE STORAGE (school-media) WITH FILE TYPE & SIZE VALIDATION
 * ========================================================================== */
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function uploadSchoolImage(
  file: File,
  folder: 'gallery' | 'news' | 'teachers'
): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Faqat JPG, PNG yoki WebP formatdagi rasmlar ruxsat etiladi.');
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('Rasm hajmi 5 MB dan oshmasligi kerak.');
  }

  if (!supabase || !isSupabaseConfigured) {
    // Demo fallback: Data URL (only when Supabase is not configured)
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Faylni o\'qib bo\'lmadi'));
      reader.readAsDataURL(file);
    });
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('school-media')
    .upload(safeName, file, { contentType: file.type, upsert: false });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from('school-media').getPublicUrl(safeName);
  return data.publicUrl;
}

export async function deleteSchoolImage(publicUrl: string): Promise<void> {
  if (!supabase || !publicUrl.includes('/school-media/')) return;
  const path = publicUrl.split('/school-media/')[1];
  if (!path) return;
  await supabase.storage.from('school-media').remove([path]);
}
