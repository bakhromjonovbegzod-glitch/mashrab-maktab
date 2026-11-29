import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type ApplicationStatus = 'new' | 'reviewing' | 'accepted' | 'rejected';

export interface ApplicationRecord {
  id: string;
  parent_name: string;
  phone: string;
  student_name: string;
  grade: string;
  message: string;
  status: ApplicationStatus;
  created_at: string;
}

export interface NewsRecord {
  id: string;
  title_uz: string;
  title_ru: string;
  title_en: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  image_url: string;
  category: string;
  published: boolean;
  created_at: string;
}

export interface GalleryRecord {
  id: string;
  title_uz: string;
  title_ru: string;
  title_en: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  category: string;
  image_url: string;
  published: boolean;
  sort_order: number;
  created_at: string;
}

const LS_APPS = 'mashrab_apps';
const LS_NEWS = 'mashrab_custom_news';
const LS_GALLERY = 'mashrab_custom_gallery';

function readLS<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, data: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

/* ============================================================================
 * AUTHENTICATION (Supabase Auth + admin_users table check)
 * ========================================================================== */

export async function checkAdminSession(): Promise<{ isAdmin: boolean; email: string | null }> {
  if (!supabase) return { isAdmin: false, email: null };

  const { data: userData } = await supabase.auth.getUser();
  const user = userData?.user;
  if (!user) return { isAdmin: false, email: null };

  const { data: adminRow, error } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !adminRow) {
    return { isAdmin: false, email: null };
  }

  return { isAdmin: true, email: user.email ?? null };
}

export async function signInAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string; email?: string }> {
  if (!supabase) {
    return { ok: false, error: 'Supabase not configured' };
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    return { ok: false, error: error?.message || 'Invalid credentials' };
  }

  const { data: adminRow, error: adminErr } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', data.user.id)
    .maybeSingle();

  if (adminErr || !adminRow) {
    await supabase.auth.signOut();
    return { ok: false, error: 'NOT_ADMIN' };
  }

  return { ok: true, email: data.user.email ?? email };
}

export async function signOutAdmin(): Promise<void> {
  if (supabase) {
    await supabase.auth.signOut();
  }
}

/* ============================================================================
 * APPLICATIONS (Public insert + Telegram notify; Admin CRUD)
 * ========================================================================== */

export async function submitApplication(input: {
  parent_name: string;
  phone: string;
  student_name: string;
  grade: string;
  message: string;
}): Promise<{ ok: boolean; record: ApplicationRecord }> {
  const localRecord: ApplicationRecord = {
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    parent_name: input.parent_name.trim(),
    phone: input.phone.trim(),
    student_name: input.student_name.trim(),
    grade: input.grade,
    message: input.message.trim(),
    status: 'new',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('applications')
      .insert({
        parent_name: localRecord.parent_name,
        phone: localRecord.phone,
        student_name: localRecord.student_name,
        grade: localRecord.grade,
        message: localRecord.message,
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    // Ariza bazaga muvaffaqiyatli saqlangandan keyingina Telegram bildirishnomasini yuborish.
    // Telegram ishlamay qolsa ham ariza saqlanib qoladi.
    try {
      await supabase.functions.invoke('notify-telegram', {
        body: {
          parent_name: localRecord.parent_name,
          phone: localRecord.phone,
          student_name: localRecord.student_name,
          grade: localRecord.grade,
          message: localRecord.message,
        },
      });
    } catch {
      // Telegram xatosi ariza saqlanishini to'xtatmaydi
    }

    return { ok: true, record: (data as ApplicationRecord) || localRecord };
  }

  // Demo fallback (localStorage)
  const existing = readLS<ApplicationRecord>(LS_APPS, []);
  writeLS(LS_APPS, [localRecord, ...existing]);
  return { ok: true, record: localRecord };
}

export async function fetchApplications(): Promise<ApplicationRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data as ApplicationRecord[];
    }
  }
  return readLS<ApplicationRecord>(LS_APPS, []);
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus
): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('applications').update({ status }).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readLS<ApplicationRecord>(LS_APPS, []);
  writeLS(
    LS_APPS,
    existing.map((item) => (item.id === id ? { ...item, status } : item))
  );
}

export async function deleteApplication(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('applications').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readLS<ApplicationRecord>(LS_APPS, []);
  writeLS(
    LS_APPS,
    existing.filter((item) => item.id !== id)
  );
}

/* ============================================================================
 * NEWS (Public read published; Admin CRUD)
 * ========================================================================== */

export async function fetchNews(): Promise<NewsRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data as NewsRecord[];
    }
  }
  return readLS<NewsRecord>(LS_NEWS, []);
}

export async function createNews(
  payload: Omit<NewsRecord, 'id' | 'created_at'>
): Promise<NewsRecord> {
  if (supabase) {
    const { data, error } = await supabase.from('news').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as NewsRecord;
  }
  const localItem: NewsRecord = {
    ...payload,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  };
  const existing = readLS<NewsRecord>(LS_NEWS, []);
  writeLS(LS_NEWS, [localItem, ...existing]);
  return localItem;
}

export async function updateNews(
  id: string,
  patch: Partial<Omit<NewsRecord, 'id' | 'created_at'>>
): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('news').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readLS<NewsRecord>(LS_NEWS, []);
  writeLS(
    LS_NEWS,
    existing.map((item) => (item.id === id ? { ...item, ...patch } : item))
  );
}

export async function deleteNews(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readLS<NewsRecord>(LS_NEWS, []);
  writeLS(
    LS_NEWS,
    existing.filter((item) => item.id !== id)
  );
}

/* ============================================================================
 * GALLERY (Public read published; Admin CRUD)
 * ========================================================================== */

export async function fetchGallery(): Promise<GalleryRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data as GalleryRecord[];
    }
  }
  return readLS<GalleryRecord>(LS_GALLERY, []);
}

export async function createGalleryItem(
  payload: Omit<GalleryRecord, 'id' | 'created_at'>
): Promise<GalleryRecord> {
  if (supabase) {
    const { data, error } = await supabase.from('gallery').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as GalleryRecord;
  }
  const localItem: GalleryRecord = {
    ...payload,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  };
  const existing = readLS<GalleryRecord>(LS_GALLERY, []);
  writeLS(LS_GALLERY, [localItem, ...existing]);
  return localItem;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readLS<GalleryRecord>(LS_GALLERY, []);
  writeLS(
    LS_GALLERY,
    existing.filter((item) => item.id !== id)
  );
}

export { isSupabaseConfigured };
