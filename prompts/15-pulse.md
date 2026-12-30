# Build Pulse — Animated Availability Indicator

Create an independently reusable React component named Pulse for freelancers and studio owners. Signal availability with a breathing ring and an optional message. Typical placements include portfolio headers, contact details, support status. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A compact status capsule holds a colored dot, status and optional supporting copy. Use green for Available, coral for Busy, amber for Away and gray for Offline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 10 px center dot, 14 px label, 12 px gap and 20 px side inset. Inter for primary text at 14px nominal size and weight 550. Use IBM Plex Mono for technical captions. Map background, ink and accent to #dee8db, #132d20 and #21a667. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Expand the ring from 1× to 2.5× over 1800 ms while fading from 0.6 opacity to transparent. Repeat while online. Offline stays static. Hover highlights the capsule. Click cycles through the four states. 1800 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Animate a ring using transform and opacity only. Match the accessible label to the current state. Allow independent status, color and support text. Keep touch activation and a text equivalent for each color. Wrap the support line on narrow devices. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#dee8db",
  "fg": "#132d20",
  "accent": "#21a667",
  "font": 14,
  "weight": 550,
  "duration": 1800,
  "delay": 0,
  "ease": "Ease Out",
  "scale": 2.5,
  "opacity": 0.6,
  "status": "Available",
  "support": "For new projects",
  "pad": 20,
  "gap": 12,
  "r": 35
}
```

- **Minimal** — hide the supporting line and reduce ring size. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":1404,"weight":500,"font":12,"ease":"Ease Out","support":"","scale":1.8} over the base.
- **Editorial** — use a compact two-line status.
- **Expressive** — enlarge and accelerate the expanding ring. Apply {"bg":"#370d34","fg":"#fafde1","accent":"#a6f754","duration":1200,"weight":680,"font":15,"scale":3.35,"opacity":0.9} over the base.

## Verification

Cycle all states and return to Available. Check that Offline and reduced motion remain still. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Use an enum, boolean and optional string. Never imply a connection to a real availability service. Document the Framer conversion path as an estimate.
