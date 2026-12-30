# Build Flip — Rolling Text Button

Create an independently reusable React component named Flip for designers building expressive calls to action. Roll each letter through a clipped window as the arrow turns. Typical placements include contact links, case study ctas, forms. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A tightly set button with an arrow and two vertical copies of CTA text separated by a full line box. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 210 × 62 px target, 18 px type, 1.4 em clipping window, 16 px gap. Inter for primary text at 18px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #edb8cd, #fff8f0 and #261724. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rest on View work. Roll letters up by one line on hover or focus. Bring See more from below in matching slots. Offset starts by 25 ms, turn the arrow 45° concurrently, reverse on exit. Activation locks or releases the alternate label. 450 ms per transition with 0 ms initial delay. Use Ease In Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Give every pair a stable slot. Move a shared strip within each slot. Split grapheme clusters and exclude visual copies from screen readers. Use one accessible button name. Tap locks the result until the next tap. Keep enough line height for descenders. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — reduce stagger and use nearly square corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":351,"weight":500,"font":16,"ease":"Ease Out","stagger":10,"rotation":25,"r":7} over the base.
- **Editorial** — time the roll with a diagonal arrow.
- **Expressive** — extend the cascade and turn the arrow farther. Apply {"bg":"#223ab8","fg":"#1a2354","accent":"#e9ff46","duration":522,"weight":680,"font":19,"stagger":38,"rotation":90,"r":18} over the base.

## Verification

Test rapid reversal, keyboard activation and touch. No letters may overlap adjacent slots. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Measure the longer pair per slot if custom copy is exposed. Avoid clipping transformed text in component frames. Document the Framer conversion path as an estimate.
