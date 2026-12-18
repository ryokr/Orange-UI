import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({root:'demo',preview:{host:'127.0.0.1',port:4189}})
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const page=await browser.newPage()
 page.setDefaultTimeout(3000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e);console.error(e)})
 await page.goto(new URL("./Orange-UI.html",import.meta.url).href)
 await page.getByText("Trigger Toast").waitFor()
 await page.goto(server.resolvedUrls.local[0])
 const trigger=page.getByText('Trigger Toast').locator('..')
 assert.equal(await trigger.evaluate(el=>getComputedStyle(el).height),'32px')
 await trigger.click()
 await page.locator('.ui-toast').waitFor()
 const box=await page.getByLabel("Demo Theme Mode").boundingBox()
 await page.mouse.click(box.x+box.width*0.85,box.y+box.height/2)
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light')
 for(const width of [1280,390]){
   await page.setViewportSize({width,height:850})
   console.log(width,await page.evaluate(()=>document.documentElement.scrollWidth))
   await page.screenshot({path:'preview-'+width+'.png'})
 }
 await page.getByText('Icons',{exact:true}).click()
 await page.locator('.glyphs button').first().waitFor()
 console.log(await page.locator('.glyphs button').count(),'icons')
 await page.getByText('Regular',{exact:true}).click()
 await page.getByLabel('Filter icons').fill('settings')
 await page.locator('.glyphs .ui-icon-filled').first().waitFor()
 assert.deepEqual(errors,[])
}finally{await browser.close();await server.close()}
