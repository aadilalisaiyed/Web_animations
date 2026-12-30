# Build Glide — Cinematic Image Slider

Create an independently reusable React component named Glide for portfolio and hospitality teams. Crossfade editorial photographs with a slow zoom and timed captions. Typical placements include hotel suites, campaign lookbooks, project case studies. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Fill the frame with three architectural, coastal and desert studies. Place the slide index and title above a lower progress line with twin arrow controls. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Full bleed 3:2 stage, 42 px title, 11 px mono caption, 32 px inset and 34 px controls. Instrument Serif for display text at 42px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #191915, #fffdf7 and #fffdf7. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Open on the first photograph. Advance every 5000 ms. During each interval scale from 1 to 1.08. Fade incoming imagery over 800 ms and lift its caption 12 px after 150 ms. Track elapsed interval on the progress rule. Hover or focus holds autoplay. Arrows and horizontal swipes navigate immediately. 800 ms per crossfade with 0 ms initial delay. Use Ease In Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use cover images with a stable aspect box, wrap the index and keep only the two transition layers. Use a single frame clock for zoom, advance and captions. Allow manual transitions during hover. Preserve vertical page scrolling. Require 35 px horizontal travel. Expose previous and next buttons and a local autoplay toggle. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#191915",
  "fg": "#fffdf7",
  "accent": "#fffdf7",
  "font": 42,
  "weight": 400,
  "duration": 800,
  "delay": 0,
  "ease": "Ease In Out",
  "interval": 5000,
  "textDelay": 150,
  "scale": 1.08,
  "distance": 12,
  "pad": 32
}
```

- **Minimal** — slow the zoom and simplify titles. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":37,"ease":"Ease Out","interval":6700,"scale":1.025,"distance":5} over the base.
- **Editorial** — pair the slow zoom with serif captions.
- **Expressive** — accelerate the slide rhythm and enlarge travel. Apply {"bg":"#2c092b","fg":"#ffffff","accent":"#f3ff8f","duration":928,"weight":680,"font":45,"interval":3700,"scale":1.2,"distance":26} over the base.

## Verification

Verify the last-to-first boundary, manual pause, reverse navigation and no stacked captions under rapid input. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Use an array of responsive image controls. Decode large assets before advancing and check touch gesture arbitration. Document the Framer conversion path as an estimate.
