-- User settings: one row per user, created on the first change.
create table public.user_settings (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  due_soon_hours smallint check (due_soon_hours in (1, 3, 24, 48, 168)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger user_settings_set_updated_at
before update on public.user_settings
for each row execute function public.set_updated_at();

alter table public.user_settings enable row level security;

create policy "Users can read their own settings"
on public.user_settings for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own settings"
on public.user_settings for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own settings"
on public.user_settings for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

grant select, insert, update on public.user_settings to authenticated;