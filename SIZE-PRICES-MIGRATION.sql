-- ESSENSE: окремі ціни для 100 / 10 / 5 / 3 мл
-- Запустити один раз у Supabase Dashboard → SQL Editor → New query.
ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS prices jsonb NOT NULL
DEFAULT '{"100": 0, "10": 120, "5": 70, "3": 45}'::jsonb;

-- Заповнюємо ціни для вже наявних 100-мл товарів,
-- зберігаючи актуальну ціну 100 мл із колонки price.
UPDATE public.products
SET prices = jsonb_build_object(
  '100', price,
  '10', COALESCE((prices->>'10')::numeric, 120),
  '5', COALESCE((prices->>'5')::numeric, 70),
  '3', COALESCE((prices->>'3')::numeric, 45)
)
WHERE volume = '100 мл';
