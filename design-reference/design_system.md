---
name: "آکادمی نوین — Persian LMS Design System"
description: "Editorial, structured Persian (RTL) Learning Management System built on deep navy, jade green, warm white, and pale green alternating sections with Vazirmatn typography."
---

## Overview

آکادمی نوین (Novin Academy) is a modern Persian (RTL) Learning Management System designed to feel authoritative, calm, and structured. It pairs deep academic navy (`#263B50`) and grounded jade (`#3F8878`) with breathable warm white (`#F7F8F6`) and pale green (`#E9EFED`) section bands, keeping white course cards crisp and scannable.

- **Directionality:** Strict `dir="rtl"` and `lang="fa"` across all screens, with Persian digits (`۰-۹`) and Jalali dates.
- **Visual Style:** Clean modern editorial LMS with 12-column 1200px grid discipline, alternating section backgrounds (warm white, pale green, navy), one clear purpose and one main action per section, and restrained matte gold (`#D9A65A`) reserved exclusively for tiny highlights (ratings, featured badges).

## Colors

The palette preserves the exact approved brand colors alongside accessible semantic roles for text and interactive controls:

- **Navy (`#263B50`):** Hero bands, footer, and primary dark anchors.
- **Jade (`#3F8878`):** Brand accent, active states, links, and primary actions (paired with `#2C6B5D` when white text requires >= 4.5:1 contrast).
- **Warm White (`#F7F8F6`) & Pale Green (`#E9EFED`):** Alternating full-width section backgrounds.
- **Matte Gold (`#D9A65A`):** Tiny highlights only (star icons, featured path accent).
- **Text (`#303A40`), Secondary (`#7A8589`), Borders (`#E5E9E7`), White Cards (`#FFFFFF`).**

```yaml
colors:
  navy: "#263B50"
  jade: "#3F8878"
  jade-deep: "#2C6B5D"
  warm-white: "#F7F8F6"
  pale-green: "#E9EFED"
  matte-gold: "#D9A65A"
  text-primary: "#303A40"
  text-secondary: "#7A8589"
  border-subtle: "#E5E9E7"
  card-white: "#FFFFFF"
  jade-tint: "#E3F0EC"
  gold-tint: "#FAF2E4"
  light:
    primary: "#263B50"
    on-primary: "#FFFFFF"
    secondary: "#2C6B5D"
    on-secondary: "#FFFFFF"
    surface: "#F7F8F6"
    on-surface: "#303A40"
    surface-container: "#FFFFFF"
    surface-container-low: "#E9EFED"
    on-surface-variant: "#5A6569"
    outline: "#E5E9E7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
```

## Typography

All headings, body text, and UI labels use **Vazirmatn** (hosted on Google Fonts) for crisp Persian rendering, balanced letterforms, and native Persian numeral support (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Vazirmatn"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 56px
  display-lg-mobile:
    fontFamily: "Vazirmatn"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 40px
  headline-lg:
    fontFamily: "Vazirmatn"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
  headline-md:
    fontFamily: "Vazirmatn"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 36px
  headline-sm:
    fontFamily: "Vazirmatn"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 30px
  title-lg:
    fontFamily: "Vazirmatn"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
  title-md:
    fontFamily: "Vazirmatn"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 26px
  body-lg:
    fontFamily: "Vazirmatn"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
  label-lg:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Vazirmatn"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
  label-sm:
    fontFamily: "Vazirmatn"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing

The public site uses a centered **1200px max-width** container on a **12-column grid** with a strict **8px spacing scale**. Public sections are separated by **96px** vertical padding on desktop (48px on mobile), while internal cards and filter panels use **24px** (`gutter-lg`) and **16px** (`gutter-md`) spacing. Never place two identical section backgrounds or layouts back-to-back.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on alternating tonal section bands (warm white `#F7F8F6`, pale green `#E9EFED`, navy `#263B50`) and crisp `1px` borders (`#E5E9E7`) on pure white cards (`#FFFFFF`). Cards use minimal ambient shadow at rest and a subtle elevation lift on hover.

## Shapes

Cards and panels use clean `12px` (`md`) or `16px` (`lg`) corners; buttons and inputs use `8px` (`DEFAULT`); category chips and status pills use `9999px` (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated—hover previews on course cards, bookmark toggles, and bottom-sheet filter drawers animate `transform`, `opacity`, and `color` smoothly without layout shift.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Clear, encouraging, and academic yet accessible in natural Persian.
- **Formatting:** All numbers, prices (تومان), session counts, and ratings use Persian digits (`۱۲`, `۱,۸۵۰,۰۰۰ تومان`, `۴.۸`). Dates use the Jalali calendar (`آذر ۱۴۰۵`, `۱۴۰۵/۰۹/۱۸`).
- **Action Labels:** Direct verb phrases (`مشاهده دوره`, `ثبت‌نام در دوره`, `پاک کردن فیلترها`, `درخواست مشاوره رایگان`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
