---
name: "GabaritoLivre — Midnight Azure Hybrid"
description: "A dark-mode hybrid design system pairing GabaritoLivre's original midnight navy and electric azure identity with airy editorial cards and fluid micro-animations."
---

## Overview

GabaritoLivre is an open-source, zero-friction study platform for Brazilian public-exam candidates (FGV 2012–2026). The design system uses **Midnight Azure Hybrid** in **dark mode**: deep midnight-navy surfaces from the original GabaritoLivre brand paired with spacious, rounded editorial cards, pill navigation, and responsive micro-animations.

- **Audience:** Brazilian exam candidates solving questions, simulating full FGV exams, and tracking accuracy across desktop and mobile.
- **Style:** Dark-mode editorial minimalism — deep navy canvas (`#040D1A`), elevated slate-navy cards (`#091526` / `#0F1E33`), hairline borders (`#1E293B`), pill controls, and electric azure accents (`#0066FF` / `#38BDF8`).

## Colors

The palette preserves the original GabaritoLivre midnight navy and electric azure identity while ensuring WCAG AA contrast across all interactive cards and long-form question stems.

- **Primary:** Sky azure (`#38BDF8`) for highlighted headline accents and key links; Electric Cobalt (`#0066FF`) for primary pill CTAs and active navigation states.
- **Secondary:** Cerulean (`#7DD3FC`) for category eyebrows and metric tags.
- **Success / Warning / Error:** Reserved strictly for question feedback (correct, review, incorrect) and accuracy deltas.

```yaml
colors:
  success: "#22C55E"
  on-success: "#052E16"
  success-container: "#14532D"
  on-success-container: "#DCFCE7"
  warning: "#F59E0B"
  on-warning: "#451A03"
  warning-container: "#78350F"
  on-warning-container: "#FEF3C7"
  light:
    primary: "#005CE6"
    on-primary: "#FFFFFF"
    primary-container: "#0066FF"
    on-primary-container: "#FFFFFF"
    secondary: "#0284C7"
    on-secondary: "#131313"
    secondary-container: "#E0F2FE"
    on-secondary-container: "#0C4A6E"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#7F1D1D"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#F8FAFC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    on-surface: "#0F172A"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
  dark:
    primary: "#38BDF8"
    on-primary: "#04162B"
    primary-container: "#0066FF"
    on-primary-container: "#FFFFFF"
    secondary: "#7DD3FC"
    on-secondary: "#04162B"
    secondary-container: "#0C4A6E"
    on-secondary-container: "#E0F2FE"
    error: "#F87171"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#040D1A"
    on-background: "#F1F5F9"
    surface: "#040D1A"
    surface-dim: "#020813"
    surface-bright: "#132642"
    surface-container-lowest: "#020813"
    surface-container-low: "#091526"
    surface-container: "#0F1E33"
    surface-container-high: "#162A45"
    on-surface: "#F1F5F9"
    surface-variant: "#1E293B"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#1E293B"
```

## Typography

**Red Hat Display** brings bold geometric presence to hero headlines and KPI callouts. **Instrument Sans** powers navigation, filter controls, and long-form FGV question stems. **Source Code Pro** formats counters, timers, and question IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses a **Fixed-Max-Width Grid** (`max-w-[1200px]` centered, 12-column grid with `24px` gutters and `32px` page padding) with floating pill navigation. Mobile (`390px`) collapses to a **Fluid Single-Column** layout with `16px` padding and a fixed bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Surfaces step outward from `dark-surface` (`#040D1A`) to `dark-surface-container-low` (`#091526`) and `dark-surface-container` (`#0F1E33`), framed by crisp `1px` `dark-outline-variant` (`#1E293B`) borders. Subtle radial azure washes add depth behind hero sections without heavy drop shadows or glassmorphism blur.

## Shapes

Soft editorial geometry: `rounded-full` (`9999px`) for navigation pills, CTAs, and status chips; `rounded-lg` (`24px`) for hero launcher and filter panels; `rounded-md` (`16px`) for KPI and exam cards; `rounded` (`12px`) for inputs and answer options; `rounded-sm` (`8px`) for option keycaps.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid and expressive: staggered `fadeSlideUp` entrances for hero elements and cards, `highlightSweep` on accented headline spans, `drawLine` SVG path animations for accuracy charts, and `200ms` lift transitions (`transform` and `opacity` only) on interactive cards and pill buttons. All animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direto, claro e encorajador em Português do Brasil, com copy coeso entre seções.
- **Capitalisation:** Sentence case para títulos, botões e abas (`Explorar questões`, `Aplicar filtros`, `Iniciar simulado`).
- **Terminology:** `Questões`, `Provas & Simulados`, `Desempenho`, `Material de Apoio`, `Banca em Foco` e `Salvo neste dispositivo`.
- **Numbers:** Sempre `tabular-nums` para contagens (`58.336`), porcentagens (`83%`) e cronômetros (`02:18:40`).

## Components

- [button](components/button.html) — `button-primary`, `button-secondary`, `button-icon`, `button-with-icon`
- [card](components/card.html) — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- [select](components/select.html) — `select-native`, `select-custom`
- [tabs](components/tabs.html) — `tabs-horizontal`, `tabs-with-icon`
- [typography](components/typography.html) — `typography-display`, `typography-body`, `typography-label`
