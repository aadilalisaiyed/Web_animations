# 02 · Pull — Magnetic Button

Buttons · Hover · Intermediate estimated complexity

Draw a call to action toward the pointer with independent text and arrow motion. Intended for designers working on conversion-focused pages.

Contact links • Project launches • Booking actions

## Composition and geometry

A vivid vermilion pill with white type and an up-right arrow. Fine copper contour waves sweep across opposite corners of a nearly black field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 182 × 60 px, 26 px horizontal padding, 18 px gap and 20 px arrow. Inter for primary text at 16px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #100e0e, #ffffff and #ff5028.

## Default, hover and activation

Rest at center. Within 120 px of center ease toward the pointer up to 20 px. Displace the label another 8 px and arrow 12 px at full pull. On exit spring all three back to zero. Press contracts to 94% and activation briefly confirms with a check.

500 ms for return with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint.

## Mobile and accessibility

Simulate attraction on touch down. Use a native button with visible keyboard focus and activation feedback. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#100e0e",
  "fg": "#ffffff",
  "accent": "#ff5028",
  "font": 16,
  "weight": 520,
  "duration": 500,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "distance": 20,
  "attraction": 120,
  "textTravel": 8,
  "w": 182,
  "h": 60,
  "pad": 26,
  "gap": 18,
  "r": 32
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — shorten reach and square off the corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":390,"weight":500,"font":14,"ease":"Ease Out","distance":11,"attraction":90,"textTravel":4,"r":9} over the base.
- **Editorial** — use warm contour lines and nested motion.
- **Expressive** — amplify arrow travel and pull range. Apply {"bg":"#220e31","fg":"#180727","accent":"#e3ff49","duration":580,"weight":680,"font":17,"distance":34,"attraction":165,"textTravel":12,"damping":10} over the base.

## Integration estimate

Measure the stationary wrapper, never the moving target. Damp successive pointer samples and keep just one return tween. Dispatch onAction on activation. Keep the pointer field inside the host frame. An outer overflow clip can cut off the moving CTA. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Trace a circle through the field, click, leave rapidly and confirm a stable centered return.
