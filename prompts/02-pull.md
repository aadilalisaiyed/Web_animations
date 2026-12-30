# Build Pull — Magnetic Button

Create an independently reusable React component named Pull for designers working on conversion-focused pages. Draw a call to action toward the pointer with independent text and arrow motion. Typical placements include contact links, project launches, booking actions. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A vivid vermilion pill with white type and an up-right arrow. Fine copper contour waves sweep across opposite corners of a nearly black field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 182 × 60 px, 26 px horizontal padding, 18 px gap and 20 px arrow. Inter for primary text at 16px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #100e0e, #ffffff and #ff5028. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rest at center. Within 120 px of center ease toward the pointer up to 20 px. Displace the label another 8 px and arrow 12 px at full pull. On exit spring all three back to zero. Press contracts to 94% and activation briefly confirms with a check. 500 ms for return with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Measure the stationary wrapper, never the moving target. Damp successive pointer samples and keep just one return tween. Dispatch onAction on activation. Simulate attraction on touch down. Use a native button with visible keyboard focus and activation feedback. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — shorten reach and square off the corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":390,"weight":500,"font":14,"ease":"Ease Out","distance":11,"attraction":90,"textTravel":4,"r":9} over the base.
- **Editorial** — use warm contour lines and nested motion.
- **Expressive** — amplify arrow travel and pull range. Apply {"bg":"#220e31","fg":"#180727","accent":"#e3ff49","duration":580,"weight":680,"font":17,"distance":34,"attraction":165,"textTravel":12,"damping":10} over the base.

## Verification

Trace a circle through the field, click, leave rapidly and confirm a stable centered return. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Keep the pointer field inside the host frame. An outer overflow clip can cut off the moving CTA. Document the Framer conversion path as an estimate.
