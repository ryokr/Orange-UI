import { createRequire } from 'node:module'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const server = await preview({ root: 'demo', preview: { host: '127.0.0.1', port: 4189 } })
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
try {
   const page = await browser.newPage()
   page.setDefaultTimeout(8000)
   const errors = []
   page.on('pageerror', (e) => {
      errors.push(e)
      console.error(e)
   })
   await page.goto(new URL('../artifacts/Orange-UI.html', import.meta.url).href)
   await page.getByRole('heading', { name: 'Orange UI' }).waitFor()
   await page.goto(server.resolvedUrls.local[0])
   for (const width of [320, 390, 750, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      const bar = page.locator('.topbar')
      assert.equal(await bar.locator('.topbar-tools a').count(), 2)
      assert.ok(await bar.evaluate((el) => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().right <= innerWidth))
   }
   const explore = page.getByRole('link', { name: /Explore components/ })
   const colors = (el) => [getComputedStyle(el).color, getComputedStyle(el).backgroundColor]
   for (const theme of ['light', 'dark']) {
      await page.mouse.move(0, 0)
      await page.evaluate((mode) => {
         document.documentElement.dataset.theme = mode
      }, theme)
      const normal = await explore.evaluate(colors)
      assert.notEqual(normal[0], normal[1])
      await explore.hover()
      assert.deepEqual(await explore.evaluate(colors), normal, theme + ' explore hover')
   }
   await page.getByLabel('Aurora palette').click()
   assert.equal(await page.locator('html').getAttribute('data-color-theme'), 'aurora')
   const spread = page.getByRole('slider', { name: 'Bloom spread' })
   const petal = page.locator('.orb > div').first()
   const startTransform = await petal.evaluate((el) => el.style.transform)
   await spread.press('ArrowRight')
   assert.equal(await spread.getAttribute('aria-valuenow'), '47')
   const changedTransform = await petal.evaluate((el) => el.style.transform)
   assert.notEqual(changedTransform, startTransform)
   await page.getByLabel('Rotate bloom').click()
   assert.equal(await petal.evaluate((el) => el.style.transform), changedTransform)
   await page.waitForFunction(() => document.querySelector('.orb')?.style.animationPlayState === 'running')
   await page.locator('#lab').scrollIntoViewIfNeeded()
   await page.locator('footer').scrollIntoViewIfNeeded()
   await page.waitForFunction(() => document.querySelector('.orb')?.style.animationPlayState === 'paused')
   await page.evaluate(() => window.scrollTo(0, 0))
   await page.getByRole('button', { name: 'Replay motion' }).click()
   await page.waitForFunction(() => document.querySelector('.score').getAnimations({ subtree: true }).length > 0)
   await page.getByRole('radio', { name: 'Wave' }).press('ArrowRight')
   await page.waitForFunction(() => document.querySelector('input[aria-label=Pulse]')?.checked)
   const bloom = page.locator('.bloom')
   const scale = (el) => getComputedStyle(el).transform
   await page.evaluate(() => window.scrollTo(0, 0))
   await page.waitForFunction(() => window.scrollY === 0)
   const initialBloom = await bloom.evaluate(scale)
   for (let pass = 0; pass < 2; pass++) {
      await page.evaluate(() => window.scrollTo(0, document.querySelector('.landing').offsetHeight + 64 - 160))
      await page.waitForFunction(() => document.querySelector('.opening').getBoundingClientRect().top < 300 && window.scrollY > 1000)
      await page.waitForFunction((initial) => getComputedStyle(document.querySelector('.bloom')).transform === initial, initialBloom)
      await page.mouse.move(8, 400)
      await page.mouse.wheel(0, 320)
      await page.waitForFunction(() => window.scrollY < 200)
      await page.waitForFunction(() => Math.abs(window.scrollY - 160) < 3)
   }
   await page.mouse.wheel(0, -320)
   await page.waitForFunction(() => Math.abs(window.scrollY - (document.querySelector('.landing').offsetHeight + 64 - 160)) < 4)
   await page.emulateMedia({ reducedMotion: 'reduce' })
   await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
   await page.mouse.wheel(0, 120)
   await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
   assert.ok(await page.evaluate(() => window.scrollY > 200))
   await page.getByRole('button', { name: 'Replay motion' }).waitFor({ state: 'hidden' })
   await page.getByRole('radio', { name: 'Pulse' }).press('ArrowRight')
   await page.waitForFunction(() => document.querySelector('.score i:nth-child(17)')?.style.transform.includes('rotate(21deg)'))
   await page.locator('.finishes button').last().click()
   assert.equal(await page.locator('html').getAttribute('data-color-theme'), 'cherry')
   await page.getByRole('button', { name: 'Preview rocket' }).click()
   await page.getByRole('switch', { name: 'Use filled icon' }).click()
   await page.getByRole('slider', { name: 'Icon size' }).press('ArrowRight')
   await page.waitForFunction(() =>
      document.querySelector('.marks code')?.textContent.includes('PATHS.rocket} width={100} height={100} active'),
   )
   await page.getByLabel('Aurora palette').click()
   await page.waitForFunction(() => document.querySelector('.console button[disabled]'))
   await page.getByRole('switch', { name: 'Disabled' }).click()
   assert.equal(await page.locator('.sample button').isDisabled(), true)
   await page.getByRole('link', { name: 'API', exact: true }).click()
   await page.locator('.api-doc section tbody').waitFor()
   await page.getByRole('rowheader', { name: 'onIntent' }).waitFor()
   await page.locator('.api-preview').getByRole('button', { name: 'Save changes' }).click()
   await page.locator('.api-preview').getByRole('button', { name: 'Undo' }).waitFor()
   await page.getByRole('button', { name: 'Code', exact: true }).click()
   await page.getByText('ButtonDemo', { exact: true }).waitFor()
   await page.locator('.api-doc td a').filter({ hasText: 'ButtonVariant' }).click()
   await page.waitForURL('**/#api/ButtonVariant')
   await page.getByText('import type', { exact: false }).first().waitFor()
   await page.keyboard.press('/')
   assert.equal(await page.getByRole('searchbox', { name: 'Find an export' }).evaluate((el) => el === document.activeElement), true)
   const finder = page.getByRole('searchbox', { name: 'Find an export' })
   await finder.fill('pill')
   const results = page.locator('.api-list a')
   const before = await results.allTextContents()
   await page.locator('.api-list a[href="#api/Progress"]').click()
   await page.getByRole('progressbar', { name: 'Upload' }).waitFor()
   assert.equal(await finder.inputValue(), 'pill')
   assert.deepEqual(await results.allTextContents(), before)
   await page.locator('.api-list a[href="#api/PillSlider"]').click()
   await page.getByRole('slider', { name: 'Vertical level' }).waitFor()
   assert.equal(await finder.inputValue(), 'pill')
   const volume = page.getByRole('slider', { name: 'Volume', exact: true })
   await volume.press('ArrowRight')
   assert.equal(await volume.getAttribute('aria-valuetext'), '65 percent')
   assert.equal(await finder.getAttribute('aria-controls'), 'api-results')
   await finder.fill('PlaybackControls')
   const position = page.getByRole('slider', { name: 'Position' })
   await page.getByRole('button', { name: 'Back 10 seconds' }).click()
   assert.equal(await position.getAttribute('aria-valuenow'), '35')
   await page.getByRole('button', { name: 'Forward 30 seconds' }).click()
   assert.equal(await position.getAttribute('aria-valuenow'), '65')
   await finder.fill('DataTable')
   assert.equal(await finder.inputValue(), 'DataTable')
   await page.getByRole('heading', { name: 'DataTable' }).waitFor()
   assert.equal(await page.locator('.api-doc section tbody tr').count(), 6)
   await page.locator('.api-code .kw').first().waitFor()
   await page.getByText('Full module · Navigation.d.ts').click()
   await page.getByRole('button', { name: 'Copy declarations' }).waitFor()
   await page.getByRole('link', { name: 'Components', exact: true }).click()
   const trigger = page.getByText('Trigger Toast').locator('..')
   assert.equal(await trigger.evaluate((el) => getComputedStyle(el).height), '32px')
   await trigger.click()
   await page.locator('.ui-toast').waitFor()
   const box = await page.getByLabel('Demo Theme Mode').boundingBox()
   await page.mouse.click(box.x + box.width * 0.85, box.y + box.height / 2)
   assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
   for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 850 })
      console.log(width, await page.evaluate(() => document.documentElement.scrollWidth))
      await page.screenshot({ path: 'artifacts/preview-' + width + '.png' })
   }
   await page.getByText('Icons', { exact: true }).click()
   await page.locator('.glyphs button').first().waitFor()
   console.log(await page.locator('.glyphs button').count(), 'icons')
   await page.getByText('Regular', { exact: true }).click()
   await page.getByLabel('Filter icons').fill('settings')
   await page.locator('.glyphs .ui-icon-filled').first().waitFor()
   await page.getByText('Patterns', { exact: true }).click()
   for (const selector of ['.ui-btn--primary', '.ui-seg .ui-pill-fill', '.ui-pill--setting .ui-pill-fill']) {
      const image = await page
         .locator(selector)
         .first()
         .evaluate((el) => getComputedStyle(el).backgroundImage)
      assert.match(image, /linear-gradient/)
   }
   await page.getByRole('switch', { name: 'Auto sync' }).click()
   await page.getByText('Sync paused.', { exact: false }).waitFor()
   const limit = page.getByRole('slider', { name: 'Limit' })
   await limit.press('ArrowRight')
   await page.getByText('140 MB', { exact: true }).waitFor()
   await page.getByRole('button', { name: 'Favorite Amber' }).click()
   await page.getByRole('radio', { name: 'All files' }).press('ArrowRight')
   await page.waitForFunction(() => document.querySelector('input[aria-label=Favorites]')?.checked)
   assert.equal(await page.locator('tbody tr').count(), 3)
   await page.getByRole('radio', { name: 'Favorites' }).press('ArrowLeft')
   await page.getByRole('button', { name: 'Size' }).click()
   assert.equal(await page.locator('tbody td').first().textContent(), 'Stone')
   await page.getByText('Next', { exact: true }).click()
   assert.equal(await page.locator('tbody td').first().textContent(), 'Cherry')
   await page.getByLabel('Filter files').fill('unknown')
   await page.getByText('No results').waitFor()
   await page.getByText('Storage details').click()
   await page.locator('.ui-pop').waitFor()
   await page.keyboard.press('Escape')
   await page.getByText('Edit profile').click()
   const reveal = page.getByText('Show', { exact: true })
   await reveal.hover()
   assert.notEqual((await reveal.evaluate(colors))[1], 'rgba(0, 0, 0, 0)')
   await reveal.click()
   assert.equal(await page.getByLabel('Password', { exact: true }).getAttribute('type'), 'text')
   await page.keyboard.press('Escape')
   await page.locator('.ui-drawer').waitFor({ state: 'detached' })
   assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Edit profile')
   await page.getByText('Edit profile').click()
   await page.getByLabel('Display name').fill('Alex')
   await page.getByText('Save changes').click()
   await page.getByText('Edit profile').click()
   assert.equal(await page.getByLabel('Display name').inputValue(), 'Alex')
   await page.getByText('Cancel', { exact: true }).click()
   await page.getByRole('tab', { name: 'Files' }).press('ArrowRight')
   await page.getByLabel('Engineering', { exact: true }).check()
   await page.getByRole('button', { name: 'Remove Engineering' }).click()
   await page.getByText('Loading preview').click()
   await page.locator('.ui-spin').waitFor()
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
   await page.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
   const issues = []
   for (const [theme, width] of [
      ['light', 390],
      ['dark', 1280],
   ]) {
      await page.setViewportSize({ width, height: 870 })
      await page.evaluate((theme) => {
         document.documentElement.dataset.theme = theme
         document.documentElement.dataset.colorTheme = 'orange'
      }, theme)
      for (const [hash, title] of Object.entries({
         home: 'Orange UI',
         components: 'Component playground',
         icons: 'Fluent icons',
         api: 'API reference',
         patterns: 'Workspace',
      })) {
         await page.evaluate((hash) => {
            location.hash = hash
         }, hash)
         await page.getByRole('heading', { level: 1, name: title }).waitFor()
         assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), hash)
         const result = await page.evaluate(async () =>
            (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target.join(''), v.nodes[0].failureSummary]),
         )
         if (result.length) issues.push([theme, hash, result])
      }
   }
   console.log(JSON.stringify(issues))
   assert.deepEqual(issues, [])
   assert.deepEqual(errors, [])
} finally {
   await browser.close()
   await server.close()
}
