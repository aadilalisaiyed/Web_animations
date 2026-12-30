# 15 · Pulse — Animated Availability Indicator

Feedback · Loop · Easy estimated complexity

Signal availability with a breathing ring and an optional message. Intended for freelancers and studio owners.

Portfolio headers • Contact details • Support status

## Composition and geometry

A compact status capsule holds a colored dot, status and optional supporting copy. Use green for Available, coral for Busy, amber for Away and gray for Offline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 10 px center dot, 14 px label, 12 px gap and 20 px side inset. Inter for primary text at 14px nominal size and weight 550. Use IBM Plex Mono for technical captions. Map background, ink and accent to #dee8db, #132d20 and #21a667.

## Default, hover and activation

Expand the ring from 1× to 2.5× over 1800 ms while fading from 0.6 opacity to transparent. Repeat while online. Offline stays static. Hover highlights the capsule. Click cycles through the four states.

1800 ms per transition with 0 ms initial delay. Use Ease Out easing.

## Mobile and accessibility

Keep touch activation and a text equivalent for each color. Wrap the support line on narrow devices. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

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

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — hide the supporting line and reduce ring size. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":1404,"weight":500,"font":12,"ease":"Ease Out","support":"","scale":1.8} over the base.
- **Editorial** — use a compact two-line status.
- **Expressive** — enlarge and accelerate the expanding ring. Apply {"bg":"#370d34","fg":"#fafde1","accent":"#a6f754","duration":1200,"weight":680,"font":15,"scale":3.35,"opacity":0.9} over the base.

## Integration estimate

Animate a ring using transform and opacity only. Match the accessible label to the current state. Allow independent status, color and support text. Use an enum, boolean and optional string. Never imply a connection to a real availability service. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Cycle all states and return to Available. Check that Offline and reduced motion remain still.
