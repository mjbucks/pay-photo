create table public.contact_submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  your_name text not null,
  partner_name text,
  phone text not null,
  email text not null,
  preferred_date text,
  place text,
  celebrating text not null,
  about_you text,
  vision text not null,
  photographer_search text not null,
  how_did_you_find_me text not null
);

-- No policies: only the Edge Function (using the secret key) can read or write this table.
alter table public.contact_submissions enable row level security;
