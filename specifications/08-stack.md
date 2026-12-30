# 08 · Stack — Sticky Stacking Cards

Layout · Scroll · Advanced estimated complexity

Layer four illustrated stories with scroll-linked depth. Intended for storytelling teams and portfolio designers.

Project histories • Services • Travel journals

## Composition and geometry

Four numbered project cards combine a landscape, short heading and sentence inside a dedicated scrollport. Leave the top edges of earlier cards visible. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Cards 84% wide and 64% high with a 24 px top step and 0.04 scale reduction per level. Instrument Serif for display text at 28px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #c5c7bb, #262c24 and #fff9ee.

## Default, hover and activation

First card rests in view. Scroll one viewport for each incoming card to rise from below. Shrink earlier layers by 4% per subsequent level while preserving a 24 px reveal. Reverse continuously on upward scroll. Hover is passive. Replay drives the same scroll positions.

950 ms per card in replay with 0 ms initial delay. Use Ease In Out easing.

## Mobile and accessibility

Reduce the vertical step as space tightens. Native touch scroll drives progress. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#c5c7bb",
  "fg": "#262c24",
  "accent": "#fff9ee",
  "font": 28,
  "weight": 400,
  "duration": 950,
  "delay": 0,
  "ease": "Ease In Out",
  "reduction": 0.04,
  "offset": 24,
  "w": 84,
  "h": 64,
  "pad": 16,
  "r": 12
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — tighten the stack and reduce depth. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#ffffff","duration":741,"weight":500,"font":24,"ease":"Ease Out","reduction":0.02,"offset":15,"r":3} over the base.
- **Editorial** — combine folio labels and generous steps.
- **Expressive** — deepen perspective and speed up replay. Apply {"bg":"#5149da","fg":"#1a1643","accent":"#f8e5a1","duration":650,"weight":680,"font":30,"reduction":0.075,"offset":31,"r":22} over the base.

## Integration estimate

Use a sticky stage within a four-viewport runway. Convert scrollTop into fractional card indices. Never trap page scroll at a boundary. Provide direct keyboard navigation. A nested Framer scroll frame needs a fixed height. Map to page progress for an embedded full-page version. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Reach each layer by touch and keyboard. Check all four edges at the end and continuous manual takeover during replay.
