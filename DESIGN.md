---
name: Gunnar Hollander CV
description: Zürich Monolith, a full-viewport 3D WebGL2 Alpine topographic CV with Obsidian Monolith default theme, View Transitions morphing to Daylight Alabaster, sticky Living Year Odometer, and Cmd+K command palette.
colors:
  ground: "oklch(12.5% 0.008 60)"
  surface: "oklch(16.5% 0.009 62)"
  tint: "oklch(20.5% 0.011 64)"
  ink: "oklch(94.5% 0.008 78)"
  muted: "oklch(72.5% 0.012 72)"
  rule: "oklch(27% 0.010 65)"
  accent: "oklch(50% 0.205 29)"
  accent-hover: "oklch(44.5% 0.195 29)"
  accent-text: "oklch(72% 0.175 31)"
  accent-soft: "oklch(24.5% 0.055 29)"
  light-ground: "oklch(97.2% 0.011 80)"
  light-surface: "oklch(99.3% 0.004 80)"
  light-tint: "oklch(94.2% 0.014 76)"
  light-ink: "oklch(19.5% 0.010 65)"
  light-muted: "oklch(44.5% 0.015 68)"
typography:
  display:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "clamp(3.25rem, 9.5vw, 7rem)"
    fontWeight: 450
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  odometer:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "clamp(4.5rem, 6vw, 5.75rem)"
    fontWeight: 450
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  manifesto:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)"
    fontWeight: 430
    lineHeight: 1.28
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Newsreader Variable', Georgia, serif"
    fontSize: "32px"
    fontWeight: 500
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
    fontFamily: "'JetBrains Mono Variable', monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  full: "999px"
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
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
---

# Design System: Gunnar Hollander CV ("Zürich Monolith")

## Overview

**Creative North Star: "Zürich Monolith"**

Built as a static Astro 7.5 site, Zürich Monolith pairs a full-viewport 3D WebGL2 Swiss Alpine topographic horizon with Newsreader optical-italic display typography, Instrument Sans body hierarchy, and JetBrains Mono cartographic telemetry. It defaults to Obsidian Monolith and morphs via circular View Transitions into Daylight Alabaster.

## Key Instruments

- **3D Alpine Horizon (`topo-shader.ts`)**: Ridged multi-octave fBm terrain with `fwidth`-antialiased isolines, receding survey gridlines, spring-damped pointer parallax, and elevation scanner pulse.
- **Sticky Living Year Odometer**: Syncs scroll position across the 9 career chapters (`2026` down to `2012`) alongside a vertical employer Altimeter index.
- **The Arsenal**: Full-width AI-native engineering spotlight above a 3-column CSS `:has()`-focused technical stack.
- **`⌘K` Command Palette**: Native `<dialog>` quick-jump and action launcher.
