# Build Rise — Blur Reveal Typography

Create an independently reusable React component named Rise for editorial and brand designers. Bring type into focus one word, line, or letter at a time. Typical placements include hero titles, manifestos, chapter headings. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Center a two-line title over misty sunlit hills. The second line is italic. A small ornamental star sits above the title. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Title block up to 90% wide, 54 px display type at 420 px width, 0.99 line height, −0.03 em tracking. Instrument Serif for display text at 54px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #18231b, #fffdf5 and #fff4dc. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Reveal on viewport entry or manual replay. Start each word 30 px below baseline, 0 opacity, 12 px blur. Resolve all three together with 70 ms between starts. Allow character, word and line groups. Rest fully legible. Hover is passive and click replays. 800 ms per transition with 150 ms initial delay. Use cubic-bezier(0.16, 1, 0.3, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Segment by words or graphemes without breaking lines mid-word. Hide animated copies from assistive technology and supply one accessible heading. Observe the component viewport. Fit both lines to available width. Keep tap replay and an explicit manual mode. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

```json
{
  "bg": "#18231b",
  "fg": "#fffdf5",
  "accent": "#fff4dc",
  "font": 54,
  "weight": 400,
  "duration": 800,
  "delay": 150,
  "ease": "Custom",
  "stagger": 70,
  "blur": 12,
  "distance": 30,
  "split": "Word",
  "trigger": "Scroll",
  "curve": [
    0.16,
    1,
    0.3,
    1
  ]
}
```

- **Minimal** — reveal whole lines with a lighter blur. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":47,"ease":"Ease Out","split":"Line","blur":5,"distance":12} over the base.
- **Editorial** — stage word groups over the landscape.
- **Expressive** — stagger individual characters with extra lift. Apply {"bg":"#44092c","fg":"#fff1c1","accent":"#ffce59","duration":928,"weight":680,"font":57,"split":"Character","stagger":32,"blur":17,"distance":48} over the base.

## Verification

Show final text immediately for reduced motion. Validate grouped stagger, entry, repeated replay and unchanged line breaks. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Large live blur layers are costly. Provide a static final frame in the Framer editor. Document the Framer conversion path as an estimate.
