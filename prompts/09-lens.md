# Build Lens — Cursor Image Magnifier

Create an independently reusable React component named Lens for product designers and photographers. Inspect the fine grain of a photograph through a tracking lens. Typical placements include material details, product close-ups, art portfolios. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A high-resolution sand texture fills the stage. A fine white circular rim encloses a pixel-aligned enlarged view. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 160 px diameter, 2 px rim, 2.2× optical enlargement, small mono inspection hint. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #39322d, #ffffff and #ffffff. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Hide the lens at rest. Track local pointer coordinates with a short damped follow. Scale the circle from zero to one in 300 ms. Center the duplicate on the same image point as the resting image. Retract on exit or release. 300 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Render a duplicate cover image sized to the original frame and scale around the lens center, compensating for its local offset. Clip with a circular parent. Provide a simulated path on replay. Capture touch while dragging. Focus starts at center. Arrow keys nudge the lens and Escape dismisses. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#39322d",
  "fg": "#ffffff",
  "accent": "#ffffff",
  "font": 11,
  "weight": 500,
  "duration": 300,
  "delay": 0,
  "ease": "Ease Out",
  "diameter": 160,
  "scale": 2.2,
  "thickness": 2
}
```

- **Minimal** — use a smaller inspection area and a hairline. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":234,"weight":500,"font":10,"ease":"Ease Out","scale":1.6,"diameter":128,"thickness":1} over the base.
- **Editorial** — match the grain with a precise white rim.
- **Expressive** — zoom further through an oversized ring. Apply {"bg":"#591c2a","fg":"#ffffff","accent":"#ffef72","duration":348,"weight":680,"font":12,"scale":3,"diameter":210,"thickness":4} over the base.

## Verification

At 1× verify perfect pixel alignment at center and near the corners across resizes. Re-enter during exit. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Both responsive images need identical object fit and position. Resize the sampling plane with the frame. Document the Framer conversion path as an estimate.
