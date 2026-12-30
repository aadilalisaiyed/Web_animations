# 01 · Flow — Liquid Gooey Navigation

Navigation · Click · Advanced estimated complexity

Switch tabs with a liquid indicator that stretches and snaps into place. Intended for product designers building compact navigation.

Portfolio sections • App dock • Mobile tab bar

## Composition and geometry

A five-stop floating ivory dock on a cloudscape. Pair Home, Explore, Layers, Saved and Profile icons with a dark moving capsule. Show the current label beside its icon. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 340 × 64 px, 7 px inset, inactive icons 20 px, active stop twice the inactive width, full rounding. Inter for primary text at 14px nominal size and weight 550. Use IBM Plex Mono for technical captions. Map background, ink and accent to #ffffff, #18222b and #192632.

## Default, hover and activation

Start on Home. Hover highlights an icon. On click or arrow key, expand the destination slot while contracting the origin. Translate two dark seeds between their measured centers, delaying the tail by 23% of the duration. Bridge the gap with a thinning oval. Pull the tail into the lead and settle to one capsule. Stretch in proportion to the number of stops crossed. Keep icons and text outside the SVG filter.

650 ms per transition with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint.

## Mobile and accessibility

Shrink the dock and hide the selected word below 300 px, retaining all five accessible names. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#ffffff",
  "fg": "#18222b",
  "accent": "#192632",
  "font": 14,
  "weight": 550,
  "duration": 650,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "blur": 10,
  "intensity": 1,
  "w": 340,
  "h": 64,
  "pad": 7,
  "r": 32
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — reduce the connecting stretch. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":507,"weight":500,"font":12,"ease":"Ease Out","intensity":0.5,"blur":6,"r":16} over the base.
- **Editorial** — show a softly shadowed dock against clouds.
- **Expressive** — increase elasticity and bridge length. Apply {"bg":"#ddedff","fg":"#140f39","accent":"#5039ec","duration":754,"weight":680,"font":15,"intensity":1.6,"blur":12,"damping":11} over the base.

## Integration estimate

Use a unique SVG filter id per instance. Apply Gaussian blur and alpha contrast to the solids only. Restart from the displayed coordinates on interruption. Expose the active stop through aria-pressed. Check filter bounds in nested clipped frames and map onSelect to a Framer event. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Test both directions, adjacent and end-to-end jumps. There must be one resting pill and no blurred labels.
