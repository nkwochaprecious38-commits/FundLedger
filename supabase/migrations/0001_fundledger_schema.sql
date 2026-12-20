-- FundLedger schema. Run once in the Supabase SQL editor (Project → SQL Editor → New query → paste → Run).
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE and drops policies before recreating them.

create extension if not exists pgcrypto;

-- ───────────── Core identity ─────────────
create table if not exists public.fl_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, email text, created_at timestamptz not null default now()
);
create table if not exists public.fl_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null, owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.fl_organization_members (
  org_id uuid not null references public.fl_organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);
create table if not exists public.fl_subscriptions (
  org_id uuid primary key references public.fl_organizations(id) on delete cascade,
  plan text check (plan in ('starter','growth','scale')),
  status text not null default 'trial' check (status in ('trial','active','past_due','canceled')),
  stripe_customer_id text, stripe_payment_id text, amount_paid integer,
  current_period_end timestamptz, updated_at timestamptz not null default now()
);

-- membership helper (security definer avoids RLS recursion)
create or replace function public.fl_is_org_member(o uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.fl_organization_members m where m.org_id = o and m.user_id = auth.uid()) $$;

-- ───────────── Product tables ─────────────
create table if not exists public.fl_accounts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  name text not null, mask text, kind text not null default 'bank' check (kind in ('bank','card','other')),
  opening_balance numeric(14,2) not null default 0, statement_balance numeric(14,2), statement_date date,
  status text not null default 'open' check (status in ('open','reconciled')), reconciled_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.fl_transactions (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  account_id uuid references public.fl_accounts(id) on delete set null,
  posted_on date not null, vendor text not null, description text, amount numeric(14,2) not null,
  category text, confidence integer check (confidence between 0 and 100),
  status text not null default 'uncategorized' check (status in ('uncategorized','ai_coded','needs_review','approved')),
  source text check (source in ('ai','rule','manual','import','expert')), reasoning text,
  receipt_id uuid, created_at timestamptz not null default now()
);
create index if not exists fl_transactions_org_date on public.fl_transactions (org_id, posted_on desc);
create table if not exists public.fl_rules (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  match text not null, category text not null, created_at timestamptz not null default now(), unique (org_id, match)
);
create table if not exists public.fl_receipts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  file_path text, file_name text, vendor text, amount numeric(14,2), receipt_date date, currency text default 'USD',
  status text not null default 'uploaded' check (status in ('uploaded','extracted','matched','unmatched')),
  transaction_id uuid references public.fl_transactions(id) on delete set null, extracted jsonb, created_at timestamptz not null default now()
);
create table if not exists public.fl_bills (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  vendor text not null, invoice_number text, amount numeric(14,2) not null, due_date date,
  status text not null default 'open' check (status in ('open','approved','scheduled','paid')),
  category text, file_path text, notes text, paid_at timestamptz, created_at timestamptz not null default now()
);
create unique index if not exists fl_bills_no_dupes on public.fl_bills (org_id, lower(vendor), invoice_number) where invoice_number is not null;
create table if not exists public.fl_reimbursements (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  employee_name text not null, description text not null, amount numeric(14,2) not null, expense_date date not null default current_date,
  category text, receipt_path text, status text not null default 'pending' check (status in ('pending','approved','paid','rejected')),
  submitted_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.fl_comments (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  transaction_id uuid not null references public.fl_transactions(id) on delete cascade, user_id uuid references auth.users(id),
  author_name text, body text not null, created_at timestamptz not null default now()
);
create table if not exists public.fl_closes (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  period date not null, status text not null default 'open' check (status in ('open','closed')),
  closed_by uuid references auth.users(id), closed_at timestamptz, unique (org_id, period)
);
create table if not exists public.fl_usage_events (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  user_id uuid references auth.users(id), kind text not null, credits integer not null default 0, meta jsonb,
  created_at timestamptz not null default now()
);
create index if not exists fl_usage_org_time on public.fl_usage_events (org_id, created_at desc);
create table if not exists public.fl_notifications (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  title text not null, body text, href text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.fl_cfo_messages (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references public.fl_organizations(id) on delete cascade,
  user_id uuid references auth.users(id), role text not null check (role in ('user','assistant')),
  content text not null, steps jsonb, created_at timestamptz not null default now()
);
create table if not exists public.fl_demo_requests (
  id uuid primary key default gen_random_uuid(), name text, email text not null, company text, size text, message text, topic text,
  created_at timestamptz not null default now()
);

-- ───────────── New-user bootstrap ─────────────
create or replace function public.fl_bootstrap_user(u auth.users) returns void
language plpgsql security definer set search_path = public as $$
declare org uuid; cname text;
begin
  insert into public.fl_profiles (id, full_name, email) values (u.id, u.raw_user_meta_data->>'full_name', u.email) on conflict do nothing;
  if exists (select 1 from public.fl_organization_members m where m.user_id = u.id) then return; end if;
  cname := coalesce(nullif(u.raw_user_meta_data->>'company_name',''), split_part(u.email,'@',1) || '''s workspace');
  insert into public.fl_organizations (name, owner_id) values (cname, u.id) returning id into org;
  insert into public.fl_organization_members (org_id, user_id, role) values (org, u.id, 'owner');
  insert into public.fl_subscriptions (org_id, status) values (org, 'trial');
end $$;
create or replace function public.fl_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- only FundLedger signups (other apps sharing this project are left alone)
  if new.raw_user_meta_data->>'app' = 'fundledger' then perform public.fl_bootstrap_user(new); end if;
  return new;
end $$;
drop trigger if exists fl_on_auth_user_created on auth.users;
create trigger fl_on_auth_user_created after insert on auth.users for each row execute function public.fl_handle_new_user();

-- ───────────── Row Level Security ─────────────
alter table public.fl_profiles enable row level security;
alter table public.fl_organizations enable row level security;
alter table public.fl_organization_members enable row level security;
alter table public.fl_subscriptions enable row level security;
alter table public.fl_demo_requests enable row level security;

drop policy if exists "profiles self" on public.fl_profiles;
create policy "profiles self" on public.fl_profiles for all using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "orgs members read" on public.fl_organizations;
create policy "orgs members read" on public.fl_organizations for select using (public.fl_is_org_member(id));
drop policy if exists "orgs owner update" on public.fl_organizations;
create policy "orgs owner update" on public.fl_organizations for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "members read" on public.fl_organization_members;
create policy "members read" on public.fl_organization_members for select using (public.fl_is_org_member(org_id));
-- subscriptions: members may READ. Only the service role (Stripe webhook) can write.
drop policy if exists "subs read" on public.fl_subscriptions;
create policy "subs read" on public.fl_subscriptions for select using (public.fl_is_org_member(org_id));
-- demo requests: anyone may submit, nobody can read through the API.
drop policy if exists "demo insert" on public.fl_demo_requests;
create policy "demo insert" on public.fl_demo_requests for insert to anon, authenticated with check (true);

do $$
declare t text;
begin
  foreach t in array array['fl_accounts','fl_transactions','fl_rules','fl_receipts','fl_bills','fl_reimbursements','fl_comments','fl_closes','fl_notifications','fl_cfo_messages'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "org members all" on public.%I', t);
    execute format('create policy "org members all" on public.%I for all using (public.fl_is_org_member(org_id)) with check (public.fl_is_org_member(org_id))', t);
  end loop;
end $$;
-- usage log is append-only for members
alter table public.fl_usage_events enable row level security;
drop policy if exists "usage read" on public.fl_usage_events;
create policy "usage read" on public.fl_usage_events for select using (public.fl_is_org_member(org_id));
drop policy if exists "usage insert" on public.fl_usage_events;
create policy "usage insert" on public.fl_usage_events for insert with check (public.fl_is_org_member(org_id) and user_id = auth.uid());

-- ───────────── Storage ─────────────
insert into storage.buckets (id, name, public, file_size_limit) values ('fl-documents', 'fl-documents', false, 10485760)
on conflict (id) do update set public = false, file_size_limit = 10485760;
drop policy if exists "fl documents read" on storage.objects;
create policy "fl documents read" on storage.objects for select using (bucket_id = 'fl-documents' and public.fl_is_org_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "fl documents insert" on storage.objects;
create policy "fl documents insert" on storage.objects for insert with check (bucket_id = 'fl-documents' and public.fl_is_org_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "fl documents delete" on storage.objects;
create policy "fl documents delete" on storage.objects for delete using (bucket_id = 'fl-documents' and public.fl_is_org_member(((storage.foldername(name))[1])::uuid));

-- Lets an existing user (e.g. one who signed up through another app in this project) get a FundLedger workspace on first visit.
create or replace function public.fl_ensure_workspace() returns void
language plpgsql security definer set search_path = public as $$
declare u auth.users;
begin
  select * into u from auth.users where id = auth.uid();
  if u.id is not null then perform public.fl_bootstrap_user(u); end if;
end $$;
revoke all on function public.fl_ensure_workspace() from public, anon;
grant execute on function public.fl_ensure_workspace() to authenticated;
revoke all on function public.fl_bootstrap_user(auth.users) from public, anon, authenticated;

-- ───────────── API grants (fl_ tables only; newer Supabase projects do not auto-grant) ─────────────
grant usage on schema public to anon, authenticated, service_role;
do $$
declare t text;
begin
  foreach t in array array['fl_profiles','fl_organizations','fl_organization_members','fl_subscriptions','fl_accounts','fl_transactions','fl_rules','fl_receipts','fl_bills','fl_reimbursements','fl_comments','fl_closes','fl_usage_events','fl_notifications','fl_cfo_messages','fl_demo_requests'] loop
    execute format('grant all on public.%I to service_role', t);
  end loop;
  foreach t in array array['fl_profiles','fl_accounts','fl_transactions','fl_rules','fl_receipts','fl_bills','fl_reimbursements','fl_comments','fl_closes','fl_notifications','fl_cfo_messages'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
grant select, update on public.fl_organizations to authenticated;
grant select on public.fl_organization_members, public.fl_subscriptions to authenticated;
grant select, insert on public.fl_usage_events to authenticated;
grant insert on public.fl_demo_requests to anon, authenticated;
grant execute on function public.fl_is_org_member(uuid) to anon, authenticated;
grant execute on function public.fl_ensure_workspace() to authenticated;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.fl_handle_new_user() to supabase_auth_admin;
notify pgrst, 'reload schema';
