-- Emails left on parastoo.studio/games to hear about the iPhone launch.
-- Lives in the "parastoo-games" Supabase project.
-- The website can only add an address through join_launch_list(); nobody can
-- read, change or delete the list with the public key.
create table public.launch_signups (
  id bigint generated always as identity primary key,
  email text not null unique
    check (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  created_at timestamptz not null default now()
);
create index launch_signups_created_at_idx on public.launch_signups (created_at);

comment on table public.launch_signups is
  'Emails for the iPhone launch note only. Written by join_launch_list(); not readable with the public key.';

alter table public.launch_signups enable row level security;
revoke all on table public.launch_signups from public, anon, authenticated;

create function public.join_launch_list(p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Stops a script from filling the database.
  if (select count(*) from public.launch_signups
      where created_at > now() - interval '1 hour') >= 1000 then
    raise exception 'signup limit reached, try again later';
  end if;

  -- A repeat address succeeds quietly, so the form never reveals who is on the list.
  insert into public.launch_signups (email)
  values (lower(btrim(p_email)))
  on conflict (email) do nothing;
end;
$$;

revoke all on function public.join_launch_list(text) from public, authenticated;
grant execute on function public.join_launch_list(text) to anon;
