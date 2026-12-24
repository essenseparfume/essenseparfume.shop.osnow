ESSENSE — Telegram orders integration

У ZIP вже внесено:
- форму checkout підключено до Supabase Edge Function `telegram-order`;
- замовлення відправляється у Telegram автоматично;
- у повідомленні є ім'я, телефон, поле міста/відділення Нової пошти, товари, кількість, сума, передоплата 200 грн, залишок, доставка та коментар;
- Telegram Bot Token та Chat ID не потрапляють у frontend.

У Supabase Edge Functions → Secrets мають існувати:
TELEGRAM_BOT_TOKEN = токен нового бота
TELEGRAM_CHAT_ID = ваш Telegram ID

Файл функції:
supabase/functions/telegram-order/index.ts

ВАЖЛИВО:
1. Спочатку задеплой Edge Function `telegram-order` з цього файлу через Supabase Dashboard / Edge Functions.
2. Для функції вимкни JWT verification (Verify JWT = OFF), бо замовлення надсилають неавторизовані покупці. Функція використовує лише секрети на сервері та перевіряє метод/формат повідомлення.
3. Потім завантаж оновлені файли сайту на GitHub Pages.
4. Не публікуй Telegram token у GitHub, HTML, JS або CSS.
5. Перевір тестове замовлення після деплою. Успіх на сторінці показується лише після відповіді функції.

Примітка: поле доставки зараз одне — `Місто та відділення Нової пошти`, як у наданій формі сайту.
