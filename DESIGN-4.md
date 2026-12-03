---
version: alpha
name: Shelf Life
description: >-
  Mobile app that helps Berlin supermarkets sell food before it is wasted.
  Employees photograph produce, confirm its condition and approve discounts;
  customers find those discounts on a map. Premium, calm eco-tech look:
  pastel turquoise ground, a family of greens, a thick gradient ring logo.

colors:
  # Brand palette (fixed by the brand brief)
  primary: "#008F65"            # Emerald — actions, selection, links
  primary-strong: "#007A56"     # Emerald for small text on light surfaces (AA)
  primary-pressed: "#007F59"    # Primary button hover / pressed
  secondary: "#145A32"          # Forest — headings, monogram, dark brand surfaces
  tertiary: "#48B66A"           # Natural green — focus ring, dots, progress
  sage: "#8BC9A0"               # Borders, outlines, inactive stars (never text)
  mint: "#B8E8C9"               # Unselected chips, icon-button fill
  pastel: "#D7F4DF"             # Selected rows, stat tiles, good-status fill
  # Surfaces and neutrals
  surface: "#E8F8F4"            # Pastel turquoise — background of every screen
  surface-card: "#FBFEFD"       # Cards
  surface-card-alt: "#F2FBF7"   # Skeleton base
  surface-raised: "#FFFFFF"     # Inputs, unread notifications, option rows
  map-water: "#DDF2EA"          # Map canvas behind boundaries
  map-land: "#E3F5EC"           # Postcode-area fill
  on-surface: "#123A24"         # Ink — body text
  on-surface-muted: "#4C7A60"   # Secondary text (AA on surface)
  outline: "#C7E6D6"            # Input borders, dividers
  on-primary: "#FFFFFF"
  # Dark surface (camera only)
  surface-dark: "#0E2A1B"
  surface-dark-deep: "#0A1F14"
  on-surface-dark: "#E8F8F4"
  # Semantic — status (text / container)
  status-good: "#16764A"
  status-good-container: "#D7F4DF"
  status-monitor: "#5B7A12"
  status-monitor-container: "#EAF4D4"
  status-review: "#B9771A"
  status-review-container: "#FBEFD9"
  status-immediate: "#B4561A"
  status-immediate-container: "#FBE3CF"
  error: "#A8432E"              # Hold / remove from sale / form errors
  error-container: "#F8E1DA"
  error-outline: "#E7B9AC"
  status-manual: "#4A5C66"
  status-manual-container: "#E9EEF0"
  status-pending: "#8A6410"
  status-pending-container: "#FFF3D6"
  demo: "#7A5A12"               # "Demo" / prototype labels
  demo-container: "#F7EBC9"
  demo-stripe: "#FAF1D7"
  demo-outline: "#D9B867"
  urgent-outline: "#EBC98A"
  # Discount badge scale (darkens as the discount grows)
  discount-1: "#8BC9A0"         # < 10%
  discount-2: "#48B66A"         # 10–19%
  discount-3: "#008F65"         # 20–29%
  discount-4: "#0B7550"         # 30–39%
  discount-5: "#145A32"         # 40%+

typography:
  display-monogram:
    fontFamily: Cormorant Garamond
    fontSize: 104px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  headline-greeting:
    fontFamily: Cormorant Garamond
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.05
  headline-title:
    fontFamily: Cormorant Garamond
    fontSize: 31px
    fontWeight: 600
    lineHeight: 1.1
  headline-wordmark:
    fontFamily: Cormorant Garamond
    fontSize: 23px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  quote:
    fontFamily: Cormorant Garamond
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.3
  number-hero:
    fontFamily: Manrope
    fontSize: 52px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.03em
    fontFeature: '"tnum" 1'
  number-lg:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1
    fontFeature: '"tnum" 1'
  number-md:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: '"tnum" 1'
  title-md:
    fontFamily: Manrope
    fontSize: 17px
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: -0.01em
  label-button:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
  body-md:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  body-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
  label-md:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.3
  caption:
    fontFamily: Manrope
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.45
  label-eyebrow:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.14em
  label-tag:
    fontFamily: Manrope
    fontSize: 10.5px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.08em
  label-wordmark-caps:
    fontFamily: Manrope
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.22em

rounded:
  none: 0px
  xs: 6px        # tags
  sm: 9px        # discount badge
  md: 13px       # small buttons, thumbnails
  input: 14px    # inputs, option rows, toasts, flags
  card: 16px     # cards, list rows, notifications
  lg: 18px       # primary buttons, product cards, tiles, map
  xl: 22px       # question cards, proposal, status panel
  2xl: 24px      # Scan a Product
  3xl: 26px      # loyalty card, bottom sheets
  camera: 28px   # viewfinder, guide frame
  full: 9999px   # chips, pills, icon buttons

spacing:
  base: 4px
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  gutter: 18px
  xl: 22px
  2xl: 28px
  3xl: 32px
  touch-min: 44px
  input-height: 52px
  button-height: 56px
  button-height-sm: 42px
  frame-max: 440px

motion:
  state-change:
    duration: 150ms
    timingFunction: ease
  selection-change:
    duration: 200ms
    timingFunction: ease
  surface-enter:
    duration: 480ms
    timingFunction: cubic-bezier(.22,.8,.24,1)
  surface-exit:
    duration: 480ms
    timingFunction: cubic-bezier(.22,.8,.24,1)
  content-enter:
    duration: 600ms
    timingFunction: cubic-bezier(.2,.8,.2,1)
  sheet-enter:
    duration: 380ms
    timingFunction: cubic-bezier(.2,.8,.2,1)
  sheet-exit:
    duration: 250ms
    timingFunction: ease
  toast-enter:
    duration: 300ms
    timingFunction: ease
  progress-fill:
    duration: 400ms
    timingFunction: ease
  map-focus:
    duration: 550ms
    timingFunction: ease-out
  logo-spin:
    duration: 2600ms
    timingFunction: cubic-bezier(.33,1,.68,1)
  logo-open:
    duration: 1500ms
    timingFunction: cubic-bezier(.65,0,.35,1)
  logo-settle:
    duration: 1150ms
    timingFunction: cubic-bezier(.65,0,.25,1)
  monogram-reveal:
    duration: 1100ms
    timingFunction: cubic-bezier(.2,.8,.2,1)
  choices-reveal:
    duration: 800ms
    delay: 220ms
    timingFunction: cubic-bezier(.2,.8,.2,1)
  scan-beam:
    duration: 1900ms
    timingFunction: ease-in-out
  status-rotate:
    duration: 1100ms
    timingFunction: linear
  skeleton:
    duration: 1200ms
    timingFunction: linear

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-button}"
    rounded: "{rounded.lg}"
    height: 56px
    padding: 22px
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-outline:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-button}"
    rounded: "{rounded.lg}"
    height: 56px
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-button}"
    rounded: "{rounded.lg}"
    height: 56px
  button-warning:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.error}"
    typography: "{typography.label-button}"
    rounded: "{rounded.lg}"
    height: 56px
  button-small:
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    height: 42px
    padding: 14px
  button-icon:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.full}"
    size: 44px
  button-shutter:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 78px
  button-scan-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.2xl}"
    padding: 20px
  link:
    textColor: "{colors.primary-strong}"
    typography: "{typography.label-md}"
  input-field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.input}"
    height: 52px
    padding: 14px
  input-label:
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
  input-error-text:
    textColor: "{colors.error}"
    typography: "{typography.label-md}"
  chip:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: 38px
    padding: 15px
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 38px
  radio-option:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.input}"
    height: 48px
    padding: 14px
  radio-option-selected:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.input}"
  tag-ai-suggests:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.label-tag}"
    rounded: "{rounded.xs}"
  tag-store-approved:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-tag}"
    rounded: "{rounded.xs}"
  tag-demo:
    backgroundColor: "{colors.demo-container}"
    textColor: "{colors.demo}"
    typography: "{typography.label-tag}"
    rounded: "{rounded.xs}"
  status-pill-good:
    backgroundColor: "{colors.status-good-container}"
    textColor: "{colors.status-good}"
    rounded: "{rounded.full}"
  status-pill-monitor:
    backgroundColor: "{colors.status-monitor-container}"
    textColor: "{colors.status-monitor}"
    rounded: "{rounded.full}"
  status-pill-review:
    backgroundColor: "{colors.status-review-container}"
    textColor: "{colors.status-review}"
    rounded: "{rounded.full}"
  status-pill-immediate:
    backgroundColor: "{colors.status-immediate-container}"
    textColor: "{colors.status-immediate}"
    rounded: "{rounded.full}"
  status-pill-hold:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.error}"
    rounded: "{rounded.full}"
  status-pill-manual:
    backgroundColor: "{colors.status-manual-container}"
    textColor: "{colors.status-manual}"
    rounded: "{rounded.full}"
  status-pill-discount-live:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  status-pill-discount-pending:
    backgroundColor: "{colors.status-pending-container}"
    textColor: "{colors.status-pending}"
    rounded: "{rounded.full}"
  badge-discount-1:
    backgroundColor: "{colors.discount-1}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
  badge-discount-2:
    backgroundColor: "{colors.discount-2}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  badge-discount-3:
    backgroundColor: "{colors.discount-3}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  badge-discount-4:
    backgroundColor: "{colors.discount-4}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  badge-discount-5:
    backgroundColor: "{colors.discount-5}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  badge-count:
    backgroundColor: "{colors.status-review}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 18px
  card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
    padding: 16px
  card-product:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.lg}"
  card-question:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.xl}"
    padding: 16px
  card-proposal:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.xl}"
    padding: 16px
  card-loyalty:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.3xl}"
    padding: 22px
  tile-stat:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.card}"
    padding: 12px
  tile-dashboard:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.lg}"
    padding: 14px
  list-item-store:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
    padding: 9px
  list-item-store-selected:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.secondary}"
  list-row-product:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.card}"
    padding: 10px
  list-row-settings:
    textColor: "{colors.secondary}"
    typography: "{typography.label-button}"
    height: 56px
  notification-unread:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
    padding: 12px
  notification-read:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
    padding: 12px
  toast:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.input}"
    padding: 12px
  toast-alert:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.input}"
    padding: 12px
  sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.3xl}"
    padding: 18px
  flag-hold:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.error}"
    rounded: "{rounded.input}"
    padding: 12px
  flag-warning:
    backgroundColor: "{colors.status-review-container}"
    textColor: "#875610"
    rounded: "{rounded.input}"
    padding: 12px
  flag-info:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.input}"
    padding: 12px
  progress-track:
    backgroundColor: "{colors.mint}"
    rounded: "{rounded.full}"
    height: 6px
  progress-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 6px
  map-callout:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.input}"
    padding: 10px
  map-pin:
    backgroundColor: "{colors.primary}"
    width: 30px
    height: 38px
  camera-surface:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark}"
  viewfinder:
    backgroundColor: "{colors.surface-dark-deep}"
    rounded: "{rounded.camera}"
  demo-panel:
    backgroundColor: "{colors.demo-container}"
    textColor: "#6B4E0E"
    rounded: "{rounded.lg}"
    padding: 12px
