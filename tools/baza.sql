-- Supabase → SQL Editor → New query: shu faylni to'liq joylashtiring va Run bosing.
-- Har bir foydalanuvchi faqat o'z qatorini ko'radi va o'zgartiradi (RLS).

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  xp integer not null default 0,
  tugatilgan jsonb not null default '{}'::jsonb,
  test jsonb not null default '{}'::jsonb,
  yangilangan timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "oz qatorini oqish" on public.progress;
drop policy if exists "oz qatorini qoshish" on public.progress;
drop policy if exists "oz qatorini yangilash" on public.progress;

create policy "oz qatorini oqish"
  on public.progress for select
  using (auth.uid() = user_id);

create policy "oz qatorini qoshish"
  on public.progress for insert
  with check (auth.uid() = user_id);

create policy "oz qatorini yangilash"
  on public.progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
