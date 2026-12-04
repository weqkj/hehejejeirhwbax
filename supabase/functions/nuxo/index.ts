// Nuxo Gift — сервер на Supabase Edge Functions.
// Один адрес делает всё:
//   POST .../nuxo        — API мини-аппа (проверяет подпись Telegram, считает игру на сервере)
//   POST .../nuxo/hook   — вебхук бота (/start → обложка + кнопка «Играть»)
//   GET  .../nuxo/setup  — разовая настройка бота и перенос старой базы из канала
// Секреты (Edge Functions → Secrets): BOT_TOKEN, APP_URL. SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY есть сами.
import { NuxoCore } from './core.js';

const BOT_TOKEN = Deno.env.get('BOT_TOKEN') ?? '';
const APP_URL = Deno.env.get('APP_URL') ?? 'https://weqkj.github.io/hehejejeirhwbax/';
const DB_URL = (Deno.env.get('SUPABASE_URL') ?? '') + '/rest/v1/kv';
// Ключ сервера: старый service_role или новый sb_secret_… (на новых проектах)
const SRK = (() => {
  try { const k = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}'); const v = Object.values(k)[0]; if (v) return String(v); } catch { /* */ }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
})();
const OLD_CHANNEL = Deno.env.get('DB_CHANNEL') ?? '-1003923567524'; // откуда забрать старую базу и куда слать заявки
const COVER = 'https://raw.githubusercontent.com/weqkj/hehejejeirhwbax/main/bot/cover.jpg';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' } });

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hmac(key: Uint8Array | string, data: string) {
  const k = await crypto.subtle.importKey('raw', typeof key === 'string' ? enc.encode(key) : key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
async function webhookSecret() {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode('nuxo-hook:' + BOT_TOKEN))).slice(0, 48);
}

// Проверка initData мини-аппа (https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app)
async function verifyInitData(initData: string) {
  if (!initData) return null;
  const p = new URLSearchParams(initData);
  const hash = p.get('hash');
  if (!hash) return null;
  p.delete('hash');
  const check = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = await hmac('WebAppData', BOT_TOKEN);
  if (hex((await hmac(secret, check)).buffer) !== hash) return null;
  const authDate = +(p.get('auth_date') || 0);
  if (Date.now() / 1000 - authDate > 7 * 24 * 3600) return null; // старше недели — перезайти
  try { return { user: JSON.parse(p.get('user') || 'null'), startParam: p.get('start_param') || '' }; } catch { return null; }
}

// ---------- Хранилище: таблица kv(k text primary key, v jsonb) ----------
const dbHeaders: Record<string, string> = SRK.startsWith('sb_')
  ? { apikey: SRK, 'Content-Type': 'application/json' }
  : { apikey: SRK, Authorization: `Bearer ${SRK}`, 'Content-Type': 'application/json' };
