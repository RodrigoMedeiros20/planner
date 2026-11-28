alter table public.tasks
  add column start_date date,
  add constraint tasks_start_before_due
    check (start_date is null or start_date <= due_date);