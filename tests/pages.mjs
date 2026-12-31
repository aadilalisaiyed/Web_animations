import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { chromium } from 'playwright'

// Emulate each GitHub Pages source with static files only. There is no Vite
// request handler here that could accidentally make a development entry work.
const url = 'https://example.test/Web_animations/'
const browser = await chromium.launch({ channel: process.env.LAB_BROWSER || 'chrome' })
try {
  for (const directory of ['.', 'docs']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 980 } })
    const errors = []
    page.setDefaultTimeout(9000)
    page.on('pageerror', (error) => errors.push(error.message))
    await page.route('**/*', async (route) => {
      const target = route.request().url()
      const name = target.slice(url.length) || 'index.html'
      const file = resolve(directory, name)
      const allowed = directory === '.' ? resolve('docs') : resolve(directory)
      if (
        !target.startsWith(url) ||
        (file !== resolve(directory, 'index.html') && !file.startsWith(allowed + sep)) ||
        !existsSync(file)
      ) {
        errors.push(target)
        return route.fulfill({ status: 404 })
      }
      await route.fulfill({ path: file })
    })
    await page.goto(url, { waitUntil: 'networkidle' })
    assert.deepEqual(errors, [])
    assert.equal(page.url(), url)
    assert.equal(await page.locator('.card').count(), 15)
    for (let n = 0; n < 15; n += 3) {
      await page.locator('.card').nth(n).evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await page.locator('.scene').nth(n).locator(':scope > *').first().waitFor({ state: 'attached' })
    }
    await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())))
    await page.getByRole('button', { name: 'Expand Flow' }).click()
    await page.getByRole('button', { name: 'View Prompt' }).click()
    assert.match(await page.locator('dialog pre').innerText(), /Build Flow/)
    assert.deepEqual(errors, [])
    await page.close()
    console.log('Passed Pages source', directory, 'at', url)
  }
} finally {
  await browser.close()
}
