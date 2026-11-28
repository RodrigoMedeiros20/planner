-- Boards: each user organizes tasks into colored boards.
create table public.boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  color text not null default 'lilac' check (color in ('lilac', 'sky', 'mint')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

-- Tasks: always belong to one board of the same user.
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  board_id uuid not null,
  title text not null check (char_length(trim(title)) between 1 and 120),
  notes text check (char_length(notes) <= 1000),
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  due_date date not null,
  due_time time,
  due_soon_hours smallint check (due_soon_hours in (1, 3, 24, 48, 168)),
  recurrence text not null default 'none'
    check (recurrence in ('none', 'daily', 'weekdays', 'weekly', 'monthly')),
  recurrence_days smallint[] check (recurrence_days <@ array[0, 1, 2, 3, 4, 5, 6]::smallint[]),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (board_id, user_id) references public.boards (id, user_id) on delete cascade,
  constraint tasks_weekdays_need_days
    check ((recurrence = 'weekdays') = (coalesce(cardinality(recurrence_days), 0) > 0))
);

create index boards_user_id_idx on public.boards (user_id);
create index tasks_user_id_due_date_idx on public.tasks (user_id, due_date);
create index tasks_board_id_idx on public.tasks (board_id);

-- Keeps updated_at current on every update.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger boards_set_updated_at
before update on public.boards
for each row execute function public.set_updated_at();

create trigger tasks_set_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

-- Row level security: a user only sees and changes their own rows.
alter table public.boards enable row level security;
alter table public.tasks enable row level security;

create policy "Users can read their own boards"
on public.boards for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own boards"
on public.boards for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own boards"
on public.boards for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own boards"
on public.boards for delete to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can read their own tasks"
on public.tasks for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own tasks"
on public.tasks for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own tasks"
on public.tasks for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own tasks"
on public.tasks for delete to authenticated
using ((select auth.uid()) = user_id);

-- Only signed in users reach these tables through the API.
grant select, insert, update, delete on public.boards to authenticated;
grant select, insert, update, delete on public.tasks to authenticated;