// Supabase Edge Function: notify-telegram
// Maxfiy kalitlar faqat Supabase Secrets ichida saqlanadi:
//   TELEGRAM_BOT_TOKEN
//   TELEGRAM_CHAT_ID

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface ApplicationPayload {
  parent_name: string;
  phone: string;
  student_name?: string;
  grade: string;
  message?: string;
}

serve(async (req: Request) => {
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

    if (!botToken || !chatId) {
      return new Response(
        JSON.stringify({ ok: false, skipped: true, reason: 'Telegram secrets not configured' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = (await req.json()) as ApplicationPayload;

    if (!body?.parent_name || !body?.phone || !body?.grade) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const lines = [
      '🎓 <b>Yangi Qabul Arizasi!</b>',
      '🏫 <i>Boborahim Mashrab 1–11 Xususiy Maktabi</i>',
      '',
      `👤 <b>Ota-ona:</b> ${escapeHtml(body.parent_name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(body.phone)}`,
      body.student_name ? `🧒 <b>O'quvchi:</b> ${escapeHtml(body.student_name)}` : '',
      `📚 <b>Sinf:</b> ${escapeHtml(body.grade)}`,
      body.message ? `💬 <b>Izoh:</b> ${escapeHtml(body.message)}` : '',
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
