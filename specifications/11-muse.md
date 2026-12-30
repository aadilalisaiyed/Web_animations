# 11 · Muse — Interactive Image Accordion

Media · Hover · Advanced estimated complexity

Expand a photographic panel to uncover its story and action. Intended for portfolio teams and publishers.

Collections • Destination guides • Selected work

## Composition and geometry

Five adjacent vertical photographs. The wider selected image carries a title, short sentence and round open button. Inactive panels show an index. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Full-width strip, 50% selected panel and four 12.5% neighbors before 4 px gaps, 30 px title. Instrument Serif for display text at 30px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #f4ede0, #ffffff and #ffffff.

## Default, hover and activation

The first panel is open. On hover, focus or tap, grow that panel to half of the available width, sharing the balance across the others. Start lifting and fading in its content after 200 ms. Click the active action to inspect the story full frame.

700 ms per transition with 0 ms initial delay. Use cubic-bezier(0.22, 1, 0.36, 1).

## Mobile and accessibility

Tap selects without relying on hover. Reserve enough width for one title, a sentence and the CTA. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

```json
{
  "bg": "#f4ede0",
  "fg": "#ffffff",
  "accent": "#ffffff",
  "font": 30,
  "weight": 400,
  "duration": 700,
  "delay": 0,
  "ease": "Custom",
  "textDelay": 200,
  "share": 50,
  "distance": 16,
  "curve": [
    0.22,
    1,
    0.36,
    1
  ],
  "pad": 15,
  "gap": 4
}
```

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — keep panels closer in width. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":546,"weight":500,"font":26,"ease":"Ease Out","share":44,"distance":5,"gap":2} over the base.
- **Editorial** — let a single story occupy half the strip.
- **Expressive** — pull one photograph into a broad panorama. Apply {"bg":"#fa8542","fg":"#ffffff","accent":"#eaff61","duration":812,"weight":680,"font":32,"share":64,"distance":28,"gap":8} over the base.

## Integration estimate

Interpolate normalized widths with one clock and crop images with object-fit cover. Keep captions out of narrow columns. Use keyboard buttons, a dismiss action and Escape. Map panels to an image and text array. Layout animation is localized to five columns. Avoid resizing the parent. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Travel quickly across the strip. Check the total width, single active story, detail action and dismissal.
