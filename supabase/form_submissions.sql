-- Sefaköy Final — web sitesi form başvuruları tablosu.
-- Supabase → SQL Editor → New query → bu dosyanın tamamını yapıştırıp "Run".

create table if not exists public.form_submissions (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  form_type   text not null,            -- scholarship | analysis | contact | landing
  name        text,
  phone       text,
  data        jsonb not null default '{}'::jsonb,
  status      text not null default 'yeni'  -- yeni | arandi
);

create index if not exists form_submissions_created_at_idx
  on public.form_submissions (created_at desc);

-- RLS açık ve hiç politika yok: tabloya yalnızca sunucudaki gizli anahtar
-- (service_role / secret key) erişebilir, tarayıcıdan kimse okuyamaz.
alter table public.form_submissions enable row level security;
