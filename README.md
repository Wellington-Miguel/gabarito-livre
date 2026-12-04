# Gabarito Livre — Plataforma Open Source de Estudo para Concursos

Aplicação Full-Stack construída em **Next.js (App Router) + TypeScript (`strict: true`) + Tailwind CSS + Recharts + Supabase** conectada à base consolidada da **FGV** (**1.499 provas reais**, **58.336 questões únicas deduplicadas**, **61 disciplinas canônicas** e **5.511 imagens recortadas em 200 DPI** servidas via CDN **jsDelivr**).

## Como Executar Localmente

1. Configure sua chave pública do Supabase no arquivo `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://wxbtsbsfwkzggnvfnega.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_SUA_CHAVE_PUBLICA_AQUI
   ```
   *(Você também pode colar a `sb_publishable_...` diretamente no modal **Conectar Chave** na barra superior do app).*

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Acesse `http://localhost:3000`.

## Módulos do MVP

- **Home Hero (Noma / Dark Glass Design System)**: Métricas consolidadas, launcher rápido de baterias, dock circular de vidro e prévia da curva de precisão `#0086FF`.
- **Explorador de Questões (`/questoes`)**: Filtros combináveis por banca, 61 disciplinas canônicas, módulo, ano (`2012–2026`), UF (`BR` + 27 estados), escolaridade, cargo, palavra-chave no enunciado, status do aluno, Conforto de Leitura e moldura limpa para figuras PNG.
- **Catálogo & Simulado Real (`/provas` e `/provas/[id]`)**: Catálogo das 1.499 provas reais e simulado na ordem oficial (`1..N`) com cronômetro, grade lateral de navegação rápida e relatório final por disciplina.
- **Dashboard de Desempenho (`/desempenho`)**: Cards de vidro, sequência de estudo, atividade recente, gráfico de área `#0086FF` (`7D`, `30D`, `6M`, `1A`, `Tudo`) e domínio por disciplina.
- **Biblioteca de Materiais de Apoio (`/materiais` e `/materiais/[slug]`)**: Base teórica aberta cobrindo todas as **61 disciplinas canônicas** com Resumos 80/20, **Mapas Mentais Interativos** (exportáveis em `.SVG`), **Vade Mecum & Normas Grifadas** por incidência, **Gerador de Apostilas em PDF (A4)** e catálogo de repositórios públicos oficiais (STF, STJ, Planalto, ENAP, CERT.br, BVS/SUS).
- **Banca em Foco (`/bancas` e `/bancas/fgv`)**: Engenharia reversa da banca com **Dossiê & Bibliografia de Referência**, sondador de incidência em tempo real nas 58k questões, Radar Policial 80/20, Fluxogramas, Dicionário FGVês, Duelo A vs. B e Flashcards SRS — tudo conectado ao `/materiais`.
- **Pipeline de Extração & API (`/api/materiais` + `scripts/ingest-materials-and-laws.mjs`)**: Scripts CLI (`npm run extract:laws` e `npm run ingest:materials`) para extrair legislação em domínio público, minerar incidência real no banco e popular `study_materials`, `law_articles` e `banca_references` no Supabase.
- **Acesso Híbrido (`/login`)**: Visitantes salvam respostas em `localStorage` via `AnswerRepository`; ao fazer login/cadastro (E-mail/Senha ou Google OAuth), todo o histórico local pendente é sincronizado automaticamente via RPC `public.submit_answer`.
