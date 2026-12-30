# 07 · Trace — Animated Underline Links

Navigation · Hover · Easy estimated complexity

Draw a precise underline that exits through the opposite edge. Intended for designers of type-led websites.

Studio navigation • Filter menus • Section anchors

## Composition and geometry

A single centered row of three generous type links with a thin contrasting underline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 28 px labels, 26 px gap, 1.5 px line weight, 4 px offset, 44 px minimum hit height. Instrument Serif for display text at 28px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #ece5d7, #382620 and #943020.

## Default, hover and activation

Start with Index selected. Hover or focus another link to draw from left to right over 350 ms. On exit shrink toward the right. Selecting locks the new line. Support center-out and two parallel strokes.

350 ms per transition with 0 ms initial delay. Use Ease Out easing.

## Mobile and accessibility

Reduce type and gap proportionally. Tap a new link to change the persistent underline. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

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

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — draw from the center under sans labels. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":24,"ease":"Ease Out","style":"Center","thickness":1} over the base.
- **Editorial** — use a fine left-to-right rule.
- **Expressive** — double the strokes and widen their gap. Apply {"bg":"#fa8c42","fg":"#23103a","accent":"#500aa3","duration":406,"weight":680,"font":30,"style":"Double","thickness":2,"offset":7} over the base.

## Integration estimate

Scale pseudo layers or spans from the appropriate origin. Preserve current progress when crossing quickly. Use a pressed state and callback per item. Expose items and click events, reserving room for the second rule inside the frame. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Tab each link, activate and exit. Only the selected link keeps its underline at rest.
