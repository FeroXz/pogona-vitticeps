# DESIGN.md — Pogona vitticeps Field Guide

> Grounded in `nexu-io/open-design` (`design-systems/warm-editorial`) and
> `nextlevelbuilder/ui-ux-pro-max-skill` (editorial serif typography & UX guidelines).

## Visual Theme & Atmosphere

A calm, museum-grade digital naturalist monograph — closer to an Audubon / Australian Museum field guide than a SaaS landing page. Generous cream paper whitespace, hairline editorial rules, serif display headlines, italic binomials, and crisp tabular measurements.

## Color Palette & Roles

### Light Mode (Paper)
- **Background (`--bg`):** `#FAF7F2` (warm off-white paper)
- **Surface (`--surface`):** `#FFFDF8` (slightly brighter cream sheet)
- **Surface Warm (`--surface-warm`):** `#F2ECE1` (recessed sand band)
- **Foreground (`--fg`):** `#1C1A17` (warm ink near-black; never `#000`)
- **Muted (`--muted-fg`):** `#6E655E` (warm grey, WCAG AA > 4.5:1 on paper)
- **Border (`--border`):** `#DED5C8` (hairline rule)
- **Accent (`--accent`):** `#C0512F` (terracotta — primary CTA, links, active marker)
- **Secondary (`--forest`):** `#2F5B4F` (spinifex/forest — section markers, recommended, IUCN LC)
- **Caution (`--ochre`):** `#9B6A32` (ochre — thermal notes, moderate severity)

### Dark Mode (Evening Field Notebook)
- **Background (`--bg`):** `#151310`
- **Surface (`--surface`):** `#1E1B17`
- **Surface Warm (`--surface-warm`):** `#26221C`
- **Foreground (`--fg`):** `#F5F0E6`
- **Muted (`--muted-fg`):** `#A89E91`
- **Border (`--border`):** `#363028`
- **Accent (`--accent`):** `#D9704F`
- **Secondary (`--forest`):** `#5D9685`
- **Caution (`--ochre`):** `#CFA064`

## Typography Rules

- **Display / Headings / Species names:** `Newsreader Variable` (editorial optical-size serif, true italic)
- **Body / UI:** `Geist Variable` (crisp neo-grotesque sans)
- **Data / Measurements / Indices:** `JetBrains Mono` with `tabular-nums`
- **Body line-height:** `1.65`, measure capped at `65ch`
- **Display tracking:** `-0.025em` above `40px`

## Restraint Rules

- No gradients on buttons, headings, icons, or cards
- No glassmorphism / heavy blurs (subtle opaque paper header only)
- No colored icon boxes or repeated card grids everywhere — prefer hairline tables, open typography, and editorial dividers
- Single icon stroke weight (`1.5`)
- Minimal, purposeful motion respecting `prefers-reduced-motion`
- Custom natural-history lithograph plates integrated directly onto the paper canvas
