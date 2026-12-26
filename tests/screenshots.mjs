import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
try {
   for (const width of [1280, 390]) {
      const page = await browser.newPage({
         viewport: { width, height: width === 1280 ? 820 : 960 },
         colorScheme: width === 1280 ? 'light' : 'dark',
         reducedMotion: 'no-preference',
      })
      await page.goto(new URL('../artifacts/orange-ui.html', import.meta.url).href)
      await page.getByRole('slider', { name: 'Bloom spread' }).waitFor()
      await page.evaluate(() => document.fonts.ready)
      await page.waitForFunction(() => document.querySelector('.art')?.style.transform === '')
      await page.screenshot({ path: 'docs/' + (width === 1280 ? 'home' : 'mobile') + '.png' })
      await page.close()
   }
} finally {
   await browser.close()
}
