---
name: Gunnar Hollander CV
description: The Swiss Monograph, a warm archival editorial CV system.
colors:
  ground: "oklch(97.2% 0.011 80)"
  surface: "oklch(99.3% 0.004 80)"
  tint: "oklch(94.2% 0.014 76)"
  ink: "oklch(19.5% 0.010 65)"
  muted: "oklch(44.5% 0.015 68)"
  rule: "oklch(86.5% 0.013 74)"
  accent: "oklch(47% 0.19 29)"
  accent-hover: "oklch(41.5% 0.185 29)"
  accent-text: "oklch(44% 0.18 29)"
  accent-soft: "oklch(94.5% 0.036 34)"
typography:
  display:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "clamp(2.5rem, 6.5vw, 4.25rem)"
    fontWeight: 520
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "30px"
    fontWeight: 540
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  subhead:
    fontFamily: "'Instrument Sans Variable', sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Instrument Sans Variable', sans-serif"
    fontSize: "18px"
    fontWeight: 650
    lineHeight: 1.35
  body:
    fontFamily: "'Instrument Sans Variable', sans-serif"
    fontSize: "16px"
    fontWeight: 420
    lineHeight: 1.6
  label:
    fontFamily: "'Instrument Sans Variable', sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "'Instrument Sans Variable', sans-serif"
    fontSize: "12px"
    fontWeight: 650
    lineHeight: 1.4
rounded:
  mark: "2px"
  badge: "4px"
  token: "6px"
  control: "8px"
  sheet: "12px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  masthead:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sheet}"
    padding: "44px"
---

# Design System: Gunnar Hollander CV

## Overview

**Creative North Star: "The Swiss Monograph"**

The system pairs Swiss editorial typographic discipline with warm archival paper surfaces. `Newsreader Variable` gives the masthead and section headings editorial authority, while `Instrument Sans Variable` handles dense career scanning, tabular dates, and interactive controls. Swiss Vermilion is reserved strictly for primary actions, active markers, and disclosure affordances.

Instead of wrapping every role in repetitive rounded boxes, experience and education use crisp architectural hairline rows separated by tonal rules. A proportional interactive career ribbon (2012 to Present) summarizes employer tenures at a glance and connects directly to the full chronological ledger.

## Colors

- **Warm Paper** (`{colors.ground}`): Page field and sticky header.
- **Vellum** (`{colors.surface}`): Masthead, timeline sheet, and skill tokens.
- **Stone Tint** (`{colors.tint}`): Right-hand profile dossier inset and inactive timeline segments.
- **Espresso Ink** (`{colors.ink}`): Primary headings, body copy, and focus outlines.
- **Warm Slate** (`{colors.muted}`): Dates, locations, durations, and supporting summaries.
- **Hairline Rule** (`{colors.rule}`): Section and record dividers.
- **Swiss Vermilion** (`{colors.accent}` / `{colors.accent-text}`): Primary email button, active Sanitas segment, disclosure triggers, and scroll-progress indicator.

## Typography

- **Display & Headline**: `Newsreader Variable` (self-hosted), used for the candidate name and major section headings (`Experience`, `Technologies`, `Education`, `Career span`).
- **UI & Body**: `Instrument Sans Variable` (self-hosted), used for roles, summaries, responsibilities, tabular dates, skill tokens, and navigation.

## Layout & Print

A centered 1180 px shell uses 16 px gutters on mobile and 32 px gutters from 768 px upward. Experience rows align into a 3-column grid (date/duration, role/company/disclosures, current status) on tablet and desktop. Printing strips navigation, interactive timeline controls, and chrome, expands all responsibility disclosures, and formats the full CV cleanly for A4 paper.
