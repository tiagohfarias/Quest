---
name: make-tweakable
description: "Add a floating control panel to a finished design that lets the user adjust selected aspects live — colors, fonts, spacing, copy, layout variants, feature flags. Use this when the user wants to \"play with options,\" \"see different versions,\" or compare visual choices. One file, many variants — no v1.html / v2.html / v3.html scatter."
---

# Make Tweakable: Add In-Design Tweak Controls

Add a floating control panel to a finished design that lets the user adjust selected aspects live — colors, fonts, spacing, copy, layout variants, feature flags. Use this when the user wants to "play with options," "see different versions," or compare visual choices. **One file, many variants** — no v1.html / v2.html / v3.html scatter.

## Phase 1: Identify what should be tweakable

Confirm with the user — or propose and check — which aspects to expose: color (primary, accent, background tone), typography (family, base size, scale ratio), density (tight / normal / loose), layout variant, component variants (filled/ghost buttons, card treatment), copy (headline, subhead, CTA text), feature flags (show/hide sections).

**Keep the tweak surface small** — 3–8 controls. A few meaningful axes to explore, not a Figma clone. If the user didn't ask for tweaks but the design has obvious axes of variation, add 1–2 by default to surface interesting possibilities.

## Phase 2: Design the tweak panel

The panel lives inside the prototype, floating (typically bottom-right), semi-transparent with a subtle border, titled **"Tweaks"**, opened by a small toggle button (or the `T` key). Use the right control per value type: color picker for colors; dropdown or button group for fonts and variants; slider with sensible min/max for numbers; toggle for booleans; text input for copy. Keep controls compact — a narrow stacked column beats a sprawling panel.

## Phase 3: Wire up the live updates

Use CSS custom properties for visual tokens so everything referencing them updates:

```js
document.documentElement.style.setProperty('--tweak-primary', newColor);
```

For non-CSS values (copy, layout variants, feature flags), use JS state with re-render or DOM manipulation.

## Phase 4: Persist values

Keep defaults in one JSON object near the top of the inline `<script>`, so the user (or a developer) can edit them in one place:

```js
const TWEAK_DEFAULTS = {
  "primaryColor": "#2F5BEA",
  "fontSize": 16,
  "dark": false
};
const tweaks = { ...TWEAK_DEFAULTS, ...JSON.parse(localStorage.getItem('tweaks') || '{}') };
```

On each change, update the UI and save: `localStorage.setItem('tweaks', JSON.stringify(tweaks))`. Wrap storage access in `try/catch` — some embeds block it. Add a **Reset** button that clears storage and restores the defaults, and a **Copy values** button that copies the current JSON, so the user can hand the chosen values back to you or to a developer.

*Optional:* if your host environment provides its own edit-mode/tweak protocol (e.g., postMessage events and markers it rewrites on disk), implement that protocol instead of the localStorage version — follow the host's documentation exactly.

## Phase 5: Hide the controls when off

With Tweaks toggled off, only the small toggle button remains (or nothing, if a keyboard shortcut is used). The panel must never cover content by default, and must not appear in screenshots meant for review — the design should read as a finished page.

## Phase 6: Keep it out of production

Mark the panel's markup, CSS, and JS with clear comments (`<!-- TWEAKS: remove for production -->`) so the developer handoff can strip it in one pass.

## Phase 7: Verify and summarize

In a browser: toggle the panel on/off; check it is usable at mobile width; change each tweak and confirm it updates live; reload and confirm values persist; check the design reads as a finished artifact with the panel off.

Summarize: tweaks exposed and their value types, defaults, tweaks considered but excluded (and why), whether the set covers the user's exploration axes.
