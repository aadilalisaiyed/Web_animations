# 14 · Focus — Interactive Spotlight Cards

Layout · Pointer · Advanced estimated complexity

Illuminate dark cards with a moving edge light and subtle tilt. Intended for teams designing interactive feature showcases.

Feature decks • Services • Studio capabilities

## Composition and geometry

Three charcoal cards each contain a line icon, short title and index. A radial light travels across the surface and a brighter narrow perimeter. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Cards share 90% of the width with 10 px gaps and a 62% stage height. 220 px spotlight radius, 900 px perspective. Inter for primary text at 16px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #101116, #fafaff and #ad94ff.

## Default, hover and activation

Rest flat with a muted edge. Map normalized pointer coordinates to ±6° rotateX and rotateY. Track the glow at the pointer without washing out type. Ease back to neutral in 400 ms. Focus lights the center. Activation selects a card.

400 ms for return with 0 ms initial delay. Use Ease Out easing.

## Mobile and accessibility

Use a tap or horizontal drag for light. Keep all three labels visible by reducing inset and font. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#101116",
  "fg": "#fafaff",
  "accent": "#ad94ff",
  "font": 16,
  "weight": 520,
  "duration": 400,
  "delay": 0,
  "ease": "Ease Out",
  "rotation": 6,
  "radius": 220,
  "intensity": 1,
  "w": 90,
  "h": 62,
  "pad": 14,
  "gap": 10,
  "r": 12
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — limit tilt and perimeter brightness. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":312,"weight":500,"font":14,"ease":"Ease Out","rotation":3,"intensity":0.65,"r":3} over the base.
- **Editorial** — balance a broad highlight and subtle tilt.
- **Expressive** — amplify perspective and the glow. Apply {"bg":"#091c21","fg":"#fafcf3","accent":"#36f2d5","duration":464,"weight":680,"font":17,"rotation":10,"intensity":1.55,"r":18} over the base.

## Integration estimate

Measure the untransformed wrapper. Separate a gradient border from the low-opacity body light. Reset on pointer cancellation and blur. Use a perspective parent and avoid flattening the 3D layer in the Framer wrapper. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Test all corners, fast exits, tab focus and touch selection. Each card must return precisely to zero.
