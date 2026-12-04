// Nuxo Gift — бот для Cloudflare Workers (бесплатно, без своего сервера).
// Переменные (Settings → Variables and Secrets):
//   BOT_TOKEN  — токен бота от @BotFather (тип Secret)
//   APP_URL    — адрес мини-аппа, например https://weqkj.github.io/hehejejeirhwbax/
// После деплоя один раз открой в браузере: https://<твой-воркер>.workers.dev/setup

const COVER = 'https://raw.githubusercontent.com/weqkj/hehejejeirhwbax/main/bot/cover.jpg';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const tg = (method, body) =>
      fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      }).then(r => r.json());

    // Разовая настройка: вебхук + кнопка «Играть» в меню бота
    if (url.pathname === '/setup') {
      const hook = await tg('setWebhook', { url: `${url.origin}/hook`, allowed_updates: ['message'], drop_pending_updates: true });
      const menu = await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Играть', web_app: { url: env.APP_URL } } });
      return new Response(JSON.stringify({ hook, menu }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
    }

    if (url.pathname === '/hook' && req.method === 'POST') {
      const upd = await req.json().catch(() => ({}));
      const msg = upd.message;
      // Отвечаем только в личке, канал-базу не трогаем
      if (msg && msg.chat && msg.chat.type === 'private' && typeof msg.text === 'string') {
        const [cmd, param] = msg.text.trim().split(/\s+/);
        if (cmd === '/start' || cmd.startsWith('/start@')) {
          // Реф-ссылки вида t.me/bot?start=ref_123 пробрасываем в мини-апп
          const appUrl = param ? `${env.APP_URL}${env.APP_URL.includes('?') ? '&' : '?'}startapp=${encodeURIComponent(param)}` : env.APP_URL;
          const name = (msg.from && msg.from.first_name) || 'друг';
          await tg('sendPhoto', {
            chat_id: msg.chat.id,
            photo: COVER,
            caption: `Привет, ${name}! 👋\n\nДобро пожаловать в Nuxo Gift — открывай кейсы и выигрывай NFT-подарки Telegram.\n\nЖми кнопку ниже, чтобы играть 👇`,
            reply_markup: { inline_keyboard: [[{ text: '🎁 Играть', web_app: { url: appUrl } }]] }
          });
        }
      }
      return new Response('ok');
    }

    return new Response('Nuxo Gift bot is running');
  }
};
