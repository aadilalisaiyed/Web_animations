# 05 · Orbit — Rotating Circular Typography

Typography · Hover · Intermediate estimated complexity

Spin a circular text path around an independently moving arrow. Intended for identity designers and independent studios.

Contact seals • Scroll cues • Project links

## Composition and geometry

Set evenly spaced uppercase text around a centered north-east arrow on a lavender field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 82 px baseline radius, 14 px circular type, 64 px arrow, 220 px hit area. Inter for primary text at 14px nominal size and weight 570. Use IBM Plex Mono for technical captions. Map background, ink and accent to #c4b6ed, #251949 and #251949.

## Default, hover and activation

Rotate clockwise continuously through 360° every 16 seconds. Hover ramps speed to double over 400 ms and turns the arrow 45°. Leaving ramps back without resetting angular phase. Activate to reverse direction.

400 ms for speed changes with 0 ms initial delay. Use Linear easing.

## Mobile and accessibility

Scale the entire seal to fit. Tap reverses. Focus mirrors hover. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#c4b6ed",
  "fg": "#251949",
  "accent": "#251949",
  "font": 14,
  "weight": 570,
  "duration": 400,
  "delay": 0,
  "ease": "Linear",
  "period": 16,
  "radius": 82,
  "rotation": 45,
  "wording": "EXPLORE WORK  •  EXPLORE WORK  •  ",
  "boost": 2
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — use a small slow seal. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":312,"weight":500,"font":12,"ease":"Linear","period":24,"radius":72,"boost":1.4} over the base.
- **Editorial** — balance curved lettering with a bold arrow.
- **Expressive** — accelerate rotation and reverse it on hover. Apply {"bg":"#faca43","fg":"#1d2042","accent":"#bf3233","duration":464,"weight":680,"font":15,"period":8,"radius":88,"boost":-2} over the base.

## Integration estimate

Fit a repeated string with SVG textPath, textLength and a unique path id. Accumulate signed elapsed angle. Give the button the full accessible name. Check textPath ids across Framer duplicates and make radius safe for custom strings. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Hover mid-turn and confirm no jump. Resize, reverse and customize the text without a seam.
