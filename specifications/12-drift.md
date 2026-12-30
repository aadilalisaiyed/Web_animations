# 12 · Drift — Infinite Marquee Gallery

Media · Drag · Advanced estimated complexity

Drag a seamless filmstrip or let it drift at a steady pace. Intended for studio and gallery designers.

Client work • Hospitality galleries • Moodboards

## Composition and geometry

Repeat a curated six-photo filmstrip. Optionally mirror motion in a second row. Frame the images with a neutral field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Tiles approximately 36% of frame width, 66% stage height, 24 px gaps including the wrap. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #e6e4df, #1d1d1d and #a47d56.

## Default, hover and activation

Translate left at 45 px/s with linear integration. Hover or focus eases toward 15% speed. Drag applies pointer delta directly. On release resume from the exact offset. Reverse the second row.

350 ms for speed changes with 0 ms initial delay. Use Linear easing.

## Mobile and accessibility

Capture horizontal swipes while preserving vertical scroll. Arrow keys scrub the strip. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#e6e4df",
  "fg": "#1d1d1d",
  "accent": "#a47d56",
  "font": 11,
  "weight": 500,
  "duration": 350,
  "delay": 0,
  "ease": "Linear",
  "velocity": 45,
  "direction": "Left",
  "rows": 1,
  "slow": 0.15,
  "w": 36,
  "h": 66,
  "gap": 24,
  "r": 6
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — use a sparse slower strip. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":10,"ease":"Linear","velocity":26,"gap":30,"r":0} over the base.
- **Editorial** — keep generous even gutters.
- **Expressive** — counter-scroll two tighter rows. Apply {"bg":"#2b1438","fg":"#f581cd","accent":"#fdd06f","duration":406,"weight":680,"font":12,"velocity":70,"gap":10,"rows":2,"r":12} over the base.

## Integration estimate

Use modular translation over one complete run, including its final gap. Duplicate enough items to cover the viewport. Keep drag position independent of frame rate and exclude duplicates from reading order. Keep a stable intrinsic tile width and account for Framer canvas zoom in drag deltas. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Run through two boundaries in both directions and drag across the origin. Confirm equal spacing after resizing.
