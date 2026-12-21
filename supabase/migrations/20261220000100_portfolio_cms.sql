-- Single-site content store. Public can read only the published snapshot;
-- authenticated owners with app_metadata.role = 'portfolio_admin' can edit drafts,
-- publish, and upload media. No service-role key is used by the application.

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'portfolio_admin', false);
$$;

revoke all on function public.is_portfolio_admin() from public, anon;
grant execute on function public.is_portfolio_admin() to authenticated;

create table if not exists public.portfolio_drafts (
  id text primary key check (id = 'main'),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create table if not exists public.portfolio_published (
  id text primary key check (id = 'main'),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  published_at timestamptz not null default now(),
  published_by uuid references auth.users(id) on delete set null
);

alter table public.portfolio_drafts enable row level security;
alter table public.portfolio_published enable row level security;

revoke all on table public.portfolio_drafts from anon, authenticated;
revoke all on table public.portfolio_published from anon, authenticated;
grant select, insert, update, delete on table public.portfolio_drafts to authenticated;
grant select on table public.portfolio_published to anon, authenticated;
grant insert, update, delete on table public.portfolio_published to authenticated;

drop policy if exists "portfolio_drafts_owner_all" on public.portfolio_drafts;
create policy "portfolio_drafts_owner_all"
on public.portfolio_drafts
for all
to authenticated
using (public.is_portfolio_admin())
with check (public.is_portfolio_admin());

drop policy if exists "portfolio_published_public_read" on public.portfolio_published;
create policy "portfolio_published_public_read"
on public.portfolio_published
for select
to anon, authenticated
using (true);

drop policy if exists "portfolio_published_owner_write" on public.portfolio_published;
create policy "portfolio_published_owner_write"
on public.portfolio_published
for all
to authenticated
using (public.is_portfolio_admin())
with check (public.is_portfolio_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  20971520,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public image and résumé URLs are readable; only the portfolio owner may upload or remove files.
drop policy if exists "portfolio_media_public_read" on storage.objects;
create policy "portfolio_media_public_read"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'portfolio-media');

drop policy if exists "portfolio_media_owner_insert" on storage.objects;
create policy "portfolio_media_owner_insert"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

drop policy if exists "portfolio_media_owner_update" on storage.objects;
create policy "portfolio_media_owner_update"
on storage.objects
for update
to authenticated
using (bucket_id = 'portfolio-media' and public.is_portfolio_admin())
with check (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

drop policy if exists "portfolio_media_owner_delete" on storage.objects;
create policy "portfolio_media_owner_delete"
on storage.objects
for delete
to authenticated
using (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

-- Seed a first editable draft and a matching public snapshot. The site renders this content
-- immediately; no synthetic/sample project cards are created.
insert into public.portfolio_published (id, content)
values ('main', '{
  "profile": {
    "name": "Nifemi Osadare",
    "shortName": "Nifemi",
    "role": "Computer Engineering student",
    "status": "Learning & building",
    "specialty": "Embedded systems & AI",
    "headline": "Software meets the real world.",
    "introduction": "I''m Nifemi, a Computer Engineering student exploring embedded systems, intelligent machines, and connected devices.",
    "educationLine": "Computer Engineering · Obafemi Awolowo University",
    "portraitUrl": "/images/about.png",
    "portraitAlt": "Portrait of Nifemi Osadare",
    "primaryActionLabel": "Explore my work",
    "primaryActionUrl": "#projects",
    "secondaryActionLabel": "Get in touch",
    "secondaryActionUrl": "#contact"
  },
  "about": {
    "eyebrow": "02 / About",
    "title": "Curious about how things work.",
    "paragraphs": [
      "I''m a Computer Engineering student at Obafemi Awolowo University, drawn to the point where code meets circuits. I''m building my foundation in embedded systems and AI, with a curiosity for robotics and connected devices.",
      "I like to understand a system end to end: learn the fundamentals, experiment with a solution, and improve it based on what I discover."
    ]
  },
  "education": {
    "eyebrow": "Education",
    "title": "Learning with purpose.",
    "items": [{
      "institution": "Obafemi Awolowo University",
      "qualification": "Computer Engineering",
      "period": "",
      "location": "Ile-Ife, Nigeria",
      "description": "Building a strong foundation in computing, electronics, and engineering."
    }]
  },
  "focus": {
    "eyebrow": "03 / Areas of focus",
    "title": "What I''m learning.",
    "description": "These are the subjects I''m exploring and practicing—not proficiency scores. I''m focused on strong fundamentals.",
    "items": ["Embedded systems", "C / C++ and Python", "Electronics", "Artificial intelligence", "Robotics & IoT"]
  },
  "skills": {
    "eyebrow": "Toolkit",
    "title": "Learning by doing.",
    "description": "A growing toolkit built through study, experiments, and hands-on practice.",
    "groups": [
      {"title": "Programming", "topics": ["C / C++", "Python", "Programming fundamentals", "Problem-solving"]},
      {"title": "Electronics & embedded systems", "topics": ["Electronic components", "Digital electronics", "Microcontrollers", "Sensors & actuators"]},
      {"title": "Intelligent technologies", "topics": ["AI fundamentals", "Internet of Things", "Robotics", "Automation"]},
      {"title": "Tools & practice", "topics": ["Git & GitHub", "Arduino IDE", "Technical documentation", "Research & testing"]}
    ]
  },
  "process": {
    "eyebrow": "How I learn",
    "title": "Explore. Understand. Experiment. Improve.",
    "description": "A simple process for taking an idea from question to prototype.",
    "steps": [
      {"title": "Explore", "description": "Start with a useful question."},
      {"title": "Understand", "description": "Learn the principles underneath."},
      {"title": "Experiment", "description": "Try an idea in small steps."},
      {"title": "Improve", "description": "Use the results to refine it."}
    ]
  },
  "projects": {
    "eyebrow": "01 / Work in progress",
    "title": "Selected work",
    "description": "Projects, experiments, and things I''ve learned along the way.",
    "emptyTitle": "Still building the first chapter.",
    "emptyDescription": "I''m preparing clear write-ups for the things I build and learn. Until they''re ready, here are a few areas I''m exploring.",
    "emptyLinkLabel": "Find me on GitHub",
    "emptyLinkUrl": "https://github.com/nifemiosadare26-glitch",
    "items": []
  },
  "resume": {
    "eyebrow": "More about my work",
    "title": "Résumé",
    "description": "A concise overview of my education, experience, and skills.",
    "fileUrl": "",
    "fileLabel": "Résumé PDF",
    "buttonLabel": "Download résumé"
  },
  "contact": {
    "eyebrow": "04 / Contact",
    "title": "Let''s make something meaningful.",
    "description": "I''m happy to connect with engineers, mentors, recruiters, and fellow learners who are curious about technology.",
    "email": "nifemiosadare26@gmail.com",
    "socialLinks": [
      {"label": "GitHub", "url": "https://github.com/nifemiosadare26-glitch"},
      {"label": "LinkedIn", "url": "https://www.linkedin.com/in/oluwanifemi-osadare-70b923399"}
    ],
    "footerLine": "Embedded systems · AI · connected devices"
  },
  "seo": {
    "title": "Nifemi Osadare | Embedded Systems & AI",
    "description": "Nifemi is a Computer Engineering student exploring embedded systems, artificial intelligence, robotics, and connected devices.",
    "shareImage": "/images/about.jpeg"
  },
  "theme": "steel",
  "sections": [
    {"id": "hero", "label": "Home", "visible": true, "order": 0},
    {"id": "projects", "label": "Work", "visible": true, "order": 1},
    {"id": "about", "label": "About", "visible": true, "order": 2},
    {"id": "education", "label": "Education", "visible": true, "order": 3},
    {"id": "focus", "label": "Focus", "visible": true, "order": 4},
    {"id": "skills", "label": "Skills", "visible": true, "order": 5},
    {"id": "process", "label": "Process", "visible": true, "order": 6},
    {"id": "resume", "label": "Résumé", "visible": false, "order": 7},
    {"id": "contact", "label": "Contact", "visible": true, "order": 8}
  ]
}'::jsonb)
on conflict (id) do nothing;

insert into public.portfolio_drafts (id, content)
select id, content from public.portfolio_published where id = 'main'
on conflict (id) do nothing;
