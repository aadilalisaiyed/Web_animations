import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
const dir = path.resolve(process.env.LAB_QA_DIR || 'test-results')
await mkdir(dir, { recursive: true })
const catalog = JSON.parse(await readFile('src/data/catalog.json', 'utf8'))
// By default test a private, short-lived preview of dist. LAB_URL selects a running dev server.
const server = process.env.LAB_URL ? null : await (await import('vite')).preview({
  configFile: false,
  preview: { host: '127.0.0.1', port: 0 },
})
const base = process.env.LAB_URL || 'http://127.0.0.1:' + server.httpServer.address().port + '/'
const browser = await chromium.launch({ channel: process.env.LAB_BROWSER || 'chrome' })
const errors = [],
  report = [],
  notes = []
const check = (test, label) => {
  assert.ok(test, label)
  report.push(label)
}
const record = (s) => {
  console.log(s)
  notes.push(s)
}
const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  permissions: ['clipboard-read', 'clipboard-write'],
})
function listen(p) {
  p.setDefaultTimeout(5500)
  p.on('pageerror', (e) => errors.push(String(e)))
  p.on('console', (msg) => {
    if (['warning', 'error'].includes(msg.type())) errors.push(msg.text().slice(0, 250))
  })
  p.on('response', (res) => {
    if (res.status() >= 400) errors.push(res.status() + ' ' + res.url())
  })
}
const page = await context.newPage()
listen(page)
const q = (s) => page.locator(s),
  btn = (name, root = page) => root.getByRole('button', { name, exact: true }),
  click = async (name) => btn(name).click()
const select = (name, value) => page.getByLabel(name, { exact: true }).selectOption({ label: value })
const wait = (ms) => page.waitForTimeout(ms),
  shot = (name) => page.screenshot({ path: path.join(dir, name + '.png') })
const attr = (loc, k) => loc.getAttribute(k),
  dialog = q('dialog'),
  scene = q('dialog .scene'),
  pane = q('dialog .pane')
const open = async (name) => {
  await click('Expand ' + name)
  await scene.locator(':scope > *').first().waitFor({ state: 'attached' })
}
const close = () => click('Close playground')
const choose = async (preset) => {
  await click(preset)
  await q('dialog .scene[data-preset="' + preset + '"] > *')
    .first()
    .waitFor({ state: 'attached' })
}
const setRange = async (k, value) => {
  await q('#prop-' + k).evaluate((input, n) => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(input, n)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }, String(value))
}
const reload = async () => {
  await page.goto(base, { waitUntil: 'networkidle' })
  await q('.dock').waitFor()
  await page.evaluate(() => document.fonts.ready)
}
const recordAt = async (id) =>
  page.evaluate((id) => JSON.parse(localStorage.getItem('vectorvibe.lab.v1')).records[id], id)
