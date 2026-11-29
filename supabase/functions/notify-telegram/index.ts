// Supabase Edge Function: notify-telegram
// Maxfiy kalitlar faqat Supabase Secrets ichida saqlanadi:
//   TELEGRAM_BOT_TOKEN
//   TELEGRAM_CHAT_ID
//   SUPABASE_URL (avtomatik)
//   SUPABASE_SERVICE_ROLE_KEY (avtomatik)

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ALLOWED_ORIGINS = new Set([
  'https://mashrab-maktab.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

function getCorsHeaders(origin: string | null) {
  const allowedOrigin = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://mashrab-maktab.vercel.app';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

serve(async (req: Request) => {
  const corsHeaders = getCorsHeaders(req.headers.get('origin'));

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!botToken || !chatId || !supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ ok: false, skipped: true, reason: 'Server secrets not configured' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = (await req.json()) as { application_id?: string };
    const appId = body?.application_id?.trim() ?? '';

    if (!UUID_REGEX.test(appId)) {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid application_id' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Soxta chaqiruvlarning oldini olish: arizani bazadan tekshirish
    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: appRow, error: fetchError } = await adminClient
      .from('applications')
      .select('id, parent_name, phone, student_name, grade, message, telegram_notified, created_at')
      .eq('id', appId)
      .maybeSingle();

    if (fetchError || !appRow) {
      return new Response(JSON.stringify({ ok: false, error: 'Application not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Takroriy spam chaqiruvini bloklash (har bir ariza uchun faqat 1 marta xabar)
    if (appRow.telegram_notified) {
      return new Response(JSON.stringify({ ok: true, already_notified: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const lines = [
      '🎓 <b>Yangi Qabul Arizasi!</b>',
      '🏫 <i>Boborahim Mashrab 1–11 Xususiy Maktabi</i>',
      '',
      `👤 <b>Ota-ona:</b> ${escapeHtml(appRow.parent_name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(appRow.phone)}`,
      appRow.student_name ? `🧒 <b>O'quvchi:</b> ${escapeHtml(appRow.student_name)}` : '',
      `📚 <b>Sinf:</b> ${escapeHtml(appRow.grade)}`,
      appRow.message ? `💬 <b>Izoh:</b> ${escapeHtml(appRow.message)}` : '',
      '',
      `🕒 <i>${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}</i>`,
    ].filter(Boolean);

    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
      }),
    });

    const tgData = await tgRes.json();

    if (tgRes.ok && tgData?.ok) {
      await adminClient
        .from('applications')
        .update({ telegram_notified: true })
        .eq('id', appRow.id);
    }

    return new Response(
      JSON.stringify({ ok: tgRes.ok, telegram: tgData?.ok ?? false }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Unknown error' }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
