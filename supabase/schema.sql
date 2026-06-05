create extension if not exists "pgcrypto";

create table if not exists public.event_settings (
  id text primary key default 'primary' check (id = 'primary'),
  event_title text not null,
  birthday_hosts text[] not null default '{}',
  event_starts_at timestamptz not null,
  event_timezone text not null default 'America/Lima',
  venue_name text not null,
  venue_address text not null,
  venue_lat numeric(10, 7) not null check (venue_lat between -90 and 90),
  venue_lng numeric(10, 7) not null check (venue_lng between -180 and 180),
  google_maps_url text,
  invitation_template text not null,
  reveal_copy text not null,
  call_audio_src text not null default '/audio/call.mp3',
  ambient_audio_src text not null default '/audio/ambient.mp3',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  dni text not null unique check (dni ~ '^[0-9]{8}$'),
  full_name text not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'declined')),
  source text not null default 'admin' check (source in ('admin', 'dni_api')),
  invitation_text text,
  dni_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null references public.guests(id) on delete cascade,
  status text not null check (status in ('confirmed', 'declined')),
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (guest_id)
);

create table if not exists public.rate_limits (
  id uuid primary key default gen_random_uuid(),
  bucket text not null,
  key_hash text not null,
  hits integer not null default 1,
  reset_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (bucket, key_hash)
);

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  actor text not null default 'admin',
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists guests_status_idx on public.guests(status);
create index if not exists guests_source_idx on public.guests(source);
create index if not exists rsvp_status_idx on public.rsvp_responses(status);
create index if not exists rate_limits_reset_idx on public.rate_limits(reset_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_event_settings_updated_at on public.event_settings;
create trigger set_event_settings_updated_at
before update on public.event_settings
for each row execute function public.set_updated_at();

drop trigger if exists set_guests_updated_at on public.guests;
create trigger set_guests_updated_at
before update on public.guests
for each row execute function public.set_updated_at();

drop trigger if exists set_rsvp_responses_updated_at on public.rsvp_responses;
create trigger set_rsvp_responses_updated_at
before update on public.rsvp_responses
for each row execute function public.set_updated_at();

drop trigger if exists set_rate_limits_updated_at on public.rate_limits;
create trigger set_rate_limits_updated_at
before update on public.rate_limits
for each row execute function public.set_updated_at();

alter table public.event_settings enable row level security;
alter table public.guests enable row level security;
alter table public.rsvp_responses enable row level security;
alter table public.rate_limits enable row level security;
alter table public.admin_audit_logs enable row level security;

-- No public policies are created on purpose. The application uses the Supabase
-- service role from server-only code and never exposes it to the browser.
