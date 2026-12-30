# Build Trace — Animated Underline Links

Create an independently reusable React component named Trace for designers of type-led websites. Draw a precise underline that exits through the opposite edge. Typical placements include studio navigation, filter menus, section anchors. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A single centered row of three generous type links with a thin contrasting underline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 28 px labels, 26 px gap, 1.5 px line weight, 4 px offset, 44 px minimum hit height. Instrument Serif for display text at 28px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #ece5d7, #382620 and #943020. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Start with Index selected. Hover or focus another link to draw from left to right over 350 ms. On exit shrink toward the right. Selecting locks the new line. Support center-out and two parallel strokes. 350 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Scale pseudo layers or spans from the appropriate origin. Preserve current progress when crossing quickly. Use a pressed state and callback per item. Reduce type and gap proportionally. Tap a new link to change the persistent underline. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#ece5d7",
  "fg": "#382620",
  "accent": "#943020",
  "font": 28,
  "weight": 400,
  "duration": 350,
  "delay": 0,
  "ease": "Ease Out",
  "thickness": 1.5,
  "offset": 4,
  "style": "Sweep",
  "gap": 26
}
```

- **Minimal** — draw from the center under sans labels. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":24,"ease":"Ease Out","style":"Center","thickness":1} over the base.
- **Editorial** — use a fine left-to-right rule.
- **Expressive** — double the strokes and widen their gap. Apply {"bg":"#fa8c42","fg":"#23103a","accent":"#500aa3","duration":406,"weight":680,"font":30,"style":"Double","thickness":2,"offset":7} over the base.

## Verification

Tab each link, activate and exit. Only the selected link keeps its underline at rest. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose items and click events, reserving room for the second rule inside the frame. Document the Framer conversion path as an estimate.
