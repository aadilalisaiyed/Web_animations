# Build Muse — Interactive Image Accordion

Create an independently reusable React component named Muse for portfolio teams and publishers. Expand a photographic panel to uncover its story and action. Typical placements include collections, destination guides, selected work. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Five adjacent vertical photographs. The wider selected image carries a title, short sentence and round open button. Inactive panels show an index. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Full-width strip, 50% selected panel and four 12.5% neighbors before 4 px gaps, 30 px title. Instrument Serif for display text at 30px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #f4ede0, #ffffff and #ffffff. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

The first panel is open. On hover, focus or tap, grow that panel to half of the available width, sharing the balance across the others. Start lifting and fading in its content after 200 ms. Click the active action to inspect the story full frame. 700 ms per transition with 0 ms initial delay. Use cubic-bezier(0.22, 1, 0.36, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Interpolate normalized widths with one clock and crop images with object-fit cover. Keep captions out of narrow columns. Use keyboard buttons, a dismiss action and Escape. Tap selects without relying on hover. Reserve enough width for one title, a sentence and the CTA. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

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

- **Minimal** — keep panels closer in width. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":546,"weight":500,"font":26,"ease":"Ease Out","share":44,"distance":5,"gap":2} over the base.
- **Editorial** — let a single story occupy half the strip.
- **Expressive** — pull one photograph into a broad panorama. Apply {"bg":"#fa8542","fg":"#ffffff","accent":"#eaff61","duration":812,"weight":680,"font":32,"share":64,"distance":28,"gap":8} over the base.

## Verification

Travel quickly across the strip. Check the total width, single active story, detail action and dismissal. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Map panels to an image and text array. Layout animation is localized to five columns. Avoid resizing the parent. Document the Framer conversion path as an estimate.
