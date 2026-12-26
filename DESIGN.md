---
name: Gunnar Hollander CV
description: Spatial Swiss Instrument, a warm archival editorial CV with live WebGL2 Swisstopo contours, View Transitions theme morphing, and a Cmd+K command palette.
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
  dark-ground: "oklch(15% 0.008 65)"
  dark-surface: "oklch(19% 0.009 65)"
  dark-tint: "oklch(22.5% 0.011 65)"
  dark-ink: "oklch(93.5% 0.008 75)"
  dark-muted: "oklch(72% 0.012 72)"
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
  3xl: "56px"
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
    padding: "32px 36px"
---

# Design System: Gunnar Hollander CV

## Overview

**Creative North Star: "Spatial Swiss Instrument"**

This system builds on Swiss editorial typographic discipline (`Newsreader Variable` + `Instrument Sans Variable`) with live browser-native instrumentation: a WebGL2 Swisstopo Zürich contour relief behind the masthead, circular View Transitions morphing between Daylight Paper and Obsidian Studio themes, scroll-driven chronology compass, and a `⌘K` command palette.

## Themes & Colors

- **Daylight Paper (Default)**: Warm Paper ground (`{colors.ground}`), Vellum sheets (`{colors.surface}`), Stone Tint dossier (`{colors.tint}`), Espresso Ink (`{colors.ink}`), and Swiss Vermilion actions (`{colors.accent}`).
- **Obsidian Studio (Dark)**: Warm Obsidian ground (`{colors.dark-ground}`), Slate sheets (`{colors.dark-surface}`), Stone Dark dossier (`{colors.dark-tint}`), Archival Ink (`{colors.dark-ink}`), and Swiss Vermilion actions.

## Print

Printing always forces Daylight Paper ink on white paper, hides interactive controls (theme toggle, command palette, timeline, contour canvas), expands all responsibility disclosures, and formats the complete 9-role CV for A4 paper.
