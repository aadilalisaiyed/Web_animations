# Build Veil — Curtain Image Reveal

Create an independently reusable React component named Veil for art directors and photographers. Pull back a solid curtain as a photograph settles into frame. Typical placements include product reveals, photography portfolios, feature stories. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A full-bleed botanical study behind an opaque oxblood curtain. A fine mono series marker stays legible at the lower edge. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 100% cover, 3:2 preferred, 22 px inset and 11 px caption. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #1e100e, #ffffff and #641827. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

On viewport entry hold the mask for 150 ms. Retract from 100% coverage to zero in the selected direction while the image scales from 1.18 to 1. Hover remains quiet. Activation replays. 1100 ms per transition with 150 ms initial delay. Use cubic-bezier(0.77, 0, 0.175, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use a translated mask with overflow hidden. Cover all four directions and observe visibility. Place descriptive alt text on the photograph. Maintain a center crop. Tap restarts the reveal, with a manual-only trigger available. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — use a low-zoom left wipe. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":858,"weight":500,"font":10,"ease":"Ease Out","scale":1.05,"direction":"Left"} over the base.
- **Editorial** — stage a measured upward curtain.
- **Expressive** — sweep in from the side with deeper zoom. Apply {"bg":"#651213","fg":"#ffebb7","accent":"#ed4527","duration":1276,"weight":680,"font":12,"scale":1.36,"direction":"Right"} over the base.

## Verification

Verify every direction starts covered, finishes flush, and replays while already in view. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose a responsive image and direction enum. Avoid transform seams at fractional frame dimensions. Document the Framer conversion path as an estimate.
