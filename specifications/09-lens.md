# 09 · Lens — Cursor Image Magnifier

Media · Pointer · Advanced estimated complexity

Inspect the fine grain of a photograph through a tracking lens. Intended for product designers and photographers.

Material details • Product close-ups • Art portfolios

## Composition and geometry

A high-resolution sand texture fills the stage. A fine white circular rim encloses a pixel-aligned enlarged view. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 160 px diameter, 2 px rim, 2.2× optical enlargement, small mono inspection hint. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #39322d, #ffffff and #ffffff.

## Default, hover and activation

Hide the lens at rest. Track local pointer coordinates with a short damped follow. Scale the circle from zero to one in 300 ms. Center the duplicate on the same image point as the resting image. Retract on exit or release.

300 ms per transition with 0 ms initial delay. Use Ease Out easing.

## Mobile and accessibility

Capture touch while dragging. Focus starts at center. Arrow keys nudge the lens and Escape dismisses. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#39322d",
  "fg": "#ffffff",
  "accent": "#ffffff",
  "font": 11,
  "weight": 500,
  "duration": 300,
  "delay": 0,
  "ease": "Ease Out",
  "diameter": 160,
  "scale": 2.2,
  "thickness": 2
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — use a smaller inspection area and a hairline. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":234,"weight":500,"font":10,"ease":"Ease Out","scale":1.6,"diameter":128,"thickness":1} over the base.
- **Editorial** — match the grain with a precise white rim.
- **Expressive** — zoom further through an oversized ring. Apply {"bg":"#591c2a","fg":"#ffffff","accent":"#ffef72","duration":348,"weight":680,"font":12,"scale":3,"diameter":210,"thickness":4} over the base.

## Integration estimate

Render a duplicate cover image sized to the original frame and scale around the lens center, compensating for its local offset. Clip with a circular parent. Provide a simulated path on replay. Both responsive images need identical object fit and position. Resize the sampling plane with the frame. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

At 1× verify perfect pixel alignment at center and near the corners across resizes. Re-enter during exit.
