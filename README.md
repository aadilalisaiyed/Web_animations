# VectorVibe Lab

An independent React playground for evaluating 15 proposed free Framer components in three presets each. The site includes its own code, fonts and photography. Ratings and notes stay in each visitor’s browser.

![VectorVibe Lab gallery](qa/gallery-1440.png)

## Publish on GitHub Pages

The repository root and `docs/` both serve the same production build. The root page loads its assets from `docs/` without changing the address in the browser.

1. Open [Settings → Pages](https://github.com/aadilalisaiyed/Web_animations/settings/pages).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **main** and **/(root)**, then click **Save**. If Pages is already configured for **/docs**, you can keep that setting.
4. When the deployment finishes, use **Visit site**. The expected URL is [aadilalisaiyed.github.io/Web_animations/](https://aadilalisaiyed.github.io/Web_animations/).

Edit the source template in `src/index.html`. After changing the app, run `npm run build:pages` and commit both the generated root `index.html` and the regenerated `docs/` folder alongside the source. GitHub Pages will publish the changes after the push. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Run locally

Use Node.js 22.12 or later with npm. The supplied lockfile fixes the dependency versions. From the folder containing this README, run the following commands in a terminal.

```sh
npm ci
npm run dev
```

Open [VectorVibe Lab](http://127.0.0.1:5318/). If the port is occupied, use the address printed by Vite. On Windows, `npm.cmd` also works in PowerShell where script execution is restricted. Use Ctrl+C in that terminal to stop your server.

For a production build and a separate local preview, run the following commands.

```sh
npm run build
npm run preview
```

Serve the generated `dist/` over HTTP. The build uses relative asset URLs so it works at the web root and under a project path such as `/Web_animations/`.

## Explore and evaluate

1. Interact inside any card. Try clicking the Flow dock, moving toward Pull, dragging Drift, scrolling within Stack, or tapping Bloom. Circle arrows replay the example. The diagonal arrows or component name open the playground.
2. Press `/` to search. Filter by category, difficulty, interaction, decision or favorites. Hearts are independent of the Shortlisted decision. The split-panel icon adds a preview to Compare.
3. Choose Minimal, Editorial or Expressive. Change a property to restart the preview with the new values. The device buttons fit a desktop, tablet or narrow mobile frame into the available panel. Fullscreen uses the browser API when available and falls back to the full window.
4. Use Pause and Play to hold and resume the clock. Replay starts from the initial state. The gold segment shows the initial delay. The moving fill and elapsed readout use the same virtual time as the component. A 500 ms delay at half speed takes one second of wall time. Staggers extend the total by the number of intervals between items. A repeatable finite demonstration rests for 550 virtual ms before the next loop.
5. Save settings records all edited presets for that component and makes the selected preset the gallery preference. Reset restores the current preset in the playground. Save again to persist that reset. Adding a custom preset to Compare from the playground also saves its settings. Unsaved edits are discarded on close or component navigation.
6. Evaluate accepts 1–10 per criterion. Click a selected number again to clear it. The weighted score stays blank until all eight ratings are present. It equals the sum of each rating times its percentage weight divided by 10. Decisions, notes and favorites save automatically. Reset evaluation clears the eight ratings, decision and notes after confirmation, keeping favorite and design preferences.
7. Compare accepts one to three distinct component/preset pairs. Select the same component again to use its next available preset. Use Replay together for synchronized starts. On narrow screens the columns scroll horizontally. Scores, notes and decisions belong to the component.
8. Data exports all 15 evaluation records to JSON or CSV. Use the same menu to import either format. Review the count before replacing matching records. JSON is the most direct backup. Spreadsheet programs may reformat CSV fields when saving files.

Local storage uses `vectorvibe.lab.v1` in the current browser and origin. Localhost and 127.0.0.1, different ports, private windows and other browsers have separate storage. Export before clearing site data or switching devices. The app never assigns ratings or estimates demand.

## Component index

| Experiment | Interaction | Primary trigger | Estimated complexity | Documents |
| --- | --- | --- | --- | --- |
| 01 [Flow](src/experiments/Flow/index.jsx) | Liquid Gooey Navigation | Click | Advanced | [Spec](specifications/01-flow.md) · [Prompt](prompts/01-flow.md) |
| 02 [Pull](src/experiments/Pull/index.jsx) | Magnetic Button | Hover | Intermediate | [Spec](specifications/02-pull.md) · [Prompt](prompts/02-pull.md) |
| 03 [Rise](src/experiments/Rise/index.jsx) | Blur Reveal Typography | Scroll | Intermediate | [Spec](specifications/03-rise.md) · [Prompt](prompts/03-rise.md) |
| 04 [Glide](src/experiments/Glide/index.jsx) | Cinematic Image Slider | Swipe | Advanced | [Spec](specifications/04-glide.md) · [Prompt](prompts/04-glide.md) |
| 05 [Orbit](src/experiments/Orbit/index.jsx) | Rotating Circular Typography | Hover | Intermediate | [Spec](specifications/05-orbit.md) · [Prompt](prompts/05-orbit.md) |
| 06 [Veil](src/experiments/Veil/index.jsx) | Curtain Image Reveal | Scroll | Intermediate | [Spec](specifications/06-veil.md) · [Prompt](prompts/06-veil.md) |
| 07 [Trace](src/experiments/Trace/index.jsx) | Animated Underline Links | Hover | Easy | [Spec](specifications/07-trace.md) · [Prompt](prompts/07-trace.md) |
| 08 [Stack](src/experiments/Stack/index.jsx) | Sticky Stacking Cards | Scroll | Advanced | [Spec](specifications/08-stack.md) · [Prompt](prompts/08-stack.md) |
| 09 [Lens](src/experiments/Lens/index.jsx) | Cursor Image Magnifier | Pointer | Advanced | [Spec](specifications/09-lens.md) · [Prompt](prompts/09-lens.md) |
| 10 [Flip](src/experiments/Flip/index.jsx) | Rolling Text Button | Hover | Intermediate | [Spec](specifications/10-flip.md) · [Prompt](prompts/10-flip.md) |
| 11 [Muse](src/experiments/Muse/index.jsx) | Interactive Image Accordion | Hover | Advanced | [Spec](specifications/11-muse.md) · [Prompt](prompts/11-muse.md) |
| 12 [Drift](src/experiments/Drift/index.jsx) | Infinite Marquee Gallery | Drag | Advanced | [Spec](specifications/12-drift.md) · [Prompt](prompts/12-drift.md) |
| 13 [Bloom](src/experiments/Bloom/index.jsx) | Expandable Radial Menu | Click | Advanced | [Spec](specifications/13-bloom.md) · [Prompt](prompts/13-bloom.md) |
| 14 [Focus](src/experiments/Focus/index.jsx) | Interactive Spotlight Cards | Pointer | Advanced | [Spec](specifications/14-focus.md) · [Prompt](prompts/14-focus.md) |
| 15 [Pulse](src/experiments/Pulse/index.jsx) | Animated Availability Indicator | Loop | Easy | [Spec](specifications/15-pulse.md) · [Prompt](prompts/15-pulse.md) |

## Architecture and reuse

- `src/experiments/<Name>/index.jsx` implements one interactive scene. `src/components/gallery/SceneHost.jsx` supplies a sized frame, visibility, reduced-motion preference and playback. Its source can be used separately from the gallery.
- `src/hooks/motion.js` supplies the interruptible requestAnimationFrame clock, easing, elapsed-time helpers and photo paths. Inputs replace the current job. Offscreen frames, covered gallery cards and hidden documents suspend animation.
- `src/data/catalog.json` contains specifications, defaults and preset overrides. `src/data/properties.js` defines property names and ranges. `src/styles/experiments.css` is scoped to the scenes. `app.css` styles the lab.
- `src/components/playground` provides controls, prompt and source tabs. The files in `prompts/` are loaded as text at build time. Source code includes the scene, shared host, clock, CSS and default values.
- `src/components/evaluation`, `src/components/comparison` and `src/utils/data.js` handle decisions, scoring and local file exchange.
- Runtime dependencies are React, React DOM, Lucide React and three Fontsource packages. Vite, its React plugin and Playwright are development tools. CSS, SVG and browser APIs handle motion.

### Mount a single scene

This example lives in `src/`. The parent supplies dimensions. Keep the host, motion helper, scene CSS and any required assets at their relative paths. Copy the font imports from `main.jsx` when mounting outside the lab.

```jsx
import SceneHost from './components/gallery/SceneHost'
import Flow from './experiments/Flow'
import catalog from './data/catalog.json'

export default function NavigationPreview({ duration = 650, onSelect }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 280 }}>
      <SceneHost
        Scene={Flow}
        item={catalog.find(item => item.id === 'flow')}
        preset="Editorial"
        changes={{ duration }}
        onAction={onSelect}
      />
    </div>
  )
}
```

The host accepts `changes` as partial overrides, `sequence` as a replay counter, `paused`, `loop`, `speed`, `autoDemo` and `onTime(elapsed, total, delay)`. The scene’s own controls always remain available. Hover-driven scenes have a demonstration on replay. Stack’s live position follows native scrolling, while duration and easing apply to the replay. Orbit and Drift use continuous speed controls, with duration applied to hover response. Glide lengthens the interval if necessary to finish a crossfade and caption. Safety limits fit movement and dimensions to the enclosing frame.

Each specification describes an estimated Framer integration. For conversion, expose the relevant inputs as native controls, map the event callbacks, provide responsive images and a stable design-canvas frame, and verify in the Framer editor and published preview. No Framer compatibility certification or marketplace submission is implied.

## Tests and asset credits

After building, run `npm test` with Google Chrome installed. Playwright opens a temporary profile, serves `dist/` on a private loopback port and writes captures and a JSON report under `test-results/`. To use bundled Chromium instead, install it with `npx playwright install chromium` and set `LAB_BROWSER=chromium`. Set `LAB_URL` to test a running local server instead. Optional `LAB_TESTS` selects comma-separated groups from `sizes,interactions,presets,controls,touch,reduced,ui`. Set `LAB_QA_DIR` to move the reports.

See [QA.md](QA.md) for the recorded checks and limits, and [ASSETS.md](ASSETS.md) for image credits and license information.
