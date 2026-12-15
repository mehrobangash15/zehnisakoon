-- ZehniSakoon backend schema (DRAFT, not deployed).
-- Personal journal, letters and mood history are deliberately NOT here:
-- they stay on the person's own device.

create type app_role as enum ('public','professional','listener','supervisor','content_reviewer','admin');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role app_role not null default 'public',
  created_at timestamptz not null default now()
);

create table professionals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  name_en text not null, name_ur text, name_ps text,
  role text not null check (role in ('psychiatrist','clinical-psychologist','counsellor')),
  gender text check (gender in ('female','male')),
  district text not null,
  languages text[] not null default '{}',
  modes text[] not null default '{}',
  hours text, fee text, contact text,
  registration text not null,
  verified_on date, verified_by uuid references profiles(id),
  published boolean not null default false
);

create table services (
  id text primary key,
  district text not null,
  kind text not null,
  name jsonb not null, services jsonb not null,
  hours jsonb, phone text, address jsonb,
  source text not null, last_checked date not null
);

create table helplines (
  id text primary key,
  number text not null, dial text not null, grp text not null,
  name jsonb not null, description jsonb not null, hours jsonb,
  source text not null, last_checked date not null
);

create table appointment_requests (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references professionals(id) on delete cascade,
  first_name text not null check (char_length(first_name) <= 40),
  contact text not null check (char_length(contact) <= 80),
  preferred_times text check (char_length(preferred_times) <= 200),
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);
-- delete requests after 30 days (run daily with pg_cron)
-- delete from appointment_requests where created_at < now() - interval '30 days';

create table audit_log (
  id bigserial primary key,
  actor uuid references profiles(id),
  action text not null,
  target text,
  at timestamptz not null default now()
);

create table daily_counts (
  day date not null,
  district text,
  metric text not null,
  n integer not null,
  primary key (day, district, metric)
);

-- Row Level Security
alter table profiles enable row level security;
alter table professionals enable row level security;
alter table services enable row level security;
alter table helplines enable row level security;
alter table appointment_requests enable row level security;
alter table audit_log enable row level security;
alter table daily_counts enable row level security;

create function has_role(r app_role) returns boolean language sql stable as
$$ select exists (select 1 from profiles where id = auth.uid() and role = r) $$;

create policy "own profile" on profiles for select using (id = auth.uid());
create policy "published professionals" on professionals for select using (published or has_role('admin'));
create policy "admin manages professionals" on professionals for all using (has_role('admin'));
create policy "read services" on services for select using (true);
create policy "admin services" on services for all using (has_role('admin'));
create policy "read helplines" on helplines for select using (true);
create policy "admin helplines" on helplines for all using (has_role('admin'));
create policy "anyone may request" on appointment_requests for insert with check (true);
create policy "professional sees own requests" on appointment_requests for select
  using (exists (select 1 from professionals p where p.id = professional_id and p.user_id = auth.uid()));
create policy "professional updates own requests" on appointment_requests for update
  using (exists (select 1 from professionals p where p.id = professional_id and p.user_id = auth.uid()));
-- Note: no admin policy on appointment_requests: admins cannot read them.
create policy "admin reads audit" on audit_log for select using (has_role('admin'));
create policy "admin reads counts" on daily_counts for select using (has_role('admin'));

-- v3.1: content with review tracking (for a future admin panel).
-- Content reviewers may change only review fields; admins edit content.
create type review_state as enum ('pending','in-review','reviewed');
create table articles (
  id text primary key,
  category text not null,
  title jsonb not null,            -- { ps, ur, en }
  body jsonb not null,             -- { ps, ur, en }
  refs jsonb not null default '[]',
  review_status review_state not null default 'pending',
  reviewer text,                   -- name + qualification, with permission
  reviewed_at date,
  translation_reviewed_ps boolean not null default false,
  translation_reviewed_ur boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table articles enable row level security;
create policy "read reviewed or all articles" on articles for select using (true);
create policy "admin edits articles" on articles for all using (has_role('admin'));
create policy "reviewer updates review fields" on articles for update using (has_role('content_reviewer'));
-- Column-level limit for reviewers: grant update only on the review columns.
revoke update on articles from authenticated;
grant update (review_status, reviewer, reviewed_at, translation_reviewed_ps, translation_reviewed_ur) on articles to authenticated;
-- (admins write through a server function running as the owner)
