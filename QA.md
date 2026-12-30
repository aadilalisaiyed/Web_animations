# VectorVibe Lab QA

Test date 30 December 2026. Windows, Chrome 159.0.8154.108, Playwright 1.66.1, React 19.3.1, Vite 7.3.8.

## Result

The production build passed. The final Chrome run recorded **245 assertions and zero errors**. The test harness checks page exceptions, console warnings and errors, and HTTP responses at or above 400. See the [machine-readable results](qa/report.json) and [reproducible tests](tests/qa.mjs). All browser tests used temporary profiles. Example evaluation values existed only in the test contexts.

## What was checked

| Area | Evidence |
| --- | --- |
| All 15 components | Exercised direct interaction on each, including repeated switches, pointer attraction, full text reveal, manual slide navigation, reversed rotation, curtain replay, selection, keyboard scrolling, magnification, rolling letters, panel expansion and dismissal, dragging, radial selection, tilt and four availability states. |
| 45 presets | Opened Minimal, Editorial and Expressive for each component. Started replay, inspected the mounted scene, checked image decoding and preset colors, and captured a frame for each variation. Reviewed preset contact sheets and individual gallery and playground screenshots. |
| Playback and properties | Changed duration and delay on all 15 scenes. Tested pause, play, loop toggling, reset and all five playback rate options. Exercised grouping, manual triggers, direction, double and center rules, both marquee rows, circular copy, theme colors, easing, spring parameters, a custom curve and zero-duration settings. Verified a 16,000 ms timeline with 23 characters, a 2,000 ms delay, 22 stagger intervals of 500 ms and a 3,000 ms duration. |
| Gallery | Search via slash, category, difficulty, interaction, evaluation status and favorites, empty results, sorting, list/grid and theme switching. |
| Playground | Desktop, tablet, mobile and fullscreen, adjacent components, prompt and clipboard comparison, source availability and technical feasibility sections. |
| Decisions and backup | Started blank. Checked eight ratings against a hand-weighted fixture of 64/100. Saved an edited preset, favorite, shortlist status and multiline notes. Reloaded, reset individual evaluations, imported both JSON and CSV, and compared the restored record including punctuation and Unicode. |
| Comparison | Three live previews including two presets of Flow, synchronized replay, shared notes and removal. |
| Accessibility and input | Arrow keys, keyboard search, focus, Escape dismissal, reduced-motion checks on Rise, Orbit and Pulse. Chrome touch emulation covered Flow, Glide, Lens, Muse, Drift and Bloom. |
| Assets | Decoded all nine local WebP files, checked component source and default data in the development preview, and checked the build asset copies. |

## Responsive captures

All six sizes passed the gallery column and document overflow checks. The playground was also opened and checked for horizontal overflow at every size.

| Viewport | Columns | Capture |
| --- | --- | --- |
| 320 × 852 | 1 | [Gallery](qa/gallery-320.png) · [Playground](qa/detail-320.png) |
| 390 × 852 | 1 | [Gallery](qa/gallery-390.png) · [Touch interaction](qa/touch.png) |
| 768 × 1000 | 2 | [Gallery](qa/gallery-768.png) |
| 1024 × 1000 | 3 | [Gallery](qa/gallery-1024.png) |
| 1440 × 1000 | 3 | [Gallery](qa/gallery-1440.png) · [Playground](qa/detail-1440.png) |
| 1920 × 1000 | 3 | [Gallery](qa/gallery-1920.png) |

Additional [dark appearance capture](qa/dark.png) from the development preview. The captures document tests only. The site renders its previews in React.

## Refinements and limits

The review caught an extra toolbar line at 320 px, tight type near a replay control, and a range input rounding preset durations. The fixes compact the toolbar, adjust type to frame dimensions and allow millisecond timing. A touch test initially tried to access an unmounted, offscreen slider. Scrolling its host into view before dispatching the gesture fixed that test.

The motion clock uses requestAnimationFrame and pauses offscreen, in a background document and behind a modal. A short [development timing sample](qa/frame-sample.json) recorded 60 requestAnimationFrame intervals per scene after replay in headless Chrome at 1440 × 960. The mean and 95th-percentile intervals were 9.25 / 20.8 ms for Flow, 6.94 / 7.0 ms for Orbit and 7.06 / 7.1 ms for Drift. An earlier sample for Flow had a 34.7 ms 95th percentile. The final implementation bounds the blur more tightly and isolates the dock. Some intervals still exceed the 16.7 ms budget for 60 FPS.

This sample measures browser scheduling. It cannot establish sustained presentation rates across devices. Tests covered Chrome and emulated touch. Physical phones, Safari, Firefox, screen readers, every possible property combination and the Framer editor were outside this run. Framer feasibility remains an engineering estimate. No publication or change to an existing product was performed.
