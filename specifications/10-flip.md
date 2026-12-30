# 10 · Flip — Rolling Text Button

Buttons · Hover · Intermediate estimated complexity

Roll each letter through a clipped window as the arrow turns. Intended for designers building expressive calls to action.

Contact links • Case study CTAs • Forms

## Composition and geometry

A tightly set button with an arrow and two vertical copies of CTA text separated by a full line box. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 210 × 62 px target, 18 px type, 1.4 em clipping window, 16 px gap. Inter for primary text at 18px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #edb8cd, #fff8f0 and #261724.

## Default, hover and activation

Rest on View work. Roll letters up by one line on hover or focus. Bring See more from below in matching slots. Offset starts by 25 ms, turn the arrow 45° concurrently, reverse on exit. Activation locks or releases the alternate label.

450 ms per transition with 0 ms initial delay. Use Ease In Out easing.

## Mobile and accessibility

Tap locks the result until the next tap. Keep enough line height for descenders. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#edb8cd",
  "fg": "#fff8f0",
  "accent": "#261724",
  "font": 18,
  "weight": 520,
  "duration": 450,
  "delay": 0,
  "ease": "Ease In Out",
  "stagger": 25,
  "rotation": 45,
  "w": 210,
  "h": 62,
  "pad": 24,
  "gap": 16,
  "r": 31
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — reduce stagger and use nearly square corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":351,"weight":500,"font":16,"ease":"Ease Out","stagger":10,"rotation":25,"r":7} over the base.
- **Editorial** — time the roll with a diagonal arrow.
- **Expressive** — extend the cascade and turn the arrow farther. Apply {"bg":"#223ab8","fg":"#1a2354","accent":"#e9ff46","duration":522,"weight":680,"font":19,"stagger":38,"rotation":90,"r":18} over the base.

## Integration estimate

Give every pair a stable slot. Move a shared strip within each slot. Split grapheme clusters and exclude visual copies from screen readers. Use one accessible button name. Measure the longer pair per slot if custom copy is exposed. Avoid clipping transformed text in component frames. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Test rapid reversal, keyboard activation and touch. No letters may overlap adjacent slots.