---

# Shelf Life — Design System

**Version 2.0 · 3 December 2026 · Mobile, portrait.** Written from the shipped prototype (`style.css`, `app.js`). The front matter holds the normative tokens; the sections below explain how to use them. Where the prototype differs from these rules, the difference is listed in [Accessibility](#accessibility) and [Known gaps](#known-gaps-and-roadmap).

**Who reads this:** designers extending the app, engineers porting it to a production stack, and AI design or coding agents generating new screens.

## Contents

1. [Overview](#overview) · 2. [Colors](#colors) · 3. [Typography](#typography) · 4. [Layout & Spacing](#layout--spacing) · 5. [Elevation & Depth](#elevation--depth) · 6. [Shapes](#shapes) · 7. [Motion & Micro-interaction](#motion--micro-interaction) · 8. [Voice & Content Strategy](#voice--content-strategy) · 9. [Components](#components) · 10. [Do's and Don'ts](#dos-and-donts) · 11. [Screens](#screens) · 12. [Product rules](#product-rules) · 13. [Accessibility](#accessibility) · 14. [Known gaps and roadmap](#known-gaps-and-roadmap) · 15. [Appendix](#appendix)

---

## Overview

### What the product does

Shelf Life connects two audiences through one shared inventory:

| | Customer | Employee / Manager |
|---|---|---|
| Goal | Find discounted food near them | Sell produce before it becomes waste |
| Main screen | Berlin map of supermarkets | Dashboard with "Scan a Product" |
| Core loop | Pick store → browse discounts | Photo → AI check → survey → monitor → approve discount |
| Sees | Approved offers only | Full product records, inspections, alerts |

An approved discount written by an employee appears on the customer's page for that same store, and only that store.

### Brand personality

| Is | Is not |
|---|---|
| Calm, premium, precise | Loud, discount-store, "flash sale" |
| Warm and plain-spoken | Corporate or preachy about sustainability |
| Honest about what it knows | Overconfident about AI or freshness |
| Quick to operate | Decorative at the cost of speed |

### Design principles

1. **One identity, end to end.** The turquoise ground (`surface`) never changes between screens, and the gradient ring appears on every screen. The camera is the only dark screen, and only so the photo stands out.
2. **Honest data.** Sample data is always tagged **Demo**. Real employee approvals are tagged **Store-approved**. The AI describes what it sees and never claims a date, shelf life or safety verdict.
3. **People decide, the system suggests.** Every discount needs an employee's approval. Every status shows the rules that produced it.
4. **One primary action per screen.** It uses the emerald fill. Everything else is outline, ghost or link.
5. **Built for busy hands.** Touch targets are at least 44 px. Survey answers auto-advance. Errors scroll to the problem.

### Brand mark

The logo is a **thick donut ring** filled with a continuous green conic gradient, opened into an arch around the **"S.L"** monogram.

```
          ▄▄▄▀▀▀▀▀▀▄▄▄
       ▄▀▀  pastel     ▀▀▄        200° arch, gap at the bottom
     ▄▀  mint      mint   ▀▄      band = 24–26% of the outer radius
    █  sage          sage   █     rounded end caps
   █ natural  S.L   natural █     forest-green ends, pastel crown
   █ emerald      emerald   █
    ▀ forest SHELF LIFE forest▀
```

| Property | Value |
|---|---|
| Gradient stops (conic, symmetric) | `#145A32 → #008F65 → #48B66A → #8BC9A0 → #B8E8C9 → #D7F4DF → #B8E8C9 → #8BC9A0 → #48B66A → #008F65 → #145A32` |
| Gradient rotation at rest | 260° (`BRAND_ROT`) |
| Arch sweep at rest | 200°, centred on 12 o'clock |
| Band thickness | 24% of outer radius (splash) · 26% (mini logo) · 20% (loyalty card) |
| End caps | Circles on the band's centre line, filled with the gradient colour at that angle |
| Monogram | "S.L", Cormorant Garamond 600 (700 in the mini logo), `secondary` |
| Wordmark | "SHELF LIFE", Manrope 600, uppercase, 0.22em tracking |
| Construction | `conic-gradient` background + two intersected masks (radial cuts the hole, conic limits the sweep) |

**Sizes**

| Use | Ring | Monogram |
|---|---|---|
| Splash | min(88vw, 388 px) | 68–104 px |
| Login selection (settled) | ≤ 50% of splash, upper third | scaled with ring |
| Customer dashboard header | 46 px | 15 px |
| Login screens | 46 px | 15 px |
| Employee dashboard | 44 px | 15 px |
| Store, profile, review headers | 38–40 px | 13 px |
| Loyalty card (decoration) | 210 px full ring, 38% opacity, cropped top-right | none |

**Clear space:** at least 25% of the ring's diameter on every side. **Minimum size:** 32 px. Below that, show the wordmark only.

**Don't:** thin the band into a line, recolour it outside the greens, add a drop shadow, or rotate the monogram.

---

## Colors

Shelf Life uses a single light theme. The turquoise background is part of the brand, so there is no dark mode. The camera screen is a deliberate dark exception.

### Brand palette

| Token | Hex | Use | Never use for |
|---|---|---|---|
| `surface` | `#E8F8F4` | Background of every screen and sheet | Text |
| `secondary` (Forest) | `#145A32` | Headings, monogram, prices, dark brand surfaces, toasts | Large flat fills behind long text |
| `primary` (Emerald) | `#008F65` | Primary buttons, selected chips, live badges, links (large) | Small text on light surfaces → use `primary-strong` |
| `tertiary` (Natural) | `#48B66A` | Focus ring, status dots, progress gradient start, guide corners | Text; white text on it (2.6:1) |
| `sage` | `#8BC9A0` | Borders, chip outlines, radio rings, inactive stars, chevrons | Any text (1.75:1 on `surface`) |
| `mint` | `#B8E8C9` | Unselected chips, icon buttons, progress track | Text |
| `pastel` | `#D7F4DF` | Selected rows, stat tiles, "good" status, info flags | — |

### Neutrals

| Token | Hex | Use |
|---|---|---|
| `on-surface` | `#123A24` | Body text |
| `on-surface-muted` | `#4C7A60` | Secondary text, captions, eyebrows, struck-through prices |
| `outline` | `#C7E6D6` | Input borders, dividers, ghost-button border |
| `surface-card` | `#FBFEFD` | Cards and list rows |
| `surface-raised` | `#FFFFFF` | Inputs, option rows, unread notifications |
| `map-water` / `map-land` | `#DDF2EA` / `#E3F5EC` | Map canvas |

**Why `on-surface-muted` instead of sage:** the brief's sage `#8BC9A0` scores 1.75:1 on the background and can't carry text. `#4C7A60` is the same hue, darker, and reaches 4.5:1.

### Semantic colors

Semantic colors mark **state only** and never replace the brand accent.

| State | Text | Container | Where |
|---|---|---|---|
| Good | `#16764A` | `#D7F4DF` | Good Condition pill |
| Monitor | `#5B7A12` | `#EAF4D4` | Monitor Closely pill |
| Review / urgency | `#B9771A` | `#FBEFD9` | Review pill, "Expires in ≤ 3 days", count badge, warning flags (text `#875610`) |
| Immediate | `#B4561A` | `#FBE3CF` | Requires Immediate Inspection pill |
| Hold / error | `#A8432E` | `#F8E1DA` | Hold pill, form errors, hold flags, warning button, Log Out |
| Manual | `#4A5C66` | `#E9EEF0` | Manual Review Required pill |
| Pending | `#8A6410` | `#FFF3D6` | "30% pending" pill |
| Demo | `#7A5A12` | `#F7EBC9` | Demo tags, demo clock panel |

Ordinary discounts are **never red**. Urgency (≤ 3 days left) uses the warm amber outline `#EBC98A` and amber date text.

### Discount badge scale

Badges deepen through the greens as the discount grows, so a bigger saving looks "richer", not more alarming.

| Discount | Token | Fill | Label |
|---|---|---|---|
| 1–9% | `discount-1` | `#8BC9A0` | Forest |
| 10–19% | `discount-2` | `#48B66A` | White ⚠ see Accessibility |
| 20–29% | `discount-3` | `#008F65` | White |
| 30–39% | `discount-4` | `#0B7550` | White |
| 40%+ | `discount-5` | `#145A32` | White |

### Gradients

| Name | Definition | Use |
|---|---|---|
| Brand ring | Conic, stops above | Logo only |
| Loyalty | `linear-gradient(140deg, #145A32 0%, #008F65 55%, #48B66A 100%)` | Loyalty card |
| Scan CTA | `linear-gradient(135deg, #008F65, #145A32)` | Scan a Product button |
| Progress | `linear-gradient(90deg, #48B66A, #008F65)` | Survey progress fill |
| Proposal | `linear-gradient(160deg, #FFFFFF, #EAF8F0)` | Discount proposal card |
| Scan beam | `transparent → rgba(72,182,106,.42) 70% → rgba(184,232,201,.95)` | AI analysis animation |
| Demo stripes | `repeating-linear-gradient(-45deg, #F7EBC9 0 10px, #FAF1D7 10px 20px)` | Demo clock panel |

No other gradients. Never put gradients on text.

### Color ratios

Roughly per screen: **70% turquoise and white surfaces**, **20% forest and ink text**, **≤ 10% emerald and accents**. Semantic colour appears only where something needs attention.

---

## Typography

Two families, loaded from Google Fonts:

| Role | Family | Weights | Fallback |
|---|---|---|---|
| Display | **Cormorant Garamond** | 500, 600, 700, 500 italic | Cormorant, Georgia, "Times New Roman", serif |
| Interface | **Manrope** | 400, 500, 600, 700, 800 | "Segoe UI", system-ui, -apple-system, sans-serif |

**Cormorant** is reserved for brand moments: the monogram, greetings, store and product titles, the wordmark and the loyalty quote. It never appears below 19 px or in controls.

**Manrope** does everything else. Numbers that line up (prices, counts, dates, points) use tabular figures (`"tnum"`).

### Type scale

| Token | Family | Size | Weight | Line height | Tracking | Example |
|---|---|---|---|---|---|---|
| `display-monogram` | Cormorant | 68–104 px (`clamp(68px, 22vw, 104px)`) | 600 | 1 | 0.02em | S.L |
| `headline-greeting` | Cormorant | 34 px | 600 | 1.05 | 0 | Hello, Alex! |
| `headline-title` | Cormorant | 30–31 px | 600 | 1.1 | 0 | EDEKA Bahnhof Friedrichstraße |
| `headline-wordmark` | Cormorant | 23 px | 600 | 1 | 0.02em | Shelf Life |
| `quote` | Cormorant italic | 19 px | 500 | 1.3 | 0 | Every sustainable choice makes a difference. |
| `number-hero` | Manrope | 52 px | 800 | 1 | −0.03em | 1,250 |
| `number-lg` | Manrope | 40 px | 800 | 1 | 0 | 30% (proposal) |
| `number-md` | Manrope | 28 px | 800 | 1.1 | 0 | 12 (dashboard tile) |
| `title-md` | Manrope | 17 px | 800 | 1.3 | −0.01em | My Preferences |
| `label-button` | Manrope | 16 px | 700 | 1.2 | 0.01em | Customer Login |
| `body-lg` | Manrope | 16 px | 400 | 1.45 | 0 | Input text |
| `body-md` | Manrope | 15 px | 400 | 1.45 | 0 | Default body |
| `body-sm` | Manrope | 14 px | 500 | 1.45 | 0 | Subtitles, chips, small buttons |
| `label-md` | Manrope | 13 px | 700 | 1.3 | 0 | Field labels, errors |
| `caption` | Manrope | 12.5 px | 400 | 1.45 | 0 | Notes, sources |
| `label-eyebrow` | Manrope | 11 px | 800 | 1.2 | 0.14em, UPPERCASE | STAFF ACCESS |
| `label-tag` | Manrope | 10.5 px | 800 | 1.2 | 0.08em, UPPERCASE | DEMO |
| `label-wordmark-caps` | Manrope | 13–17 px | 600 | 1 | 0.22em, UPPERCASE | SHELF LIFE |

**Smallest text allowed:** 11 px for uppercase labels and 12 px for running text. The map's 9.5–10.5 px labels are the only exception (district names, list chain names, attribution).

### Rules

- Headings use `text-wrap: balance`.
- Prices: the current price uses `number` styling in `secondary`. The original price is `caption`, `on-surface-muted` and struck through.
- Inputs are always 16 px, so iOS doesn't zoom on focus.
- Keep running text near 65 characters per line. On a phone this happens naturally.

---

## Layout & Spacing

### Frame

| Property | Value |
|---|---|
| Target | Portrait smartphone, 360–440 px wide |
| App frame | Full height, `max-width: 440px`, centred. From 480 px wide, the frame gets a 1 px `outline` ring and a soft shadow. |
| Screen padding | `14px` top, `32px` bottom, `max(18px, safe-area)` left and right |
| Safe areas | Top and bottom insets respected. Fixed or floating elements add their edge's inset. |
| Scrolling | Each screen scrolls vertically on its own. The page never scrolls sideways; only chip rows do. |

### Spacing scale

Base unit 4 px. Use the tokens; avoid one-off values in new work.

| Token | Value | Typical use |
|---|---|---|
| `2xs` | 4 px | Icon-to-label inside tags |
| `xs` | 6 px | Field label to input, list gaps in the store list |
| `sm` | 8 px | Chip gaps, stat-tile gaps, button rows |
| `md` | 12 px | Default stack gap, product-grid gap |
| `lg` | 16 px | Card padding, login buttons gap |
| `gutter` | 18 px | Screen side padding |
| `xl` | 22 px | Space above a section heading |
| `2xl` | 28 px | Splash bottom padding, empty-state padding |
| `3xl` | 32 px | Bottom of every scroll view |

The prototype also uses 10, 14 and 20 px in a few places (tiles gap, card padding, scan CTA). Treat those as legacy; new work should snap to the scale.

### Section rhythm

```
┌──────────────────────────────┐
│ Top bar (48 px min)          │
│ ↕ 8–14 px                    │
│ Greeting block               │
│ ↕ 22 px                      │
│ SECTION HEADING        action│
│ ↕ 10 px                      │
│ Section content (gap 12 px)  │
│ ↕ 22 px                      │
│ SECTION HEADING              │
│ …                            │
│ ↕ 32 px bottom padding       │
└──────────────────────────────┘
```

### Grids used

| Pattern | Columns | Gap | Where |
|---|---|---|---|
| Map split | 33% list · 67% map | 8 px | Customer dashboard; height `clamp(340px, 52vh, 520px)` |
| Product grid | 2 equal | 12 px | Store page |
| Dashboard tiles | 2 × 2 | 10 px | Employee dashboard |
| Impact stats | 3 equal | 8 px | Profile |
| Key–value list | `minmax(0, 42%)` · 1fr | 8 px × 12 px | Assessment, product review, sheets |
| Camera controls | 1fr · auto · 1fr | — | Upload · Shutter · Flash |

### Touch targets

| Element | Minimum |
|---|---|
| Any tappable element | 44 × 44 px |
| Primary / secondary buttons | 56 px tall, full width on forms |
| Small buttons | 42 px tall |
| Chips | 38 px tall, padded tap area ≥ 44 px recommended for v2 |
| Option rows | 48 px tall |
| Stars | 40 × 40 px |
| Shutter | 78 px |

### Z-index layers

| Layer | z-index | Notes |
|---|---|---|
| Screen content | auto | Each screen is its own stacking context (it animates with `transform`) |
| Sticky survey progress | 5 | Inside the survey screen |
| Map overlays (note, callout) | 500 | Contained inside the map |
| Sheet scrim | 50 | Above all screens |
| Bottom sheet | 51 | |
| Toast / product alert | 90 | Always on top |

---

## Elevation & Depth

Depth is soft and green-tinted. Never use grey or black shadows.

| Level | Shadow | Use |
|---|---|---|
| 0 | none | Screen background, ghost buttons, text |
| 1 — Resting | `0 2px 8px rgba(20,90,50,.08)` | Cards, product cards, list rows, tiles, notifications |
| 2 — Floating | `0 6px 22px rgba(20,90,50,.10)` | Map container, map callout, toasts |
| 3 — Sheet | `0 -10px 40px rgba(20,90,50,.20)` | Bottom sheets (shadow casts upward) |
| 4 — Hero | `0 14px 30–34px rgba(0,143,101,.32)` | Loyalty card, Scan a Product |
| Brand glow | `0 8px 20px rgba(0,143,101,.28)` | Primary buttons only |
| Chip glow | `0 4px 12px rgba(0,143,101,.25)` | Selected chips |
| Urgent glow | `0 2px 10px rgba(185,119,26,.14)` | Product cards expiring in ≤ 3 days |
| Photo | `0 18px 40px rgba(20,90,50,.25)` | AI analysis photo |
| Pin | `drop-shadow(0 3px 4px rgba(20,90,50,.35))` | Map pins |

**Borders do part of the work.** Cards carry a 1 px `rgba(184,232,201,.6)` hairline so they read on white as well as on turquoise. Inputs, option rows and chips use 1.5 px borders.

**Scrim:** `rgba(18,58,36,.32)` behind sheets. The camera's guide frame dims outside the frame with `rgba(10,31,20,.28)`.

---

## Shapes

Everything is rounded; nothing is sharp. Larger and more important surfaces get larger radii.

| Token | Radius | Applies to |
|---|---|---|
| `xs` | 6 px | Tags (Demo, Store-approved, AI suggests) |
| `sm` | 9 px | Discount badge, count badge, map list items (12 px in prototype) |
| `md` | 13 px | Small buttons, thumbnails |
| `input` | 14 px | Inputs, option rows, flags, toasts, map callout |
| `card` | 16 px | Cards, list rows, notifications, stat tiles |
| `lg` | 18 px | Primary buttons, product cards, dashboard tiles, map |
| `xl` | 22 px | Survey question cards, proposal card, status panel |
| `2xl` | 24 px | Scan a Product |
| `3xl` | 26 px | Loyalty card, sheet top corners |
| `camera` | 28 px | Viewfinder, guide frame |
| photo | 30 px | AI analysis photo |
| `full` | 9999 px | Chips, pills, icon buttons, shutter, badges, progress bar |

**Image ratios:** product card 4:3, product sheet 16:9, product review 16:10, viewfinder 3:4, analysis photo 1:1, thumbnails 1:1 (58 px).

### Iconography

| Property | Value |
|---|---|
| Style | Outline, rounded caps and joins |
| Grid / stroke | 24 px / 1.9 px |
| Colour | `currentColor` (inherits text colour) |
| Sizes | 20 px in flags · 22 px in icon buttons, settings rows and stat tiles · 30 px in Scan CTA and shutter · 42 px in empty states |
| Set | back, user, settings, edit, camera, upload, flash, bell, check, leaf, coin, box, scale, alert, info, chevron, log out, lock, shield, list, clock, close, retake, star |

Icons never stand alone without a text label or an accessible name. No emoji.

### Category illustrations

When a product has no photo, a flat 64 px illustration fills 48% of the image area on a soft tint.

| Category | Motif | Key colour |
|---|---|---|
| Fruits | Apple with leaf | `#E86A4F` |
| Vegetables | Carrot with tops | `#F08A2E` |
| Dairy | Milk carton | White, `#008F65` band |
| Meat | Cut of meat | `#D9604F` |
| Bakery | Loaf | `#D9A15A` |

These are the only off-palette colours in the system, so that food reads as food. The tints behind them are pale (e.g. `#F6D9D2`, `#F7EDC4`, `#E5F0F5`).

---

## Motion & Micro-interaction

Motion is smooth, short and purposeful. It explains where things go; it never decorates.

### Motion tokens

| Token | Duration | Easing | Use |
|---|---|---|---|
| `state-change` | 150 ms | ease | Button and icon press (scale) |
| `selection-change` | 200 ms | ease | Chip, option, list highlight |
| `surface-enter` / `surface-exit` | 480 ms | `cubic-bezier(.22,.8,.24,1)` | Screen transitions |
| `content-enter` | 600 ms | `cubic-bezier(.2,.8,.2,1)` | Sections rising in |
| `sheet-enter` | 380 ms | `cubic-bezier(.2,.8,.2,1)` | Bottom sheet slides up |
| `sheet-exit` | 250 ms | ease | Bottom sheet slides down |
| `toast-enter` | 300 ms | ease | Toast rises in |
| `progress-fill` | 400 ms | ease | Survey progress |
| `map-focus` | 550 ms | ease-out | Map flies to a store |
| `scan-beam` | 1900 ms, alternate | ease-in-out | AI scan line |
| `skeleton` | 1200 ms, loop | linear | Loading shimmer |

### Screen transitions

| Navigation | New screen | Previous screen |
|---|---|---|
| Forward | Slides in from 100% right, opacity 0.4 → 1 | Moves 28% left, fades out |
| Back | Returns from 28% left | Slides out to 100% right |
| After login | Rises 24 px and fades in | Removed |
| Log out / reset | Fades in | Fades out |

### Entrance choreography

Sections use `rise`: from 14 px down and transparent to resting. Stagger 40–100 ms, max 8 items. Content is always readable at rest; animation never hides content waiting for a trigger.

Customer dashboard order: header → greeting (+100 ms) → preferences (+200–280 ms) → map (+400 ms) → store list (+600 ms).

### Micro-interactions

| Element | Feedback |
|---|---|
| Buttons | Scale to 97.5% on press |
| Icon buttons | Scale to 92% |
| Product cards, Scan CTA | Scale to 98% |
| Shutter | Scale to 90% |
| Chips | Fill and glow animate in 200 ms; a check mark appears |
| Map pin (selected) | Grows to 132%, lifts 4 px, comes to front |
| Survey answer | Next question scrolls into view after 220 ms (questions 1–4) |
| AI status text | Fades in each time it changes |

### Splash sequence (≈ 5 s, then login selection)

| Time | Event |
|---|---|
| 0 – 2.6 s | Full ring, centred, spins clockwise 2 turns + 260°, decelerating (ease-out cubic) |
| 2.6 – 4.1 s | Ring opens from 360° to a 200° arch (ease-in-out cubic). Rounded caps appear. Band never thins. |
| ≈ 3.0 s | "S.L" and "SHELF LIFE" fade in and scale 90% → 100% (900–1100 ms) |
| 4.1 – 4.85 s | Hold |
| 4.85 – 6.0 s | Logo scales to ≤ 50% and moves to the upper third (`logo-settle`) |
| + 0.5 s | Tagline rises in, then **Customer Login**, then **Employee Login** (+220 ms) |

"Skip intro" (top right, 12 px) jumps to the final state. Signed-in users skip the splash entirely. After log out the selection screen appears without replaying the animation.

### AI analysis sequence

Photo in a 1:1 frame with a faint 22 px grid. An emerald beam sweeps top to bottom and back. The status line changes every 1.1 s:

1. Identifying the product...
2. Analyzing visible characteristics...
3. Checking for signs of deterioration...
4. Preparing your freshness assessment...

Minimum duration **3.4 s**, so the moment reads clearly even when the result is faster. On completion the grid and beam disappear and the result card rises in.

### Reduced motion

When the device asks for reduced motion, all animations and transitions drop to near zero, the splash shows its final state immediately, and auto-scroll still works but jumps.

---

## Voice & Content Strategy

### Voice

Plain, warm and direct, like a helpful store colleague. Short sentences. No jargon, no guilt.

| Do | Don't |
|---|---|
| "Expires in 3 days" | "Shelf-life remaining: 72h" |
| "Email or password is incorrect." | "Authentication failed (401)." |
| "Preferences saved" | "Your preferences have been successfully updated!" |
| "No reliable expiry date → follows a manual inspection schedule." | "Date unknown." |
| "Save & Monitor Product" | "Submit" |

### Naming

| Concept | Customer-facing | Staff-facing |
|---|---|---|
| Reduced item | discount, % OFF | discount, proposal |
| Employee-approved offer | Store-approved | Live for customers |
| Product check | — | inspection, freshness review |
| Withdrawal | (disappears) | Remove from sale, Hold |

### Patterns

- **Buttons** say exactly what happens: verb + object. "Approve Discount", "Retake photo".
- **Confirmations** repeat the result: "30% discount approved and live for customers".
- **Errors** say what's wrong and what to do: "This is a customer account. It has no staff permissions. Use Customer Login instead."
- **Empty states** say what will appear and how to add the first item.
- **Dates:** "Tue 3 Dec" (`en-GB`, weekday + day + short month). Relative: "Expires today", "Expires in 1 day", "Expired 2 days ago".
- **Prices:** German formatting, `de-DE` EUR: "1,75 €", always with the unit ("per kg").
- **Points:** "1,250 Points" (`en-GB` grouping).
- **Honesty labels:** sample content always carries **Demo** or **Example figures**. Never present a demo discount as a real promotion.

### AI wording

The AI **observes**; people **assess**.

- Label AI output "AI observation" or "AI suggests", never "AI result" or "AI verdict".
- Always show confidence (high / moderate / low).
- The disclaimer under every result: *"Visual observations only. The photo can't show expiry dates, internal freshness or food safety; the employee survey and printed dates decide those."*
- If the AI is unavailable, say so and generate nothing.

### Notification templates

| Trigger | Title | Body |
|---|---|---|
| Discount suggested | Discount review | Your {product} at {store} are approaching their recorded date. Shelf Life suggests {pct}% off to reduce food waste. |
| Inspection due | Freshness review due | {Product} at {store} is due for its scheduled quality inspection. |
| Use-by passed | Remove from sale | {Product} at {store} passed its use-by date ({date}). It has been put on hold and hidden from customers. |
| Best-before passed | Inspection needed | {Product} at {store} passed its best-before date ({date}). Its discount is paused until you inspect it. |
| Proposal still open next day | Reminder: discount awaiting approval | {Product}: a {pct}% discount proposal is still waiting for your decision. |

Push title is always "Shelf Life — Product Alert". The in-app alert carries a **Review Product** button.

---

## Components

Each entry lists anatomy, sizes and states. Token values are in the front matter.

### Buttons

| Variant | Fill | Text | Border | Use |
|---|---|---|---|---|
| Primary | `primary` + brand glow | white | none | The one main action per screen |
| Outline | `pastel` at 55% | `secondary` | 1.5 px `primary` | Equal-weight alternative (Employee Login, Adjust Discount) |
| Ghost | transparent | `secondary` | 1.5 px `outline` | Secondary actions, demo clock |
| Warning | `error-container` | `error` | 1.5 px `#E7B9AC` | Remove from sale, delete data |
| Small (modifier) | — | 14 px | — | 42 px tall, 13 px radius, 14 px side padding |

**Anatomy:** optional 22 px icon + label, gap 10 px, centred. Height 56 px, radius 18 px, side padding 22 px.

**States**

| State | Treatment |
|---|---|
| Default | As above |
| Hover (pointer) | Primary fill `#007F59` |
| Pressed | Scale 97.5% |
| Focus | 3 px `tertiary` outline, 2 px offset |
| Disabled | 45% opacity, no pointer events |
| Loading | Label changes to the action in progress ("Checking…"), button disabled |

### Icon button

44 px circle, `mint` fill, `secondary` 22 px icon. The **plain** variant has no fill (back arrows). On the camera screen: `rgba(232,248,244,.12)` fill, light icon. A count badge (18 px, amber, white 11 px bold, 2 px `surface` ring) sits at the top right for unread notifications.

### Link

`primary`, 700 weight, underlined with a 3 px offset. Used for "Forgot password?", "Edit Preferences", "All products", "Mark all read".

### Text input

| Part | Spec |
|---|---|
| Label | `label-md`, `secondary`, 6 px above the field |
| Field | 52 px tall, white, 1.5 px `outline` border, 14 px radius, 14 px padding, 16 px text |
| Placeholder | Example value ("name@example.com", "e.g. 2.50") |
| Optional marker | "(optional)" in `caption` after the label |
| Error | `label-md` in `error` below the form, announced to screen readers |

**States:** default · focus (emerald border + 4 px glow `rgba(0,143,101,.14)`) · disabled (browser default dim) · error (message below; v2: also red border).

Variants: **password** (Show/Hide text toggle inside the right edge, 72 px reserved) · **select** (custom forest chevron) · **textarea** (84 px min, vertical resize) · **date** (native picker) · **range** (emerald accent).

### Chip

38 px tall, full radius, 15 px side padding, `body-sm` 700.

| State | Fill | Border | Text | Extra |
|---|---|---|---|---|
| Unselected | `mint` | 1.5 px `sage` | `secondary` | — |
| Selected | `primary` | `primary` | white | "✓" prefix, chip glow |

Wrapping rows for preferences; a horizontally scrolling row (edge-to-edge, hidden scrollbar) for categories and inventory filters. Filter chips can show a count at 75% opacity.

### Radio option row

Full width, 48 px min, white, 1.5 px `outline`, 14 px radius. An 18 px ring on the left (2 px `sage`).

| State | Treatment |
|---|---|
| Unselected | As above |
| Selected | `pastel` fill, `primary` border, ring becomes a 5.5 px `primary` dot |
| AI suggested | "AI suggests" tag on the right (10 px, `pastel` fill, `mint` border). The row is **not** pre-selected. |

Also used as a toggle (multi-select) in sheets and for demo account shortcuts.

### Star rating

Five 40 px stars, 6 px gap. Filled `primary` when selected, `sage` outline when not. Exposed as a radio group.

### Cards

| Card | Spec |
|---|---|
| Basic | `surface-card`, 16 px radius, 16 px padding, level 1, 1 px mint hairline |
| Question | 22 px radius, 16 px padding, 1.5 px hairline; border turns `sage` when answered. Header: "QUESTION n OF 6" eyebrow in `primary`, question 16.5 px 800 `secondary`. |
| Proposal | 22 px radius, white→`#EAF8F0` gradient, 1.5 px `sage` border. Holds the 40 px percentage, new price, struck old price, reason and actions. |
| Status panel | 22 px radius, 18 px padding, filled with the status container colour |
| Loyalty | 26 px radius, 22 px padding, loyalty gradient, white text, hero shadow, decorative ring top-right |

### Product card (customer)

```
┌──────────────────────┐
│[30% OFF]             │  4:3 image or category illustration on tint
│        image         │  badge: 8 px from top-left, 9 px radius, 12.5 px 800
├──────────────────────┤
│ FRUITS · FOR YOU     │  10 px eyebrow, muted
│ Organic Apples       │  14 px 700, forest
│ 1,75 €   2,50 €      │  19 px 800 forest  ·  12.5 px struck muted
│ per kg               │  caption
│ Expires in 3 days ·  │  12 px 700; amber when ≤ 3 days
│ Thu 6 Nov            │
│ [STORE-APPROVED]     │  or [DEMO]
└──────────────────────┘
```

18 px radius, level 1, 1 px hairline. **Urgent** (≤ 3 days): `#EBC98A` border + urgent glow. Pressed: 98%. Two-column grid, 12 px gap. "· For you" is added to the eyebrow when the category matches the customer's preferences.

### Product row (employee)

58 px thumbnail (13 px radius) + name (14.5 px 700) + status pill + discount pill + meta line (11.5 px muted: "Added … · Next review … · Best before …"). 16 px radius, 10 px padding. Example data carries an **Example** tag.

### Status pill

Full radius, 3 × 9 px padding, 11 px 800, a 7 px dot in the text colour, then the label.

`Good Condition` · `Monitor Closely` · `Review for Discount` · `Requires Immediate Inspection` · `Hold — Not Approved for Sale` · `Manual Review Required` · `30% live` · `30% pending`

The **customer status pill** ("Logged in as Customer", role pill) uses `pastel` fill, `mint` border, 12 px 700 and a `tertiary` dot.

### Tags

6 px radius, 3 × 7 px padding, `label-tag`. **Store-approved** (emerald, white) · **Demo** (gold) · **AI suggests** (pastel, emerald) · **Example** / **Example figures** / **Prototype** (gold).

### Dashboard tile

Card with a 3 px coloured top edge. Count in `number-md`, label 12.5 px 700 muted. Tappable: opens the inventory pre-filtered.

| Tile | Top edge |
|---|---|
| Products Monitored | `sage` |
| Expiring Soon | `status-review` |
| Pending Discounts | `tertiary` |
| Active Discounts | `primary` |

### Stat tile (profile)

`pastel` fill, 16 px radius, 12 × 10 px padding: 22 px emerald icon, 18 px 800 value, 11 px muted label.

### Scan a Product (hero CTA)

Full width, 24 px radius, 20 px padding, scan gradient, hero shadow. A 58 px translucent white square (18 px radius) holds a 30 px camera icon. Title 20 px bold; subtitle "Photo → AI check → freshness survey" at 13.5 px, 85% opacity.

### Store list item (map panel)

Chain name (9.5 px uppercase emerald), location (12.5 px 700 forest), district (11 px muted). 12 px radius, 9 px padding, level 1. **Selected:** `pastel` fill, 1.5 px `primary` border, `aria-current`.

### Map

| Layer | Style |
|---|---|
| Canvas | `#DDF2EA` |
| Postcode areas | Fill `#E3F5EC`, 0.8 px white lines |
| Districts | 1.6 px `sage` outline; fills cycle `#D7F4DF` · `#CDEEDB` · `#DDF5E6` · `#C9EBD6` at 35% |
| District labels | 9.5 px 800 uppercase, `rgba(20,90,50,.5)`, centred |
| Pins | 30 × 38 px teardrop, `primary` fill, 2 px white stroke, `pastel` 5 px centre, pin shadow |
| Zoom controls | Top right, 34 px squares, card fill, forest "+"/"−", 12 px radius group |
| Note | Top strip, 10.5 px muted on 88% white, 8 px radius |
| Callout | Bottom, 8 px inset, 97% white, 14 px radius, level 2: name (13.5 px bold), address, hours |
| Attribution | 9 px, bottom right |

Initial view: centre 52.512, 13.405, zoom 12; zoom range 10–17 in 0.5 steps. Map container: 18 px radius, 1 px `mint` border, level 2.

### Bottom sheet

Rises from the bottom over the scrim. `surface` fill, 26 px top radius, max 88% height, scrolls inside. 42 × 5 px `sage` grab handle. Title 20–21 px forest, subtitle `body-sm` muted, content, then a full-width primary button. Tap the scrim to close.

Used for: Food preferences · Account settings · Personal information · Notification settings · Privacy & data · Password reset · Product details · Adjust discount · Reject / inspect again · Update condition · Staff settings.

### Toast and product alert

| | Toast | Product alert |
|---|---|---|
| Position | Top centre, 14 px + safe area | Same, full width minus 32 px |
| Look | `secondary` fill, white 13.5 px 600, 14 px radius | White card, 1.5 px `primary` border |
| Content | One line | "Shelf Life — Product Alert", message, **Review Product** button |
| Duration | 2.6 s | 7 s |
| Role | `status` | `alert` |

### Flags (inline notices)

14 px radius, 12 × 14 px padding, 20 px icon + 13.5 px 600 text.

| Variant | Use |
|---|---|
| Hold (red) | Possible mold, spoilage reported, sale blocked |
| Warning (amber) | Low AI confidence, poor image, approval limit exceeded |
| Info (pastel) | Neutral guidance |

### Progress bar (survey)

Sticky under the header. Label "Question n of 6" (13 px bold forest) + "x/6 answered" (muted, tabular). 6 px track in `mint`; fill is the progress gradient and animates with `progress-fill`.

### Notification row

58 px product thumbnail + title (14 px 800 forest) + body (13 px) + time (11 px muted). **Unread:** white fill, 4 px `primary` left border, "· Unread" after the time. **Read:** card fill, no border.

### Camera controls

Dark screen (`#0E2A1B`). Viewfinder 3:4, 28 px radius, max 58vh. Guide frame inset 14% / 12%, 2.5 px mint border, 28 px radius, `tertiary` corner brackets at top-left and bottom-right, dims the outside. Controls: side buttons (icon button + 11.5 px label) and the **shutter** (78 px emerald circle, 5 px light ring, 6 px emerald halo).

### Demo clock panel

Gold diagonal stripes, 1.5 px dashed `#D9B867` border, 18 px radius. Title "Demo clock · test mode", current demo date, explanation, buttons **+1 day**, **+3 days**, **Reset**, and **Run review check now**. The striping makes it unmistakably test tooling; it must be removed in production.

### Loading, empty and error states

| State | Pattern |
|---|---|
| Loading list | Skeleton blocks (78 px tall, 16 px radius, shimmer `surface-card-alt` → `pastel`) |
| Loading counts | "–" in place of the number |
| Loading map | Map area shows `map-water` until boundaries draw |
| Empty | Centred 42 px `sage` icon, bold forest title, one-line muted explanation of what will appear and how |
| Error (form) | Red message under the form, focus stays |
| Error (save) | Toast: "Couldn't save: {reason}" |
| Error (map library) | Empty state inside the map: "The map library didn't load…", list stays usable |
| Not allowed | Lock icon + "You can only manage products for {store}." |

---

## Do's and Don'ts

| Do | Don't |
|---|---|
| Keep `#E8F8F4` behind every screen and sheet | Introduce white or grey page backgrounds |
| Use one emerald primary button per screen | Put two filled buttons side by side, except Approve / Adjust pairs |
| Use `on-surface-muted` for secondary text | Put sage `#8BC9A0` text on turquoise |
| Use Cormorant for greetings and titles | Use Cormorant in buttons, labels or below 19 px |
| Tag every sample value **Demo** | Show a demo discount as a real promotion |
| Show the rules behind every status | Show a status with no reason |
| Let the employee confirm every AI suggestion | Pre-select an answer because the AI suggested it |
| Keep discounts in greens; urgency in soft amber | Use red for ordinary discounts or "SALE!" styling |
| Use tabular figures for prices and counts | Let price columns jitter |
| Give every icon a label or accessible name | Ship icon-only controls without names |
| Keep the ring thick and green | Thin the ring, recolour it or add effects |
| Hide internal data from customers | Show batch codes, survey answers or inspection notes on customer screens |

---

## Screens

### Navigation map

```
Splash ─► Login selection ─┬─► Customer Login ─► Customer Dashboard ─┬─► Supermarket Details ─► Product sheet
                           │                                         └─► Profile & Loyalty ─► Settings sheets
                           │
                           └─► Employee Login ─► Employee Dashboard ─┬─► Scan ─► AI Analysis ─► Survey ─► Assessment ─┐
                                                                     │                                               │
                                                                     │◄──────────── Save & Monitor ◄─────────────────┘
                                                                     ├─► Notifications ─► Product Review
                                                                     ├─► Inventory (filtered) ─► Product Review
                                                                     └─► Staff settings ─► Log out ─► Login selection
```

- Screens form a stack. Back restores the previous screen exactly, including scroll and map position.
- Scan → Analysis and Analysis → Survey **replace** the current screen, so Back from the survey returns to the dashboard, not to the camera.
- Guards: customer screens need a customer session; staff screens need an employee or manager session. Anyone else goes to login selection.
- Sessions persist: returning users land on their dashboard without the splash.

### Screen inventory

| # | Screen | Audience | Primary action |
|---|---|---|---|
| 1 | Splash | All | — (auto) |
| 2 | Login selection | All | Customer Login |
| 3 | Customer Login | Customer | Log in |
| 4 | Employee Login | Staff | Log in |
| 5 | Customer Dashboard | Customer | Select a supermarket |
| 6 | Supermarket Details & Discounts | Customer | Open a product |
| 7 | Profile & Loyalty | Customer | Submit a survey |
| 8 | Employee Dashboard | Staff | Scan a Product |
| 9 | Camera | Staff | Take photo |
| 10 | AI Analysis | Staff | Continue to Freshness Survey |
| 11 | Product Freshness Check | Staff | Generate Product Assessment |
| 12 | Product Assessment | Staff | Save & Monitor Product |
| 13 | Monitored Inventory | Staff | Open a product |
| 14 | Product Review | Staff | Approve Discount |
| 15 | Notifications | Staff | Open a product |

### 1–2. Splash and login selection

```
┌────────────────────────┐        ┌────────────────────────┐
│             Skip intro │        │                        │
│                        │        │       ╭──────╮         │
│     ╭──────────╮       │        │      ╱  S.L   ╲        │
│    ╱            ╲      │  ───►  │       SHELF LIFE       │
│   │     S.L      │     │        │                        │
│    ╲ SHELF LIFE ╱      │        │ Fresh food, fair       │
│     ╰─        ─╯       │        │ prices, less waste…    │
│                        │        │ ┌────────────────────┐ │
│                        │        │ │ 👤 Customer Login  │ │ primary
│                        │        │ └────────────────────┘ │
│                        │        │ ┌────────────────────┐ │
│                        │        │ │ 🔒 Employee Login  │ │ outline
└────────────────────────┘        └────────────────────────┘
```

Buttons are equal size, 16 px apart, pinned near the bottom with 24 px side and 28 px + safe-area bottom padding. No scrolling on standard phones.

### 3–4. Customer / Employee Login

```
┌────────────────────────┐
│ ←        (S.L)         │
│ WELCOME BACK           │ eyebrow ("STAFF ACCESS" for staff)
│ Customer Login         │ greeting style
│ Sign in to find…       │ body-sm muted
│ Email address          │
│ [name@example.com    ] │
│ Password               │
│ [••••••••       Show ] │
│ error line             │
│ [       Log in       ] │ primary
│    Forgot password?    │ link
│ ┌ Demo accounts  DEMO ┐│ card with tappable rows
└────────────────────────┘
```

| Case | Message |
|---|---|
| Bad email format | Enter a valid email address. |
| Empty password | Enter your password. |
| Wrong credentials | Email or password is incorrect. |
| Customer at Employee Login | This is a customer account. It has no staff permissions. Use Customer Login instead. |
| Staff at Customer Login | This is a staff account. Use Employee Login to reach store tools. |

Forgot password opens a sheet. In the prototype it explains that reset isn't connected.

### 5. Customer Dashboard

```
┌────────────────────────┐
│        Shelf Life   (👤)│ wordmark over 46 px ring; profile top-right
│          (S.L)          │
│ Hello, Alex!           │
│ Welcome back to …      │
│ ● Logged in as Customer│
│ My Preferences      ✎  │
│ (✓Fruits)(✓Veg)(Dairy) │ chips save on tap
│ Edit Preferences       │
│ Supermarkets in Berlin │
│ ┌──────┬─────────────┐ │
│ │EDEKA │  map with   │ │ 33% / 67%
│ │Fried…│  districts, │ │
│ │REWE  │  pins       │ │
│ │Hbf   │ ┌─────────┐ │ │
│ │…     │ │callout  │ │ │
│ └──────┴─┴─────────┴─┘ │
│ Source note (caption)  │
└────────────────────────┘
```

**Select a store** (pin or list): highlight both, fly the map to zoom ≥ 14, show the callout, then open the store page after **0.7 s**. List and pins stay in sync. Tapping the logo scrolls to the top.

States: map library failure shows an inline empty state; the list still works.

### 6. Supermarket Details & Discounts

```
┌────────────────────────┐
│ ←          (S.L) Alex  │
│ EDEKA · MITTE          │ eyebrow
│ EDEKA Bahnhof          │ headline-title
│ Friedrichstraße        │
│ Friedrichstraße 142, … │ address + hours
│ Based on Your Pref… [▾]│ sort menu
│ (All)(Fruits)(Veg)(…)→ │ scrolling category chips
│ STORE-APPROVED … DEMO …│ legend
│ ┌────────┐ ┌────────┐  │
│ │ card   │ │ card   │  │ 2-column grid
│ └────────┘ └────────┘  │
└────────────────────────┘
```

**Sort options:** Recommended for You (default) · Highest Discount · Expiring Soon · Lowest Price.
**Recommended order:** matches preferences → store-approved → larger discount → sooner date.
**Product sheet:** 16:9 image, category + source tag, name (30 px Cormorant), store, price block (28 px), date, availability, description. Demo items add a "Sample product" note.
**Empty:** "No products in this category yet."

### 7. Profile & Loyalty

```
┌────────────────────────┐
│ ←          ⚙  (S.L)    │
│ Hello, Alex!           │
│ Your Shelf Life Profile│
│ ┌────────────────────┐ │
│ │ Your Loyalty Points│ │ loyalty gradient card
│ │ 1,250 Points       │ │ number-hero
│ │ Every sustainable… │ │ quote
│ └────────────────────┘ │
│ ▸ How you earn points  │ expandable
│ Your Impact  EXAMPLE…  │
│ [18][€24.50][4.2 kg]   │ stat tiles
│ Help Us Improve …      │
│ ┌ Survey 1 ──────────┐ │
│ ┌ Survey 2 ★★★★★ ────┐ │
│ ┌ Survey 3 ──────────┐ │
└────────────────────────┘
```

Each survey's submit button reads "Submit · +5 points" and stays disabled until the required answer is chosen. After submitting, the card collapses to a summary with a **Sent** tag. Settings sheet: Personal Information · Food Preferences · Notification Settings · Privacy & Data · Log Out (red).

### 8. Employee Dashboard

```
┌────────────────────────┐
│ (S.L)          (🔔3)(👤)│
│ Hello, Jonas!          │
│ Employee Dashboard ·   │
│ EDEKA Bahnhof Friedr.  │
│ ● Employee · approvals │
│   up to 40%            │
│ ┌────────────────────┐ │
│ │[📷] Scan a Product │ │ hero CTA
│ └────────────────────┘ │
│ ┌─────────┐┌─────────┐ │
│ │12 Monit.││ 3 Expir.│ │ tiles
│ │ 1 Pend. ││ 2 Active│ │
│ └─────────┘└─────────┘ │
│ ┌ Demo clock ░░░░░░░ ┐ │ striped test panel
│ Push alert permission  │
│ Recently scanned  All →│
│ [row] [row] [row]      │ up to 6
└────────────────────────┘
```

Empty: "No products monitored yet — Tap “Scan a Product” to photograph your first batch."

### 9. Camera

```
┌────────────────────────┐ dark
│ ←              (S.L)   │
│ Take a photo of the    │ 22 px 800
│ product                │
│ Place the fruit or …   │ 13.5 px mint
│ ┌────────────────────┐ │
│ │ ┌─╮            │   │ │ 3:4 viewfinder
│ │ │  guide frame   │ │ │
│ │ │            ╰─┘ │ │
│ └────────────────────┘ │
│  [⇪]      (◉)     [⚡] │ Upload · Shutter · Flash
│ Upload           Flash │
└────────────────────────┘
```

After capture: **Retake · ✓ Use photo · Upload**. If live preview isn't available, the viewfinder reads "Live preview isn't available here. Tap the green button to open your phone's camera, or upload a photo." Flash is disabled without a live camera.

### 10. AI Analysis

Photo with scanning animation → result card:

| Field | Values |
|---|---|
| Product identified | name or "Not identified" |
| Category | Fruits · Vegetables · Dairy · Meat · Bakery · Other |
| Visible appearance | short colour description |
| Bruising / Discoloration / Surface damage | none · minor · moderate · severe · unclear |
| Possible mold | "Yes — flagged" / "None visible" |
| Image quality | good · fair · poor + note |
| Confidence pill | high (green) · moderate (amber) · low (red) |

Flags below the card: mold or unsafe → red; low confidence or unidentified → amber "confirm in Question 1"; poor image → amber "consider retaking". Actions: **Continue to Freshness Survey** (primary) · **Retake photo** (ghost). No AI → a plain card titled "AI analysis unavailable" and nothing guessed.

### 11. Product Freshness Check

Header: 76 px photo, "AI identified" eyebrow, name, subtitle. Sticky progress. Six question cards stacked vertically:

| # | Question | Input |
|---|---|---|
| 1 | What product are you assessing? | Confirm AI name · searchable product list · category select · optional batch reference |
| 2 | How would you describe the product's visible condition? | 5 options; AI suggestion tagged |
| 3 | How does the product feel when inspected? | 5 options; note that firmness depends on the product |
| 4 | Have you noticed any unusual smell or signs of spoilage? | 5 options; red flag for strong/serious |
| 5 | What date information is available for this product? | 5 options + date picker (disabled for "No reliable date") |
| 6 | How has the product been stored? | 5 options + optional °C + temperature-excursion toggle |

Answers save as you go. **Generate Product Assessment** validates; if something is missing it scrolls to the first gap and explains ("Please answer Question 3 before generating the assessment.").

### 12. Product Assessment

Status panel (tinted) → summary list (AI observation vs employee answers) → **Why this status** (rules that fired) → **Confirm product record** form (photo, name, quantity + unit, batch, original price, date, storage, next inspection) → **Save & Monitor Product**. On save: toast "{Product} saved and now monitored", return to the dashboard, run a review check.

Validation: name, quantity > 0, price > 0, and a date unless "No reliable date" was chosen.

### 13. Monitored Inventory

Scrolling filter chips with counts: All Products · Good Condition · Review Soon · Discount Recommended · Active Discount · Hold / Remove From Sale. Product rows sorted by next review date. Empty: "No products in this group."

### 14. Product Review

```
┌────────────────────────┐
│ ←  Product Review (S.L)│
│ ┌────────────────────┐ │ 16:10 photo
│ Apples   [Review pill] │
│ EDEKA Bahnhof Fried…   │
│ ┌ details (kv list) ─┐ │
│ ┌ Live for customers ┐ │ when active, + Withdraw
│ ┌ AI SUGGESTED DISCOUNT — PENDING EMPLOYEE APPROVAL
│ │ 30%   New price 1,75 € ~~2,50 €~~
│ │ Reason: 3 days before the recorded best-before date…
│ │ [✓ Approve Discount] [Adjust Discount]
│ │ [Reject / Inspect Again]
│ └────────────────────┘ │
│ Inspection             │
│ [✎ Update condition]   │
│ [Remove from sale]     │ warning
│ History (timeline)     │
└────────────────────────┘
```

| Situation | Proposal card shows |
|---|---|
| Eligible | Percentage, prices, reason, three actions |
| Above the user's limit | Amber flag "{pct}% is above your approval limit of {max}%." Approve disabled; Adjust still works |
| Hold / immediate / use-by reached | Red flag with the reason; no actions |
| Not eligible | One-line reason, e.g. "No reliable expiry date and no condition issue. Keep inspecting on schedule." |

**Adjust** sheet: live percentage (40 px), new price, slider 1 %–limit, "Approve this discount". **Reject** sheet: inspect again in 1, 2 or 3 days + optional note. **Update condition** sheet: questions 2–4 again + note; status recalculates.

### 15. Notifications

List, newest first. "Mark all read" in the header. Tapping marks the item read and opens Product Review. Empty: "No alerts yet — Shelf Life alerts you when a monitored product reaches its review date or a discount is suggested."

---

## Product rules

These rules drive what the screens show. All values are **demo defaults, configurable per supermarket**. They don't establish food safety or legal sale eligibility.

### Discount schedule

| Days before the recorded date | Suggested discount |
|---|---|
| 14+ | 2% |
| 10–13 | 5% |
| 7–9 | 10% |
| 4–6 | 20% |
| 2–3 | 30% |
| 1 | 40% |
| 0 or past | none (use-by: withdraw · best-before: inspect) |

| Setting | Default |
|---|---|
| Review window (alerts fire inside it) | 7 days, so staff mostly see 10–40% proposals |
| No-date default | 20%, only after an inspection finds visible imperfections |
| Approval limit | Employee 40% · Manager 60% |
| Inspection interval | Good 3 days · Monitor 2 · Review 1 · Manual 1 · Hold / Immediate same day |
| Time zone | Europe/Berlin |

### Freshness status

Rules are checked together; the **most serious** status wins: Hold > Immediate > Review > Manual > Monitor > Good.

| Status | Triggered by |
|---|---|
| Hold — Not Approved for Sale | Possible mold/spoilage reported · visible mold, leaking or serious signs · use-by date passed |
| Requires Immediate Inspection | Strong unpleasant smell · AI flagged possible mold · poor condition · very soft texture · best-before date passed |
| Review for Discount | Inside the review window · fair condition · noticeably soft |
| Manual Review Required | No reliable date **and** texture and smell not assessed |
| Monitor Closely | Slightly unusual smell · slightly soft · storage inconsistent or unknown · temperature excursion |
| Good Condition | None of the above |

**Next inspection** = today + the status interval, brought forward to the start of the review window if that comes sooner.

### Monitoring

A review check runs when staff open the app, every 60 s while it's open, when the demo clock moves, and on "Run review check now". It may:

- create a **pending proposal** when a higher discount becomes appropriate (and none is pending or paused by a rejection);
- put a product on **hold** and hide its offer when its use-by date passes;
- switch to **immediate inspection** and pause the offer when its best-before date passes;
- send the notifications listed in [Voice & Content Strategy](#notification-templates).

Each alert is created **once** per product, type and date. A rejection pauses proposals until the chosen re-inspection date.

### Permissions

| Action | Customer | Employee | Manager |
|---|---|---|---|
| Browse stores and approved offers | ✓ | — | — |
| Edit own preferences, surveys | ✓ | — | — |
| Scan, survey, save products | — | Own store | Own store |
| Approve / adjust discounts | — | Up to 40% | Up to 60% |
| Withdraw / hold / clear products | — | Own store | Own store |
| See survey answers, batch codes, inspection notes | ✗ | ✓ | ✓ |

### What customers see

Approving a discount writes a separate customer-facing **offer** containing only: name, category, photo, unit, original price, percentage, new price, date type, date and quantity. It is shown **only on that store's page**, and disappears when withdrawn, put on hold, or past its date.

### Loyalty

| Action | Points | Status |
|---|---|---|
| Feedback survey | +5, once per survey | Live |
| Eligible discounted purchase | +10 | Needs till integration |
| Sustainability milestone (10 products saved) | +20 | Needs purchase data |

---

## Accessibility

Target: **WCAG 2.2 AA**.

### Contrast audit (measured)

| Foreground | Background | Ratio | Result |
|---|---|---|---|
| Ink `#123A24` | Surface `#E8F8F4` | 11.6:1 | ✅ |
| Forest `#145A32` | Surface | 7.6:1 | ✅ |
| Muted `#4C7A60` | Surface | 4.5:1 | ✅ (just) |
| Muted | Card `#FBFEFD` | 4.9:1 | ✅ |
| Forest | Mint `#B8E8C9` | 6.1:1 | ✅ |
| White | Forest | 8.3:1 | ✅ |
| Good / Hold / Manual / Pending / Demo pills | their containers | 4.8–6.0:1 | ✅ |
| Light text on camera `#0E2A1B` | — | 11.3–14.0:1 | ✅ |
| White | Emerald `#008F65` | **4.1:1** | ⚠ fails for text under 18.7 px bold (button labels are 16 px) |
| Emerald | Surface | **3.8:1** | ⚠ fails for links and small emerald text |
| Monitor `#5B7A12` | `#EAF4D4` | **4.3:1** | ⚠ |
| Immediate `#B4561A` | `#FBE3CF` | **4.0:1** | ⚠ |
| Review `#B9771A` | `#FBEFD9` | **3.2:1** | ❌ |
| Amber date `#B9771A` | Card | **3.6:1** | ❌ |
| White | Natural badge `#48B66A` | **2.6:1** | ❌ |
| White | Amber count badge `#B9771A` | **3.7:1** | ⚠ |
| Sage `#8BC9A0` | Surface | 1.75:1 | Decorative only — never text |

### Recommended fixes (v2.1)

These keep the look and pass AA. Swap the values; the components don't change.

| Use | Current | Proposed |
|---|---|---|
| Links, small emerald text, "AI suggests" | `#008F65` | `primary-strong` `#007A56` (4.9:1 on surface) |
| Primary button fill | `#008F65` | `#00855E` (4.7:1 with white) — or keep and raise labels to 19 px bold |
| Review text, amber dates, count badge | `#B9771A` | `#A06717` (≥ 4.6:1) |
| Immediate text | `#B4561A` | `#A24D17` (4.7:1) |
| Monitor text | `#5B7A12` | `#567311` (4.8:1) |
| 10–19% badge | `#48B66A` + white | `#34834C` + white (4.7:1), or keep fill with forest text |

### Other requirements

- **Focus:** every control shows a 3 px `tertiary` ring, 2 px offset.
- **Names:** icon-only buttons have `aria-label`s; toggles use `aria-pressed`; the selected store uses `aria-current`; stars are a radio group.
- **Announcements:** form errors use `role="alert"`; toasts use `role="status"`; product alerts use `role="alert"`; the AI status line is `aria-live`.
- **Sheets** are `role="dialog"` with `aria-modal`. v2: trap focus inside and return it on close.
- **Colour is never alone:** pills carry text, urgent cards say "Expires in n days", selected chips add a check mark.
- **Text size:** inputs 16 px; nothing interactive below 13 px.
- **Motion:** reduced-motion is honoured everywhere.
- **Language:** v2 should set `lang="en"` and offer German, since the product is Berlin-only.

---

## Known gaps and roadmap

| Area | Prototype today | Needed for production |
|---|---|---|
| Sign-in | Demo accounts in code | Real auth, server-side role checks |
| Map | District and postcode boundaries; no street layer | Licensed tile layer (streets, labels) styled to the palette |
| Store data | 10 verified stores from berlin.de | Live store directory |
| Customer catalogue | Seeded demo products | Store inventory feeds |
| Monitoring | Runs while staff use the app | Scheduled server job + push service |
| Push | Browser notifications when allowed; in-app fallback | Native push |
| Data privacy | Prototype data readable by everyone with access | Customer data private per account |
| Demo clock | Visible on the employee dashboard | Remove, or hide behind a test flag |
| Contrast | Issues listed above | Apply the v2.1 fixes |
| Language | English only | German + English |
| Tap targets | Chips 38 px | Pad chip tap areas to 44 px |
| Dark mode | None (by design) | Decide; if added, keep the turquoise identity in a deep-green variant |

---

## Appendix

### A. Verified store locations

Source: berlin.de, "Supermarkets open on Sundays" (addresses and coordinates from each store page).

| Store | Address | District | Lat, Lon |
|---|---|---|---|
| EDEKA Bahnhof Friedrichstraße | Friedrichstraße 142, 10117 | Mitte | 52.5206, 13.3876 |
| REWE Berlin Hauptbahnhof | Europaplatz 1, 10559 | Moabit | 52.5252, 13.3684 |
| Denns BioMarkt Hauptbahnhof | Europaplatz 1, 10557 | Moabit | 52.5257, 13.3685 |
| REWE Ostbahnhof | Am Ostbahnhof 9, 10243 | Friedrichshain | 52.5104, 13.4361 |
| PENNY Ostbahnhof | Am Ostbahnhof 9, 10243 | Friedrichshain | 52.5096, 13.4346 |
| Denns BioMarkt Ostkreuz | Sonntagstraße 37, 10245 | Friedrichshain | 52.5040, 13.4689 |
| EDEKA Bahnhof Lichtenberg | Weitlingstraße 22, 10317 | Lichtenberg | 52.5092, 13.4971 |
| EDEKA Bahnhof Südkreuz | Hildegard-Knef-Platz 1, 10829 | Schöneberg | 52.4767, 13.3655 |
| Denns BioMarkt Zoologischer Garten | Jebensstraße 3, 10623 | Charlottenburg | 52.5078, 13.3319 |
| Go Asia Potsdamer Platz | Potsdamer Platz, 10785 | Tiergarten | 52.5089, 13.3772 |

Map boundaries: Berliner Morgenpost "Berlin-Geodaten" (districts CC BY, postcodes public domain).

### B. Demo accounts

| Role | Name | Store |
|---|---|---|
| Customer | Alex Berger, Mira Yilmaz | — |
| Employee (40% limit) | Jonas Krüger | EDEKA Bahnhof Friedrichstraße |
| Manager (60% limit) | Lena Hoffmann | REWE Berlin Hauptbahnhof |

### C. CSS variable mapping

| Token | CSS variable in `style.css` |
|---|---|
| `surface` | `--bg` |
| `secondary` | `--forest` |
| `primary` | `--emerald` |
| `tertiary` | `--natural` |
| `sage` / `mint` / `pastel` | `--sage` / `--mint` / `--pastel` |
| `on-surface` / `on-surface-muted` | `--ink` / `--muted` |
| `outline` | `--line` |
| `surface-card` / `surface-card-alt` | `--card` / `--card2` |
| `status-review` / `-container` | `--warm` / `--warm-bg` |
| `error` / `error-container` | `--hold` / `--hold-bg` |
| Level 1 / Level 2 shadow | `--shadow-s` / `--shadow` |
| `rounded.card` / `rounded.md` | `--r-m` / `--r-s` |
| Display / UI font | `--f-display` / `--f-ui` |

### D. Changelog

| Version | Date | Changes |
|---|---|---|
| 2.0 | 3 Dec 2026 | Rewritten in the DESIGN.md token format. Added full token set (colours, type, radii, spacing, motion, components), brand-mark rules, component states, wireframes for all 15 screens, notification templates, permissions, z-index layers, measured contrast audit with fixes, store appendix, CSS mapping. Corrected the status precedence (Manual ranks above Monitor). |
| 1.0 | 28 Oct 2026 | First specification. |
