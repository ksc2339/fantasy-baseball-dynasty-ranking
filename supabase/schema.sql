create table if not exists leagues (
  id bigint generated always as identity primary key,
  name text not null,
  description text default '',
  created_at timestamptz not null default now()
);

create table if not exists league_stat_rules (
  id bigint generated always as identity primary key,
  league_id bigint not null references leagues(id) on delete cascade,
  stat_key text not null,
  stat_label text not null,
  weight numeric not null default 1,
  enabled boolean not null default true,
  higher_is_better boolean not null default true
);

create table if not exists players (
  id bigint generated always as identity primary key,
  name text not null,
  team text not null,
  position text not null,
  stats_json jsonb not null default '{}'::jsonb
);

create index if not exists idx_league_rules_league_id on league_stat_rules(league_id);
