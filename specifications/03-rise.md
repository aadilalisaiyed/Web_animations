# 03 · Rise — Blur Reveal Typography

Typography · Scroll · Intermediate estimated complexity

Bring type into focus one word, line, or letter at a time. Intended for editorial and brand designers.

Hero titles • Manifestos • Chapter headings

## Composition and geometry

Center a two-line title over misty sunlit hills. The second line is italic. A small ornamental star sits above the title. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Title block up to 90% wide, 54 px display type at 420 px width, 0.99 line height, −0.03 em tracking. Instrument Serif for display text at 54px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #18231b, #fffdf5 and #fff4dc.

## Default, hover and activation

Reveal on viewport entry or manual replay. Start each word 30 px below baseline, 0 opacity, 12 px blur. Resolve all three together with 70 ms between starts. Allow character, word and line groups. Rest fully legible. Hover is passive and click replays.

800 ms per transition with 150 ms initial delay. Use cubic-bezier(0.16, 1, 0.3, 1).

## Mobile and accessibility

Fit both lines to available width. Keep tap replay and an explicit manual mode. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement.

## Configurable defaults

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

Widths and heights for card decks and image strips are percentages. Other lengths use pixels. Scale, opacity and intensity are unitless. Period is in seconds and other time controls are in milliseconds.

## Presets

- **Minimal** — reveal whole lines with a lighter blur. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":47,"ease":"Ease Out","split":"Line","blur":5,"distance":12} over the base.
- **Editorial** — stage word groups over the landscape.
- **Expressive** — stagger individual characters with extra lift. Apply {"bg":"#44092c","fg":"#fff1c1","accent":"#ffce59","duration":928,"weight":680,"font":57,"split":"Character","stagger":32,"blur":17,"distance":48} over the base.

## Integration estimate

Segment by words or graphemes without breaking lines mid-word. Hide animated copies from assistive technology and supply one accessible heading. Observe the component viewport. Large live blur layers are costly. Provide a static final frame in the Framer editor. Wrap the component in a sized frame and map numeric, color, string and enum props to property controls. Use React, CSS, browser APIs and Lucide icons. Compatibility is estimated and has not been verified inside Framer.

## Acceptance

Show final text immediately for reduced motion. Validate grouped stagger, entry, repeated replay and unchanged line breaks.