function makeStore() {
  const cache = new Map<string, unknown>();
  const dirty = new Set<string>();
  return {
    cache, dirty,
    async get(k: string) {
      if (!cache.has(k)) {
        const r = await fetch(`${DB_URL}?k=eq.${encodeURIComponent(k)}&select=v`, { headers: dbHeaders });
        if (!r.ok) throw new Error('db get ' + r.status);
        const rows = await r.json();
        cache.set(k, rows.length ? rows[0].v : null);
      }
      const v = cache.get(k);
      return v == null ? null : structuredClone(v);
    },
    async put(k: string, v: unknown) { cache.set(k, structuredClone(v)); dirty.add(k); },
    async flush(skip: Set<string> = new Set()) {
      const rows = [...dirty].filter(k => !skip.has(k)).map(k => ({ k, v: cache.get(k) }));
      if (!rows.length) return;
      const r = await fetch(DB_URL, { method: 'POST', headers: { ...dbHeaders, Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
      if (!r.ok) throw new Error('db put ' + r.status + ' ' + await r.text());
    }
  };
}

async function tg(method: string, body: unknown = {}) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  return r.json();
}

// ---------- API мини-аппа ----------
const READ_ONLY = new Set(['state', 'heartbeat', 'admin_list']);
async function handleApi(req: Request) {
  const b = await req.json().catch(() => ({}));
  const auth = await verifyInitData(String(b.initData || ''));
  if (!auth || !auth.user || !auth.user.id) return json({ error: 'Откройте игру через Telegram-бота' }, 401);
  const u = auth.user;
  const tgUser = { id: u.id, username: u.username, first_name: u.first_name };
  const sp = auth.startParam;
  const ref = sp.startsWith('ref_') ? sp.slice(4) : (/^\d+$/.test(sp) ? sp : null);
  const action = String(b.action || 'state');

  const S = makeStore();
  const existed = (await S.get('u:' + u.id)) !== null;
  const before = JSON.stringify(await S.get('u:' + u.id));
  const r = await NuxoCore.act(S, tgUser, action, b.body || {}, Date.now(), ref);

  // Фоновые запросы (state/heartbeat) не перезаписывают профиль игрока, чтобы не затереть
  // параллельное открытие кейса. Пишем профиль, только если он новый или сменился день/ник.
  const skip = new Set<string>();
  if (READ_ONLY.has(action) && existed) {
    const now = S.cache.get('u:' + u.id) as any, old = JSON.parse(before);
    if (old && now && JSON.stringify(old.days) === JSON.stringify(now.days) && old.name === now.name) skip.add('u:' + u.id);
  }
  await S.flush(skip);

  // Уведомления владельцу в канал
  if (!r.error && r.me) {
    const who = `@${r.me.name} (ID ${r.me.id})`;
    if (action === 'topup_req') tg('sendMessage', { chat_id: OLD_CHANNEL, text: `Заявка на пополнение #${r.reqId}: +${Math.floor(+b.body.amount)} NC от ${who} · ${b.body.method || ''}` }).catch(() => {});
    if (action === 'withdraw') tg('sendMessage', { chat_id: OLD_CHANNEL, text: `Заявка на вывод подарка «${r.giftName || 'NFT'}» от ${who}` }).catch(() => {});
  }
  return json(r);
}

// ---------- Бот ----------
async function handleHook(req: Request) {
  if (req.headers.get('x-telegram-bot-api-secret-token') !== await webhookSecret()) return new Response('forbidden', { status: 403 });
  const upd = await req.json().catch(() => ({}));
  const msg = upd.message;
  if (msg && msg.chat && msg.chat.type === 'private' && typeof msg.text === 'string') {
    const [cmd, param] = msg.text.trim().split(/\s+/);
    const name = (msg.from && msg.from.first_name) || 'друг';
    const appUrl = param ? `${APP_URL}${APP_URL.includes('?') ? '&' : '?'}startapp=${encodeURIComponent(param)}` : APP_URL;
    const play = { inline_keyboard: [[{ text: '🎁 Играть', web_app: { url: appUrl } }]] };
    if (cmd === '/start' || cmd === '/play') {
      await tg('sendPhoto', {
        chat_id: msg.chat.id, photo: COVER, reply_markup: play,
        caption: `Привет, ${name}! 👋\n\nNuxo Gift — кейсы с подарками Telegram и NFT.\n\n🎁 Бесплатный кейс каждые 24 часа\n🚀 Ракета, апгрейды и честный SHA-256\n👥 Зови друзей — получай NFT-кейс\n\nЖми «Играть» 👇`
      });
    } else if (cmd === '/help') {
      await tg('sendMessage', {
        chat_id: msg.chat.id, reply_markup: play,
        text: 'Как играть:\n• Открывай кейсы и забирай подарки\n• Ежедневный кейс — бесплатно раз в 24 часа\n• Подарки можно продать, апгрейдить или вывести\n• Пополнение и вывод — через @nuxoku\n\nКоманды: /start — главное меню, /help — помощь'
      });
    } else {
      await tg('sendMessage', { chat_id: msg.chat.id, text: 'Жми кнопку, чтобы играть 👇', reply_markup: play });
    }
  }
  return new Response('ok');
}

async function handleSetup(origin: string) {
  const out: Record<string, unknown> = {};
  out.webhook = await tg('setWebhook', { url: `${origin}/functions/v1/nuxo/hook`, allowed_updates: ['message'], drop_pending_updates: true, secret_token: await webhookSecret() });
  out.menu = await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Играть', web_app: { url: APP_URL } } });
  out.commands = await tg('setMyCommands', { commands: [{ command: 'start', description: 'Главное меню и игра' }, { command: 'help', description: 'Как играть' }] });
  out.description = await tg('setMyDescription', { description: 'Nuxo Gift — открывай кейсы и выигрывай подарки Telegram и NFT 🎁\n\n• Бесплатный кейс каждые 24 часа\n• Ракета, апгрейдер и честный SHA-256\n• NFT-кейс за приглашённых друзей\n\nНажми «Старт», чтобы начать.' });
  out.short = await tg('setMyShortDescription', { short_description: 'Кейсы с подарками Telegram и NFT 🎁 Бесплатный кейс каждый день. Жми «Играть»!' });

  // Перенос старой базы из закрепа канала (только если в Supabase ещё пусто)
  const S = makeStore();
  const cnt = await fetch(`${DB_URL}?select=k&limit=1`, { headers: dbHeaders }).then(r => r.json());
  if (Array.isArray(cnt) && cnt.length === 0) {
    const chat = await tg('getChat', { chat_id: OLD_CHANNEL });
    const pin = chat.ok && chat.result && chat.result.pinned_message;
    if (pin && typeof pin.text === 'string' && pin.text.startsWith('NUXODB:')) {
      const data = JSON.parse(pin.text.slice(7));
      for (const [k, v] of Object.entries(data)) await S.put(k, v);
      await S.flush();
      out.import = `перенесено ключей: ${Object.keys(data).length}`;
    } else out.import = 'в канале нет закрепа NUXODB — начинаем с пустой базы';
  } else out.import = 'база уже не пустая — перенос пропущен';
  return json(out);
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  const url = new URL(req.url);
  try {
    if (url.pathname.endsWith('/hook')) return await handleHook(req);
    if (url.pathname.endsWith('/setup')) return await handleSetup(Deno.env.get('SUPABASE_URL') || url.origin);
    if (req.method === 'POST') return await handleApi(req);
    return json({ ok: true, name: 'Nuxo Gift' });
  } catch (e) {
    console.error(e);
    return json({ error: 'Ошибка сервера, попробуйте ещё раз' }, 500);
  }
});
