# Nuxo Gift — запуск сервера на Supabase

## 1. База
Supabase → New project → SQL Editor → вставить `supabase/setup.sql` → Run.

## 2. Функция
Edge Functions → Deploy a new function → Via Editor, имя **nuxo**.
Добавить два файла: `index.ts` и `core.js` из `supabase/functions/nuxo/`.
В настройках функции выключить **Verify JWT** (иначе Telegram и игра не достучатся).

Или через CLI: `supabase functions deploy nuxo --no-verify-jwt`

## 3. Секреты
Edge Functions → Secrets:
- `BOT_TOKEN` — **новый** токен от @BotFather (`/revoke`: старый засвечен в старом index.html)
- `APP_URL` — `https://weqkj.github.io/hehejejeirhwbax/`

## 4. Адрес в игре
В `index.html` строка `const API_URL = ...` → `https://<project>.supabase.co/functions/v1/nuxo`

## 5. Настройка бота
Открыть в браузере `https://<project>.supabase.co/functions/v1/nuxo/setup`.
Ставит вебхук, кнопку «Играть», команды, описания и переносит старую базу из закрепа канала.

## 6. @BotFather вручную
- `/setuserpic` → `bot/avatar.png`
- `/mybots` → бот → Bot Settings → Configure Mini App → Enable → `APP_URL` (нужно для реф-ссылок `?startapp=`)

После изменения игровой логики в `index.html`: `python3 tools/build_core.py` и задеплоить функцию заново.
