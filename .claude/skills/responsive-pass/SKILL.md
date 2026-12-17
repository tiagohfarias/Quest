---
name: responsive-pass
description: "Verify a page works at every viewport width and fix what breaks. Use after building or changing any page, and as part of `polish-pass`. A page that only works at the width it was designed at is broken for most of its visitors."
---

# Responsive Pass: Check Every Breakpoint

Verify a page works at every viewport width and fix what breaks. Use after building or changing any page, and as part of `polish-pass`. **A page that only works at the width it was designed at is broken for most of its visitors.**

## Phase 1: Identify the surface

The page(s) the user just edited or asked about; otherwise files modified this session; if unclear, ask. Read the HTML and CSS, list the breakpoints actually defined, and note the target viewports from the brief.

## Phase 2: Check at each width

Render (browser/preview tool, or a verifier subagent if available) at **320, 375, 768, 1024, 1280, 1440, 1920px**. If you can't render, review the CSS statically and say so in the summary. Report every issue with severity and confidence.

1. **Overflow.** No horizontal scroll at any width. Usual culprits: fixed widths, long words/URLs (`overflow-wrap: anywhere`), images without `max-width: 100%`, `100vw` elements, negative margins, wide tables.
2. **Navigation.** Desktop nav fits without wrapping; below the breakpoint, the menu button appears and the drawer opens, closes (button, Escape, link click), traps focus, and locks body scroll.
3. **Priority on mobile.** The headline and primary CTA are visible in the first mobile viewport (~375×667). No decorative image pushes them below the fold. Reordering is deliberate.
4. **Layout transitions.** Grids collapse at sensible points; no awkward in-between states (e.g., 3 cards squeezed at 800px, or one orphan card on its own row). Use `auto-fit`/`minmax` or explicit breakpoints where content breaks.
5. **Type.** Display sizes scale with `clamp()` and don't overflow or break into one word per line on mobile; body is ≥16px on mobile; line length ≤ ~75ch on wide screens.
6. **Spacing.** Section and container padding scale down on mobile (no 128px gaps on a phone) and up on large screens; content doesn't touch the screen edges.
7. **Images and media.** `aspect-ratio` or width/height reserved; art direction for crops that lose the subject on mobile (`<picture>`, `object-position`); videos/embeds responsive.
8. **Touch.** Targets ≥44×44px with ≥8px between them; hover-only content has a tap equivalent; no hover effects that stick on touch.
9. **Large screens.** At 1920px, content is contained (`max-width`), backgrounds extend full-bleed where intended, nothing stretches absurdly.
10. **Forms and tables.** Inputs full-width on mobile with correct `type`/`inputmode`; tables stack or scroll inside a labeled container.

## Phase 3: Fix and summarize

Fix every issue using the file's tokens and breakpoints (add a breakpoint only where content actually breaks). Re-render the affected widths. Summarize: issues found per width, fixes applied, anything not verifiable without a real device.
