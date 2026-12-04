-- ============================================================================
-- Gabarito Livre — Base de Materiais de Apoio, Letra da Lei Grifada & Referências de Banca
-- Tabelas públicas de leitura rápida + sincronização compacta JSONB por aluno.
-- ============================================================================

-- 1. Pacotes de Material de Apoio por Disciplina (61 disciplinas canônicas)
create table if not exists public.study_materials (
  slug text primary key,
  discipline text not null unique,
  module text not null,
  cluster text not null,
  tier text not null default 'estruturado_completo',
  overview text not null,
  fgv_angle text not null,
  essential_topics jsonb not null default '[]'::jsonb,
  summary_sections jsonb not null default '[]'::jsonb,
  mind_map jsonb not null default '{}'::jsonb,
  open_sources jsonb not null default '[]'::jsonb,
  pdf_checklist jsonb not null default '[]'::jsonb,
  questions_count integer not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists idx_study_materials_cluster on public.study_materials(cluster);
create index if not exists idx_study_materials_module on public.study_materials(module);

alter table public.study_materials enable row level security;

drop policy if exists "Public can read study_materials" on public.study_materials;
create policy "Public can read study_materials"
  on public.study_materials
  for select
  to anon, authenticated
  using (true);

-- 2. Dispositivos Legais, Normas Técnicas & Súmulas Grifadas com Incidência Real
create table if not exists public.law_articles (
  id text primary key,
  discipline text not null,
  diploma text not null,
  article_ref text not null,
  title text not null,
  raw_text text not null,
  exam_trap_note text not null default '',
  incidence_count integer not null default 0,
  official_url text not null default '',
  practice_keyword text not null default '',
  updated_at timestamptz not null default now()
);

create index if not exists idx_law_articles_discipline on public.law_articles(discipline);
create index if not exists idx_law_articles_incidence on public.law_articles(incidence_count desc);

alter table public.law_articles enable row level security;

drop policy if exists "Public can read law_articles" on public.law_articles;
create policy "Public can read law_articles"
  on public.law_articles
  for select
  to anon, authenticated
  using (true);

-- 3. Dossiê & Referências por Banca Examinadora (Bibliografia, Teses, Padrões)
create table if not exists public.banca_references (
  id text primary key,
  banca_slug text not null,
  category text not null,
  discipline text not null,
  title text not null,
  authors_or_source text not null,
  why_it_matters text not null,
  key_takeaways jsonb not null default '[]'::jsonb,
  external_url text,
  practice_keyword text,
  updated_at timestamptz not null default now()
);

create index if not exists idx_banca_references_banca on public.banca_references(banca_slug);
create index if not exists idx_banca_references_category on public.banca_references(banca_slug, category);

alter table public.banca_references enable row level security;

drop policy if exists "Public can read banca_references" on public.banca_references;
create policy "Public can read banca_references"
  on public.banca_references
  for select
  to anon, authenticated
  using (true);

-- 4. Progresso Pessoal do Aluno nos Materiais de Apoio (JSONB ultra-compacto)
create table if not exists public.user_material_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_material_progress enable row level security;

drop policy if exists "Users can read own material progress" on public.user_material_progress;
create policy "Users can read own material progress"
  on public.user_material_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can upsert own material progress" on public.user_material_progress;
create policy "Users can upsert own material progress"
  on public.user_material_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own material progress" on public.user_material_progress;
create policy "Users can update own material progress"
  on public.user_material_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
