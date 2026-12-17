-- DocDecode schema. Run once in Supabase Dashboard -> SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits_total int not null default 50,
  credits_used int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  plan text not null,
  status text not null default 'active',
  amount_cents int,
  stripe_session_id text unique,
  customer_email text,
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  operation text not null check (operation in ('parse','extract','split','classify','fill')),
  file_name text not null,
  file_path text,
  mime_type text,
  pages int not null default 1,
  credits int not null default 1,
  status text not null default 'processing' check (status in ('processing','completed','failed')),
  params jsonb not null default '{}'::jsonb,
  result jsonb,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists jobs_user_created on public.jobs(user_id, created_at desc);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, message text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.jobs enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Users can read their profile and edit only name/company (credits/plan are server-controlled).
create policy "profiles read own" on public.profiles for select using (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company) on public.profiles to authenticated;

create policy "subs read own" on public.subscriptions for select using (auth.uid() = user_id);

create policy "jobs read own" on public.jobs for select using (auth.uid() = user_id);
create policy "jobs insert own" on public.jobs for insert with check (auth.uid() = user_id);
create policy "jobs update own" on public.jobs for update using (auth.uid() = user_id);
create policy "jobs delete own" on public.jobs for delete using (auth.uid() = user_id);

create policy "contact insert anyone" on public.contact_messages for insert with check (true);
create policy "newsletter insert anyone" on public.newsletter_subscribers for insert with check (true);

-- Create a profile (with 50 free credits) on sign-up.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Atomically spend credits; fails when the balance is too low.
create or replace function public.consume_credits(n int) returns boolean
language plpgsql security definer set search_path = public as $$
declare ok boolean;
begin
  if n < 1 then return false; end if;
  update public.profiles set credits_used = credits_used + n
   where id = auth.uid() and credits_total - credits_used >= n;
  get diagnostics ok = row_count;
  return ok;
end $$;
revoke all on function public.consume_credits(int) from public, anon;
grant execute on function public.consume_credits(int) to authenticated;

-- Private storage bucket; each user can only touch files under their own uid folder.
insert into storage.buckets (id, name, public) values ('documents', 'documents', false) on conflict do nothing;
create policy "docs read own" on storage.objects for select to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "docs insert own" on storage.objects for insert to authenticated
  with check (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "docs delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
