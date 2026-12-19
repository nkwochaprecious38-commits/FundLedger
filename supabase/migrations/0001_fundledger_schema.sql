-- FundLedger schema. Run once in the Supabase SQL editor (Project → SQL Editor → New query → paste → Run).
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE and drops policies before recreating them.

create extension if not exists pgcrypto;

-- ───────────── Core identity ─────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, email text, created_at timestamptz not null default now()
);
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null, owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.organization_members (
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);
create table if not exists public.subscriptions (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  plan text check (plan in ('starter','growth','scale')),
  status text not null default 'trial' check (status in ('trial','active','past_due','canceled')),
  stripe_customer_id text, stripe_payment_id text, amount_paid integer,
  current_period_end timestamptz, updated_at timestamptz not null default now()
);

-- membership helper (security definer avoids RLS recursion)
create or replace function public.is_org_member(o uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.organization_members m where m.org_id = o and m.user_id = auth.uid()) $$;

-- ───────────── Product tables ─────────────
create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, mask text, kind text not null default 'bank' check (kind in ('bank','card','other')),
  opening_balance numeric(14,2) not null default 0, statement_balance numeric(14,2), statement_date date,
  status text not null default 'open' check (status in ('open','reconciled')), reconciled_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  account_id uuid references public.accounts(id) on delete set null,
  posted_on date not null, vendor text not null, description text, amount numeric(14,2) not null,
  category text, confidence integer check (confidence between 0 and 100),
  status text not null default 'uncategorized' check (status in ('uncategorized','ai_coded','needs_review','approved')),
  source text check (source in ('ai','rule','manual','import','expert')), reasoning text,
  receipt_id uuid, created_at timestamptz not null default now()
);
create index if not exists transactions_org_date on public.transactions (org_id, posted_on desc);
create table if not exists public.rules (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  match text not null, category text not null, created_at timestamptz not null default now(), unique (org_id, match)
);
create table if not exists public.receipts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  file_path text, file_name text, vendor text, amount numeric(14,2), receipt_date date, currency text default 'USD',
  status text not null default 'uploaded' check (status in ('uploaded','extracted','matched','unmatched')),
  transaction_id uuid references public.transactions(id) on delete set null, extracted jsonb, created_at timestamptz not null default now()
);
create table if not exists public.bills (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  vendor text not null, invoice_number text, amount numeric(14,2) not null, due_date date,
  status text not null default 'open' check (status in ('open','approved','scheduled','paid')),
  category text, file_path text, notes text, paid_at timestamptz, created_at timestamptz not null default now()
);
create unique index if not exists bills_no_dupes on public.bills (org_id, lower(vendor), invoice_number) where invoice_number is not null;
create table if not exists public.reimbursements (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  employee_name text not null, description text not null, amount numeric(14,2) not null, expense_date date not null default current_date,
  category text, receipt_path text, status text not null default 'pending' check (status in ('pending','approved','paid','rejected')),
  submitted_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  transaction_id uuid not null references public.transactions(id) on delete cascade, user_id uuid references auth.users(id),
  author_name text, body text not null, created_at timestamptz not null default now()
);
create table if not exists public.closes (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  period date not null, status text not null default 'open' check (status in ('open','closed')),
  closed_by uuid references auth.users(id), closed_at timestamptz, unique (org_id, period)
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id), kind text not null, credits integer not null default 0, meta jsonb,
  created_at timestamptz not null default now()
);
create index if not exists usage_org_time on public.usage_events (org_id, created_at desc);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, body text, href text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.cfo_messages (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id), role text not null check (role in ('user','assistant')),
  content text not null, steps jsonb, created_at timestamptz not null default now()
);
create table if not exists public.demo_requests (
  id uuid primary key default gen_random_uuid(), name text, email text not null, company text, size text, message text, topic text,
  created_at timestamptz not null default now()
);

-- ───────────── New-user bootstrap ─────────────
create or replace function public.bootstrap_user(u auth.users) returns void
language plpgsql security definer set search_path = public as $$
declare org uuid; cname text;
begin
  insert into public.profiles (id, full_name, email) values (u.id, u.raw_user_meta_data->>'full_name', u.email) on conflict do nothing;
  if exists (select 1 from public.organization_members m where m.user_id = u.id) then return; end if;
  cname := coalesce(nullif(u.raw_user_meta_data->>'company_name',''), split_part(u.email,'@',1) || '''s workspace');
  insert into public.organizations (name, owner_id) values (cname, u.id) returning id into org;
  insert into public.organization_members (org_id, user_id, role) values (org, u.id, 'owner');
  insert into public.subscriptions (org_id, status) values (org, 'trial');
end $$;
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin perform public.bootstrap_user(new); return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ───────────── Row Level Security ─────────────
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.subscriptions enable row level security;
alter table public.demo_requests enable row level security;

drop policy if exists "profiles self" on public.profiles;
create policy "profiles self" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "orgs members read" on public.organizations;
create policy "orgs members read" on public.organizations for select using (public.is_org_member(id));
drop policy if exists "orgs owner update" on public.organizations;
create policy "orgs owner update" on public.organizations for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "members read" on public.organization_members;
create policy "members read" on public.organization_members for select using (public.is_org_member(org_id));
-- subscriptions: members may READ. Only the service role (Stripe webhook) can write.
drop policy if exists "subs read" on public.subscriptions;
create policy "subs read" on public.subscriptions for select using (public.is_org_member(org_id));
-- demo requests: anyone may submit, nobody can read through the API.
drop policy if exists "demo insert" on public.demo_requests;
create policy "demo insert" on public.demo_requests for insert to anon, authenticated with check (true);

do $$
declare t text;
begin
  foreach t in array array['accounts','transactions','rules','receipts','bills','reimbursements','comments','closes','notifications','cfo_messages'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "org members all" on public.%I', t);
    execute format('create policy "org members all" on public.%I for all using (public.is_org_member(org_id)) with check (public.is_org_member(org_id))', t);
  end loop;
end $$;
-- usage log is append-only for members
alter table public.usage_events enable row level security;
drop policy if exists "usage read" on public.usage_events;
create policy "usage read" on public.usage_events for select using (public.is_org_member(org_id));
drop policy if exists "usage insert" on public.usage_events;
create policy "usage insert" on public.usage_events for insert with check (public.is_org_member(org_id) and user_id = auth.uid());

-- ───────────── Storage ─────────────
insert into storage.buckets (id, name, public, file_size_limit) values ('documents', 'documents', false, 10485760)
on conflict (id) do update set public = false, file_size_limit = 10485760;
drop policy if exists "documents read" on storage.objects;
create policy "documents read" on storage.objects for select using (bucket_id = 'documents' and public.is_org_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "documents insert" on storage.objects;
create policy "documents insert" on storage.objects for insert with check (bucket_id = 'documents' and public.is_org_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "documents delete" on storage.objects;
create policy "documents delete" on storage.objects for delete using (bucket_id = 'documents' and public.is_org_member(((storage.foldername(name))[1])::uuid));

-- Backfill: give a workspace to any user who signed up before this migration was run.
do $$ declare u auth.users; begin
  for u in select * from auth.users loop perform public.bootstrap_user(u); end loop;
end $$;
