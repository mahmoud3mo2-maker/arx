-- Mirror schema for the Arx read fallback.
-- Generated from the primary project's own rows; types inferred from real values.
-- Apply in the mirror project's SQL editor, or run it with the mirror service_role key.

create table if not exists public."listings" (
  "id" uuid,
  "owner_id" uuid,
  "title" text,
  "description" text,
  "price" numeric,
  "currency" text,
  "city" text,
  "area" text,
  "bedrooms" bigint,
  "size_sqm" numeric,
  "category" text,
  "is_promoted" boolean,
  "photos" jsonb,
  "is_hidden" boolean,
  "hidden_reason" text,
  "hidden_by" text,
  "hidden_at" text,
  "created_at" timestamptz,
  "updated_at" timestamptz,
  "post_type" text,
  "lat" text,
  "lng" text,
  "map_url" text,
  "reel" boolean
);
grant select on public."listings" to anon, authenticated;
alter table public."listings" enable row level security;
create policy "read listings" on public."listings" for select to anon, authenticated using (true);

create table if not exists public."profiles" (
  "id" uuid,
  "display_name" text,
  "handle" text,
  "role" text,
  "account_role" text,
  "city" text,
  "is_verified" boolean,
  "avatar_url" text,
  "rating" text,
  "completed_jobs" bigint,
  "phone" text,
  "created_at" timestamptz,
  "updated_at" timestamptz,
  "specialty" text,
  "bio" text,
  "cover_url" text,
  "followers_count" bigint,
  "app_pin_lock" boolean,
  "lat" text,
  "lng" text,
  "map_url" text
);
grant select on public."profiles" to anon, authenticated;
alter table public."profiles" enable row level security;
create policy "read profiles" on public."profiles" for select to anon, authenticated using (true);

create table if not exists public."comments" (
  "id" uuid,
  "listing_id" uuid,
  "author_id" uuid,
  "body" text,
  "is_hidden" boolean,
  "hidden_reason" text,
  "hidden_by" text,
  "hidden_at" text,
  "created_at" timestamptz,
  "parent_id" text
);
grant select on public."comments" to anon, authenticated;
alter table public."comments" enable row level security;
create policy "read comments" on public."comments" for select to anon, authenticated using (true);

create table if not exists public."likes" (
  "id" uuid,
  "listing_id" uuid,
  "user_id" uuid,
  "created_at" timestamptz
);
grant select on public."likes" to anon, authenticated;
alter table public."likes" enable row level security;
create policy "read likes" on public."likes" for select to anon, authenticated using (true);

create table if not exists public."listing_events" (
  "id" uuid,
  "listing_id" uuid,
  "user_id" uuid,
  "kind" text,
  "created_at" timestamptz
);
grant select on public."listing_events" to anon, authenticated;
alter table public."listing_events" enable row level security;
create policy "read listing_events" on public."listing_events" for select to anon, authenticated using (true);

create table if not exists public."follows" (
  "follower_id" uuid,
  "following_id" uuid,
  "created_at" timestamptz
);
grant select on public."follows" to anon, authenticated;
alter table public."follows" enable row level security;
create policy "read follows" on public."follows" for select to anon, authenticated using (true);

-- stories: empty on the primary, schema not inferable yet (skipped)

-- story_highlights: empty on the primary, schema not inferable yet (skipped)

-- conversations: empty on the primary, schema not inferable yet (skipped)

-- messages: empty on the primary, schema not inferable yet (skipped)

-- reports: empty on the primary, schema not inferable yet (skipped)

-- Supabase's default privileges also hand anon and authenticated TRUNCATE,
-- REFERENCES and TRIGGER. REST cannot reach any of them, and a mirror should
-- hold nothing but a select grant.
do $$
declare t text;
begin
  foreach t in array array['listings','profiles','comments','likes','listing_events','follows']
  loop
    execute format('revoke truncate, references, trigger on public.%I from anon, authenticated', t);
  end loop;
end $$;
