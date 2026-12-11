-- Supabase SQL Editor에서 실행하세요.
-- 문의 접수 테이블

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('sales', 'demo', 'ir')),
  company text not null,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  product text,
  deployment text,
  ir_meeting boolean default false,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_type_idx on public.inquiries (type);

alter table public.inquiries enable row level security;

-- 공개 클라이언트 직접 접근 차단. 서버(service role)만 insert/select.
drop policy if exists "deny_all_for_anon" on public.inquiries;
create policy "deny_all_for_anon"
  on public.inquiries
  for all
  to anon, authenticated
  using (false)
  with check (false);
