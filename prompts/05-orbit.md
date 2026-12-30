# Build Orbit — Rotating Circular Typography

Create an independently reusable React component named Orbit for identity designers and independent studios. Spin a circular text path around an independently moving arrow. Typical placements include contact seals, scroll cues, project links. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Set evenly spaced uppercase text around a centered north-east arrow on a lavender field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 82 px baseline radius, 14 px circular type, 64 px arrow, 220 px hit area. Inter for primary text at 14px nominal size and weight 570. Use IBM Plex Mono for technical captions. Map background, ink and accent to #c4b6ed, #251949 and #251949. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rotate clockwise continuously through 360° every 16 seconds. Hover ramps speed to double over 400 ms and turns the arrow 45°. Leaving ramps back without resetting angular phase. Activate to reverse direction. 400 ms for speed changes with 0 ms initial delay. Use Linear easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Fit a repeated string with SVG textPath, textLength and a unique path id. Accumulate signed elapsed angle. Give the button the full accessible name. Scale the entire seal to fit. Tap reverses. Focus mirrors hover. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — use a small slow seal. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":312,"weight":500,"font":12,"ease":"Linear","period":24,"radius":72,"boost":1.4} over the base.
- **Editorial** — balance curved lettering with a bold arrow.
- **Expressive** — accelerate rotation and reverse it on hover. Apply {"bg":"#faca43","fg":"#1d2042","accent":"#bf3233","duration":464,"weight":680,"font":15,"period":8,"radius":88,"boost":-2} over the base.

## Verification

Hover mid-turn and confirm no jump. Resize, reverse and customize the text without a seam. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Check textPath ids across Framer duplicates and make radius safe for custom strings. Document the Framer conversion path as an estimate.
