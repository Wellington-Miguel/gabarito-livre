-- ============================================================================
-- Gabarito Livre — Sincronização Gratuita e Ultra-Compacta do "Banca em foco"
-- Armazena todo o progresso SRS, flashcards pessoais, fluxogramas e sprints
-- em um único registro JSONB (~2-15 KB) por (user_id, banca_slug).
-- Cabem +40.000 alunos ativos gratuitamente dentro do Free Tier (500 MB) do Supabase!
-- ============================================================================

create table if not exists public.user_banca_study (
  user_id uuid not null references auth.users(id) on delete cascade,
  banca_slug text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, banca_slug)
);

alter table public.user_banca_study enable row level security;

drop policy if exists "Users can read own banca study" on public.user_banca_study;
create policy "Users can read own banca study"
  on public.user_banca_study
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can upsert own banca study" on public.user_banca_study;
create policy "Users can upsert own banca study"
  on public.user_banca_study
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own banca study" on public.user_banca_study;
create policy "Users can update own banca study"
  on public.user_banca_study
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
