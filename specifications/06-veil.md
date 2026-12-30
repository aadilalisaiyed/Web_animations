# 06 · Veil — Curtain Image Reveal

Media · Scroll · Intermediate estimated complexity

Pull back a solid curtain as a photograph settles into frame. Intended for art directors and photographers.

Product reveals • Photography portfolios • Feature stories

## Composition and geometry

A full-bleed botanical study behind an opaque oxblood curtain. A fine mono series marker stays legible at the lower edge. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 100% cover, 3:2 preferred, 22 px inset and 11 px caption. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #1e100e, #ffffff and #641827.

## Default, hover and activation

On viewport entry hold the mask for 150 ms. Retract from 100% coverage to zero in the selected direction while the image scales from 1.18 to 1. Hover remains quiet. Activation replays.

1100 ms per transition with 150 ms initial delay. Use cubic-bezier(0.77, 0, 0.175, 1).

## Mobile and accessibility

Maintain a center crop. Tap restarts the reveal, with a manual-only trigger available. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#1e100e",
  "fg": "#ffffff",
  "accent": "#641827",
  "font": 11,
  "weight": 500,
  "duration": 1100,
  "delay": 150,
  "ease": "Custom",
  "scale": 1.18,
  "direction": "Up",
  "trigger": "Scroll",
  "curve": [
    0.77,
    0,
    0.175,
    1
  ],
  "pad": 22
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — use a low-zoom left wipe. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":858,"weight":500,"font":10,"ease":"Ease Out","scale":1.05,"direction":"Left"} over the base.
- **Editorial** — stage a measured upward curtain.
- **Expressive** — sweep in from the side with deeper zoom. Apply {"bg":"#651213","fg":"#ffebb7","accent":"#ed4527","duration":1276,"weight":680,"font":12,"scale":1.36,"direction":"Right"} over the base.

## Integration estimate

Use a translated mask with overflow hidden. Cover all four directions and observe visibility. Place descriptive alt text on the photograph. Expose a responsive image and direction enum. Avoid transform seams at fractional frame dimensions. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Verify every direction starts covered, finishes flush, and replays while already in view.
