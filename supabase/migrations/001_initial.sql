-- Videos table
create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  video_url text not null,
  thumbnail_url text,
  moods text[] not null default '{}',
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

-- Enable RLS
alter table videos enable row level security;

-- Public read access
create policy "Public can read videos"
  on videos for select
  using (true);

-- Authenticated users (admin) can insert/update/delete
create policy "Authenticated can manage videos"
  on videos for all
  using (auth.role() = 'authenticated');

-- Index for mood filtering
create index if not exists videos_moods_idx on videos using gin (moods);