async function testSizes() {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 600 ? 852 : 1000 })
    await page.evaluate(() => scrollTo(0, 0))
    await wait(1450)
    const dims = await page.evaluate(() => {
      const cards = document.querySelector('.cards'),
        toolbar = document.querySelector('.toolbar')
      return {
        wide: document.documentElement.scrollWidth > innerWidth,
        col: getComputedStyle(cards).gridTemplateColumns.split(' ').length,
        tools: toolbar.getBoundingClientRect().height,
      }
    })
    check(
      !dims.wide && dims.col === (width < 700 ? 1 : width <= 1000 ? 2 : 3),
      'Responsive grid ' + width,
    )
    record(width + ' px, ' + dims.col + ' columns, toolbar ' + dims.tools + ' px')
    await shot('gallery-' + width)
    await open('Flow')
    await wait(760)
    check(
      await dialog.evaluate(
        (d) =>
          d.scrollWidth <= d.clientWidth + 1 &&
          d.querySelector('.dialog-scroll').scrollWidth <= d.clientWidth + 1,
      ),
      'Dialog fits ' + width,
    )
    await shot('detail-' + width)
    await close()
  }
  await page.setViewportSize({ width: 1440, height: 960 })
}
async function testPresets() {
  for (const item of catalog) {
    await open(item.name)
    await click('View Prompt')
    check((await pane.locator('pre').innerText()).includes('Build ' + item.name), 'Prompt ' + item.name)
    await click('Copy')
    check(
      (await page.evaluate(() => navigator.clipboard.readText())).includes('Build ' + item.name),
      'Clipboard ' + item.name,
    )
    await click('Source code')
    check(
      (await pane.locator('pre').innerText()).includes('function ' + item.name + '('),
      'Source ' + item.name,
    )
    await click('Specifications')
    check((await pane.innerText()).includes('Framer feasibility'), 'Specs ' + item.name)
    await click('Controls')
    for (const preset of ['Minimal', 'Editorial', 'Expressive']) {
      await choose(preset)
      await select('Playback speed', '2×')
      await click('Replay')
      await wait(385)
      const info = await scene.evaluate((el) => ({
        w: el.clientWidth,
        h: el.clientHeight,
        html: el.innerHTML.length,
        images: [...el.querySelectorAll('img')].every((img) => img.naturalWidth > 0),
        vars: getComputedStyle(el).getPropertyValue('--bg'),
        invalid: /NaN|undefinedpx/.test(el.innerHTML),
      }))
      check(
        info.w > 0 &&
          info.h > 0 &&
          info.html > 65 &&
          !info.invalid &&
          info.images &&
          info.vars === (item.variants[preset].bg || item.base.bg),
        'Preview ' + item.name + ' ' + preset + ': ' + JSON.stringify(info),
      )
      await scene.screenshot({ path: path.join(dir, item.number + '-' + preset + '.jpg'), quality: 72 })
    }
    await setRange('duration', 1200)
    await setRange('delay', 370)
    check(
      (await q('#prop-duration').inputValue()) === '1200' &&
        (await q('#prop-delay').inputValue()) === '370',
      'Timing changes ' + item.name,
    )
    await click('Replay')
    await wait(125)
    await click('Pause')
    await wait(50)
    let clock = q('dialog .transport .mono span:last-child'),
      a = await clock.innerText()
    await wait(100)
    check(a === (await clock.innerText()), 'Pause ' + item.name)
    await click('Play')
    await wait(115)
    check(a !== (await clock.innerText()), 'Play ' + item.name + ' from ' + a)
    await click('Loop')
    await click('Reset')
    check(
      +(await q('#prop-duration').inputValue()) ===
        (item.variants.Expressive.duration || item.base.duration),
      'Reset ' + item.name,
    )
    await close()
    record('3 presets and timing controls passed for ' + item.name)
  }
}
async function testUI() {
  check((await q('.card').count()) === 15, 'All 15 cards')
  await page.keyboard.press('/')
  await page.keyboard.type('gooey')
  check((await q('.card').count()) === 1, 'Keyboard search')
  await click('Clear search')
  await select('Category', 'Buttons')
  check((await q('.card').count()) === 2, 'Button filter')
  await click('Filters')
  await select('Interaction', 'Hover')
  await select('Difficulty', 'Intermediate')
  await select('Evaluation status', 'Approved')
  check((await q('.card').count()) === 0, 'Empty filters')
  await click('Clear all')
  await click('Filters')
  await select('Sort by', 'Name A–Z')
  check((await q('.card-title button').first().innerText()) === 'Bloom', 'Alphabetical sorting')
  await select('Sort by', 'Component number')
  await click('List view')
  check((await q('.cards.List').count()) === 1, 'List view')
  await click('Grid view')
  await click('Dark mode')
  await shot('dark')
  await click('Light mode')
  await click('Favorite Flow')
  await click('Filters')
  await click('Favorites')
  check((await q('.card').count()) === 1, 'Favorite filter')
  await click('Clear all')
  await click('Filters')
  await open('Flow')
  await click('Tablet')
  const tw = (await scene.boundingBox()).width
  await click('Mobile')
  const mw = (await scene.boundingBox()).width
  await click('Desktop')
  const dw = (await scene.boundingBox()).width
  check(dw > tw && tw > mw, 'Desktop, tablet and mobile dimensions')
  await click('Fullscreen')
  await wait(350)
  check((await scene.boundingBox()).width > dw, 'Fullscreen stage')
  await click('Exit fullscreen')
  await wait(250)
  await click('Next component')
  check((await q('dialog h2').innerText()) === 'Pull', 'Next')
  await click('Previous component')
  await choose('Minimal')
  await select('Easing', 'Custom')
  await q('.curve input').first().fill('0.43')
  await setRange('duration', 1350)
  await setRange('delay', 300)
  await setRange('r', 14)
  await click('Save settings')
  await click('Evaluate')
  check((await q('.ratings button[aria-pressed="true"]').count()) === 0, 'Unassigned ratings')
  const ratings = [10, 8, 6, 5, 4, 7, 8, 3]
  for (const [i, val] of ratings.entries())
    await q('.ratings')
      .nth(i)
      .locator('button')
      .nth(val - 1)
      .click()
  const expected = [15, 15, 15, 20, 10, 10, 5, 10].reduce((a, b, i) => a + b * ratings[i], 0) / 10
  check(
    (await dialog.locator('.score').innerText()).startsWith(String(expected)),
    'Weighted score ' + expected,
  )
  await dialog.getByLabel('Decision status').selectOption({ label: 'Shortlisted' })
  const note = '=Explore "quick",\nsecond line • café'
  await dialog.locator('textarea').fill(note)
  await shot('evaluation')
  await close()
  await page.reload({ waitUntil: 'networkidle' })
  const r = await recordAt('flow')
  check(
    r.notes === note &&
      r.favorite &&
      r.status === 'Shortlisted' &&
      r.preset === 'Minimal' &&
      r.settings.Minimal.r === 14 &&
      r.settings.Minimal.duration === 1350 &&
      r.settings.Minimal.curve[0] === 0.43,
    'Persistence',
  )
  await click('Shortlisted')
  check((await q('.card').count()) === 1, 'Shortlist')
  await click('Gallery')
  await click('Import or export evaluation data')
  for (const fmt of ['JSON', 'CSV']) {
    const next = page.waitForEvent('download')
    await click('Export ' + fmt)
    const download = await next
    await download.saveAs(path.join(dir, download.suggestedFilename()))
    const text = await readFile(path.join(dir, download.suggestedFilename()), 'utf8')
    check(text.includes('Shortlisted') && text.includes('second line'), 'Export ' + fmt)
  }
  await click('Close')
  for (const fmt of ['json', 'csv']) {
    await open('Flow')
    await click('Evaluate')
    await click('Reset evaluation')
    await click('Clear evaluation')
    await close()
    check((await recordAt('flow')).status === 'Unreviewed', 'Reset decision')
    await click('Import or export evaluation data')
    await q('input[type=file]').setInputFiles(path.join(dir, 'vectorvibe-evaluations.' + fmt))
    await click('Confirm import')
    assert.deepEqual(await recordAt('flow'), r)
    check(true, 'Complete ' + fmt + ' round trip')
  }
  await click('Add to comparison · Flow')
  await q('.mast nav button').last().click()
  await select('Component 2', 'Flow')
  await select('Component 3', 'Pull')
  await click('Replay together')
  await wait(380)
  check((await q('.comparison .preview').count()) === 3, 'Three-way comparison')
  check(
    (await attr(q('.comparison .scene').nth(0), 'data-preset')) !==
      (await attr(q('.comparison .scene').nth(1), 'data-preset')),
    'Same component different presets',
  )
  await shot('comparison')
  await q('.comparison textarea').first().fill('Compare')
  check((await q('.comparison textarea').nth(1).inputValue()) === 'Compare', 'Shared notes')
  await q('.comparison button[aria-label="Remove preview"]').last().click()
  await click('Gallery')
  record('Gallery, evaluation, playback, data round trips and comparison passed')
}
async function testInteractions() {
  const find = async (s) => {
    const el = q(s).first()
    await el.scrollIntoViewIfNeeded()
    return el
  }
  const reveal = async (id) => {
    await q('.scene.' + id).evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await wait(200)
  }
  await reveal('flow')
  await btn('Home').focus()
  await page.keyboard.press('ArrowRight')
  check((await attr(btn('Explore'), 'aria-pressed')) === 'true', 'Flow keyboard navigation')
  for (const n of ['Profile', 'Saved', 'Home']) await btn(n).click({ force: true })
  await wait(730)
  check((await attr(btn('Home'), 'aria-pressed')) === 'true', 'Interrupted Flow')
  await q('.magnetic').hover()
  const pull = q('.pull .cta'),
    box = await pull.boundingBox()
  await page.mouse.move(box.x + box.width * 0.9, box.y + 22)
  await wait(160)
  check(Math.abs((await pull.boundingBox()).x - box.x) > 4, 'Pull follows pointer')
  await pull.click()
  check((await attr(pull, 'aria-pressed')) === 'true', 'Pull pressed')
  await click('Replay Rise')
  await wait(45)
  check(
    +(await q('.phrase span')
      .first()
      .evaluate((el) => getComputedStyle(el).opacity)) < 0.5,
    'Rise initial delay',
  )
  await wait(1280)
  check(
    +(await q('.phrase span')
      .last()
      .evaluate((el) => getComputedStyle(el).opacity)) === 1,
    'Rise settles',
  )
  await reveal('glide')
  await click('Pause slides')
  const initialSlide = await q('.slider img:last-of-type').getAttribute('alt')
  await click('Next slide')
  check((await q('.slider img:last-of-type').getAttribute('alt')) !== initialSlide, 'Glide next')
  await click('Previous slide')
  await click('Resume slides')
  const seal = q('.seal')
  await seal.click()
  check((await attr(seal, 'aria-pressed')) === 'true', 'Orbit reverse')
  await click('Replay curtain')
  await wait(1400)
  check((await q('.veil-button span').getAttribute('style')).includes('-100%'), 'Veil retraction')
  await reveal('trace')
  await btn('Studio').hover()
  await wait(410)
  await click('Studio')
  check((await attr(btn('Studio'), 'aria-pressed')) === 'true', 'Trace active')
  await q('.runway').focus()
  await page.keyboard.press('ArrowDown')
  await wait(140)
  check(await q('.runway').evaluate((el) => el.scrollTop > 100), 'Stack keyboard scroll')
  await q('.inspector').hover()
  await wait(420)
  check((await q('.loupe').boundingBox()).width > 150, 'Lens entrance')
  await reveal('flip')
  await q('.rolling').hover()
  await wait(740)
  check((await q('.letters>span>span').first().getAttribute('style')).includes('-1.4em'), 'Flip letters')
  await q('.panels>button').nth(2).hover()
  await wait(1100)
  check((await attr(q('.panels>button').nth(2), 'aria-pressed')) === 'true', 'Muse expands')
  await q('.panels>button').nth(2).click()
  await click('Close story')
  const reel = await find('.reel'),
    before = await q('.reel>div').first().boundingBox(),
    a = await reel.boundingBox()
  await page.mouse.move(a.x + 200, a.y + 90)
  await page.mouse.down()
  await page.mouse.move(a.x + 100, a.y + 90, { steps: 4 })
  await page.mouse.up()
  await wait(80)
  check((await q('.reel>div').first().boundingBox()).x < before.x - 60, 'Drift drag')
  await reveal('bloom')
  await click('Toggle actions')
  await wait(900)
  check((await attr(btn('Toggle actions'), 'aria-expanded')) === 'true', 'Bloom opens')
  await click('Camera')
  check((await attr(btn('Toggle actions'), 'aria-expanded')) === 'false', 'Bloom selection')
  await q('.lit-cards button')
    .first()
    .hover({ position: { x: 20, y: 40 } })
  await wait(500)
  check(!(await attr(q('.lit').first(), 'style')).includes('rotateX(0deg)'), 'Focus tilt')
  for (const text of ['Busy', 'Away', 'Offline', 'Available']) {
    await q('.status-badge').click()
    check((await q('.status-badge').innerText()).startsWith(text), 'Pulse ' + text)
  }
  record('All 15 direct interactions passed')
}
async function testControlCases() {
  await open('Rise')
  await select('Split by', 'Line')
  check((await q('dialog .phrase span').count()) === 2, 'Line grouping')
  await select('Split by', 'Character')
  check((await q('dialog .phrase span').count()) === 23, 'Character grouping')
  await setRange('stagger', 500)
  await setRange('delay', 2000)
  await setRange('duration', 3000)
  await click('Replay')
  await wait(100)
  check(
    (await q('.transport .mono').innerText()).includes('16000 ms'),
    'Timeline includes delay and all 22 stagger offsets',
  )
  await setRange('stagger', 0)
  await setRange('delay', 0)
  await setRange('duration', 0)
  check(
    (await q('dialog .phrase span')
      .last()
      .evaluate((x) => x.style.opacity)) === '1',
    'Synchronous zero duration',
  )
  await select('Start on', 'Manual')
  await click('Replay')
  await close()
  await open('Orbit')
  await pane.locator('input[type=text]').fill('EXPERIMENT • ROTATE •')
  await setRange('radius', 65)
  check(
    (
      await scene
        .locator('textPath')
        .innerText()
        .catch(() => scene.locator('textPath').textContent())
    ).includes('ROTATE'),
    'Orbit copy',
  )
  for (const speed of ['0.25×', '0.5×', '1×', '1.5×', '2×']) await select('Playback speed', speed)
  await close()
  await open('Veil')
  for (const direction of ['Right', 'Left', 'Up', 'Down']) {
    await select('Direction', direction)
    await setRange('duration', 0)
    await setRange('delay', 0)
    const transform = await attr(scene.locator('.veil-button span'), 'style')
    check(transform.includes('100%'), 'Mask ' + direction)
  }
  await close()
  await open('Trace')
  await select('Underline', 'Double')
  check((await scene.locator('i').count()) === 6, 'Double lines')
  await select('Underline', 'Center')
  await close()
  await open('Drift')
  await select('Rows', '2')
  await select('Direction', 'Right')
  check((await scene.locator('.reel>div').count()) === 2, 'Alternating rows')
  await close()
  await open('Pulse')
  await select('Availability', 'Offline')
  check((await scene.locator('.status-badge i').count()) === 0, 'Offline stops pulse')
  await close()
  await open('Flow')
  await setRange('stiffness', 250)
  await setRange('damping', 18)
  await setRange('blur', 11)
  for (const easing of ['Linear', 'Ease In', 'Ease Out', 'Ease In Out', 'Custom', 'Spring'])
    await select('Easing', easing)
  await q('dialog input[type=color]').first().fill('#dedede')
  check(
    (await scene.evaluate((el) => getComputedStyle(el).getPropertyValue('--bg'))).trim() === '#dedede',
    'Live appearance change',
  )
  await setRange('delay', 250)
  await setRange('duration', 600)
  await select('Playback speed', '0.5×')
  await click('Replay')
  await wait(175)
  const time = await q('.transport .mono span').last().innerText()
  check(time.includes('850 ms') && parseInt(time) < 250, 'Half-speed initial delay')
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  record('Property variations, boundaries, timing, keyboard dismissal passed')
}
async function testTouch() {
  const phone = await browser.newPage({
    viewport: { width: 390, height: 840 },
    isMobile: true,
    hasTouch: true,
  })
  listen(phone)
  await phone.goto(base, { waitUntil: 'networkidle' })
  const screen = await phone.context().newCDPSession(phone)
  const show = async (selector) => {
    const loc = phone.locator(selector).first()
    const id = {'.slider':'glide','.inspector':'lens','.panels':'muse','.reel':'drift','.radial':'bloom'}[selector]
    await phone.locator('.scene.'+id).evaluate((node) => node.scrollIntoView({ block: 'center' }))
    await loc.waitFor()
    await phone.waitForTimeout(250)
    return loc
  }
  const swipe = async (selector, inspect) => {
    const loc = await show(selector),
      { x, y, width, height } = await loc.boundingBox()
    const touch = async (type, ratio) =>
      screen.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: type === 'touchEnd' ? [] : [{ x: x + width * ratio, y: y + height * 0.5 }],
      })
    await touch('touchStart', 0.77)
    for (let j = 0; j <= 8; j++) await touch('touchMove', 0.77 - j * 0.06)
    await phone.waitForTimeout(410)
    if (inspect) await inspect(loc)
    await touch('touchEnd', 0)
  }
  await phone.getByRole('button', { name: 'Saved', exact: true }).tap()
  check(
    (await phone.locator('.dock button').nth(3).getAttribute('aria-pressed')) === 'true',
    'Touch Flow',
  )
  await swipe('.slider')
  check(
    (await phone.locator('.slider img:last-of-type').getAttribute('alt')) === 'Riviera',
    'Glide swipe',
  )
  await swipe('.inspector', async (loc) =>
    check((await loc.locator('.loupe').boundingBox()).width > 130, 'Touch Lens'),
  )
  await show('.panels')
  await phone.locator('.panels>button').nth(3).tap()
  check(
    (await phone.locator('.panels>button').nth(3).getAttribute('aria-pressed')) === 'true',
    'Touch Muse',
  )
  await swipe('.reel')
  await show('.radial')
  await phone.locator('.hub').tap()
  await phone.waitForTimeout(1000)
  const cards = await phone.locator('.radial').evaluate((el) => {
    const rect = el.getBoundingClientRect()
    return [...el.children].every((b) => {
      let p = b.getBoundingClientRect()
      return p.left >= rect.left && p.right <= rect.right && p.top >= rect.top && p.bottom <= rect.bottom
    })
  })
  check(cards, 'Bloom stays inside phone frame')
  await phone.screenshot({ path: path.join(dir, 'touch.png') })
  await phone.close()
  record('Emulated touch gestures passed')
}
async function testReduced() {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload({ waitUntil: 'networkidle' })
  await q('.scene.rise').scrollIntoViewIfNeeded()
  await wait(300)
  check(
    +(await q('.phrase span')
      .last()
      .evaluate((el) => getComputedStyle(el).opacity)) === 1,
    'Reduced rise',
  )
  await q('.scene.orbit').scrollIntoViewIfNeeded()
  await wait(250)
  const rot = () => q('.seal svg').first().getAttribute('style')
  const a = await rot()
  await wait(300)
  check(a === (await rot()), 'Reduced orbit')
  await q('.scene.pulse').scrollIntoViewIfNeeded()
  await wait(200)
  check((await q('.status-badge i').count()) === 0, 'Reduced pulse')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  record('Reduced motion passed')
}
try {
  await reload()
  const all = {
    sizes: testSizes,
    interactions: testInteractions,
    presets: testPresets,
    controls: testControlCases,
    touch: testTouch,
    reduced: testReduced,
    ui: testUI,
  }
  for (const name of (process.env.LAB_TESTS ? process.env.LAB_TESTS.split(',') : Object.keys(all))) await all[name]()
  check(errors.length === 0, 'No browser warnings, page errors or failed requests')
} catch (e) {
  await shot('failure')
  console.error(e)
  errors.push(String(e))
  process.exitCode = 1
} finally {
  record(report.length + ' assertions. ' + errors.length + ' errors.')
  console.log([...new Set(errors)].slice(0, 10))
  await writeFile(path.join(dir, 'report.json'), JSON.stringify({ report, errors, notes }, null, 2))
  await browser.close()
  if(server) await server.close()
}
