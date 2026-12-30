# Build Bloom — Expandable Radial Menu

Create an independently reusable React component named Bloom for app and mobile interaction designers. Fan five actions out from a single rotating trigger. Typical placements include creative tools, quick actions, sharing palettes. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A large circular plus surrounded by five smaller illustrated icon buttons. Distinguish the current action in a short label. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 62 px hub, 44 px satellites at 72° intervals, 110 px orbit radius from center. Inter for primary text at 12px nominal size and weight 560. Use IBM Plex Mono for technical captions. Map background, ink and accent to #e6e1fc, #241939 and #6945dd. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Start collapsed. Activate to move five buttons outward from radius zero, 50 ms apart, starting at twelve o’clock. Rotate the plus by 45°. Spring to rest and reverse in opposite order on collapse. Hover emphasizes an action. Selection updates the label and calls onAction. 550 ms per transition with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Calculate x and y with sine and cosine. Cap radius using the smaller frame dimension and button size. Keep collapsed children out of the tab order, bind aria-expanded and support Escape. Resize hit areas proportionally. Tap the hub again to close and return focus there after a selection. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#e6e1fc",
  "fg": "#241939",
  "accent": "#6945dd",
  "font": 12,
  "weight": 560,
  "duration": 550,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "stagger": 50,
  "radius": 110,
  "rotation": 45,
  "w": 62,
  "h": 62,
  "r": 31
}
```

- **Minimal** — use a restrained compact orbit. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":429,"weight":500,"font":10,"ease":"Ease Out","radius":88,"stagger":22} over the base.
- **Editorial** — emphasize sequential expansion.
- **Expressive** — stretch the orbit and increase spring bounce. Apply {"bg":"#ff9972","fg":"#37124b","accent":"#4e1bc1","duration":638,"weight":680,"font":13,"radius":134,"stagger":70,"damping":12} over the base.

## Verification

Open and close rapidly. Tab all five items, select one and verify no clipped circles at 320 px. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose icons as slots or enums and an event per action. Budget room for overshoot. Document the Framer conversion path as an estimate.
