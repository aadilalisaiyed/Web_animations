# Build Drift — Infinite Marquee Gallery

Create an independently reusable React component named Drift for studio and gallery designers. Drag a seamless filmstrip or let it drift at a steady pace. Typical placements include client work, hospitality galleries, moodboards. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Repeat a curated six-photo filmstrip. Optionally mirror motion in a second row. Frame the images with a neutral field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Tiles approximately 36% of frame width, 66% stage height, 24 px gaps including the wrap. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #e6e4df, #1d1d1d and #a47d56. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Translate left at 45 px/s with linear integration. Hover or focus eases toward 15% speed. Drag applies pointer delta directly. On release resume from the exact offset. Reverse the second row. 350 ms for speed changes with 0 ms initial delay. Use Linear easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use modular translation over one complete run, including its final gap. Duplicate enough items to cover the viewport. Keep drag position independent of frame rate and exclude duplicates from reading order. Capture horizontal swipes while preserving vertical scroll. Arrow keys scrub the strip. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — use a sparse slower strip. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":10,"ease":"Linear","velocity":26,"gap":30,"r":0} over the base.
- **Editorial** — keep generous even gutters.
- **Expressive** — counter-scroll two tighter rows. Apply {"bg":"#2b1438","fg":"#f581cd","accent":"#fdd06f","duration":406,"weight":680,"font":12,"velocity":70,"gap":10,"rows":2,"r":12} over the base.

## Verification

Run through two boundaries in both directions and drag across the origin. Confirm equal spacing after resizing. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Keep a stable intrinsic tile width and account for Framer canvas zoom in drag deltas. Document the Framer conversion path as an estimate.
