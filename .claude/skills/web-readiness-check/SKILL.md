---
name: web-readiness-check
description: "Check that a page is production-shaped before handoff: metadata, structure, performance hygiene, and no fake content left behind. Use before handing a design to developers or publishing, and as part of `polish-pass`. A beautiful page that ships lorem ipsum, a 4MB hero image, and no title tag is not done."
---

# Web Readiness Check: Ready for Developers and Search Engines

Check that a page is production-shaped before handoff: metadata, structure, performance hygiene, and no fake content left behind. Use before handing a design to developers or publishing, and as part of `polish-pass`. **A beautiful page that ships lorem ipsum, a 4MB hero image, and no title tag is not done.**

## Phase 1: Identify the surface

Every page in the deliverable. Read the HTML, CSS, and any JS; note the target stack from the brief.

## Phase 2: Review

Report every issue with severity and confidence.

### Metadata and SEO basics
- `<html lang>` set correctly; `<meta charset>`; viewport meta (without `user-scalable=no`).
- Unique `<title>` (≈50–60 chars) and `<meta name="description">` (≈140–160 chars) per page, written for the page's content.
- Open Graph basics (`og:title`, `og:description`, `og:image`) if the page will be shared.
- Favicon referenced (placeholder acceptable if flagged).

### Structure
- Exactly one `<h1>` per page, describing the page; headings don't skip levels; headings aren't used just for size.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`; a skip link if the nav is long.
- Navigation and CTAs that go somewhere are `<a href>`; actions are `<button>`.
- Images have meaningful `alt` (or `alt=""` if decorative).

### Performance hygiene
- Images: sized for their display, `loading="lazy"` below the fold, hero image not lazy, `width`/`height` or `aspect-ratio` set (no layout shift).
- Fonts: ≤2 families, only used weights, `font-display: swap`, fallback stack declared; preconnect for external font hosts.
- No heavy library for a small effect; animations only on `transform`/`opacity`; no layout-thrashing scroll handlers.
- CSS/JS organized so a developer can split them out (tokens first, components grouped).

### Content honesty
- No lorem ipsum, invented testimonials, fake logos, or unsourced numbers presented as real. Placeholders are visibly labeled and listed.
- All links have a real destination or are marked `TODO`; no `href="#"` left silently.
- Legal/utility needs from the brief present (privacy policy link, cookie notice, contact info).

### Handoff
- Review-only tools (viewport switcher, tweak panel) clearly marked for removal.
- Tokens and components named consistently; matches the target stack.
- A short `HANDOFF.md` (or comment block) lists: pages, shared components, tokens, breakpoints, placeholders to replace, integrations to wire (forms, WhatsApp, analytics).

## Phase 3: Fix and summarize

Fix what's in the design's scope directly (metadata, structure, attributes, placeholder labels). List what needs real assets or decisions from the user. Summarize: issues by category, fixes applied, open items for the user or developers.
