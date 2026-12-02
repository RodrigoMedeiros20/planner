-- When a task was finished, used by the "done today" summary on the home page.
alter table public.tasks add column completed_at timestamptz;

-- Fill it for tasks that are already done.
update public.tasks set completed_at = updated_at where status = 'done';

-- Keeps completed_at in sync with the status, whoever changes the task.
create function public.set_task_completed_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status <> 'done' then
    new.completed_at = null;
  elsif tg_op = 'INSERT' then
    new.completed_at = coalesce(new.completed_at, now());
  elsif old.status <> 'done' then
    new.completed_at = now();
  end if;

  return new;
end;
$$;

create trigger tasks_set_completed_at
before insert or update of status on public.tasks
for each row execute function public.set_task_completed_at();