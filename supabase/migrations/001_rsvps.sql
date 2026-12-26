begin;

create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 100),
  attendance text not null check (attendance in ('yes', 'no', 'blessing')),
  events text[] not null check (events <@ array['mylanchi', 'nikah', 'reception']),
  party_size integer not null,
  blessing text check (char_length(trim(blessing)) between 1 and 1000),
  check (attendance <> 'blessing' or blessing is not null),
  check (
    (attendance = 'yes' and party_size between 1 and 100 and cardinality(events) between 1 and 3)
    or (attendance <> 'yes' and party_size = 0 and cardinality(events) = 0)
  )
);

alter table public.rsvps enable row level security;
revoke all on public.rsvps from public, anon, authenticated;
grant insert on public.rsvps to service_role;

commit;
