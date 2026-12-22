import { test, expect } from '@playwright/test';
test('effective 150/200 percent layouts and high pixel density remain usable',async({browser,baseURL},testInfo)=>{
  for(const [width,height,dpr]of [[960,540,2],[1720,720,2],[1280,720,1.5],[390,844,2]]){
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:dpr});const page=await context.newPage();
    for(const slug of ['', 'wiki/', 'launcher/']){await page.goto(`${baseURL}/de/${slug}`);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await expect(page.locator('h1')).toBeVisible()}
    expect(await page.evaluate(()=>devicePixelRatio)).toBe(dpr);
    if(testInfo.project.name==='root')await page.screenshot({path:`artifacts/screenshots/scaling-${width}x${height}-dpr${dpr}.png`});await context.close();
  }
});
test('blocked localStorage leaves the effects control usable for the document',async({page,baseURL})=>{
  await page.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked for explicit test','SecurityError')}})});
  await page.goto(`${baseURL}/de/`);await expect(page.locator('html')).toHaveAttribute('data-effects','on');await page.locator('.effects-toggle').click();await expect(page.locator('html')).toHaveAttribute('data-effects','off');await page.locator('.effects-toggle').click();await expect(page.locator('html')).toHaveAttribute('data-effects','on');
});
test('configured subpath canonical and hreflang stay under the base',async({page,baseURL},testInfo)=>{
  await page.goto(`${baseURL}/en/wiki/helicopter/`);
  if(testInfo.project.name==='subpath'){
    const expected=`${process.env.TEST_CANONICAL_ORIGIN||'https://preview.example.invalid'}${new URL(baseURL!).pathname.replace(/\/$/,'')}`;
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',`${expected}/en/wiki/helicopter/`);await expect(page.locator('link[hreflang=de]')).toHaveAttribute('href',`${expected}/de/wiki/helicopter/`);
  }else expect(await page.locator('link[rel=canonical]').count()).toBe(0);
  await page.goto(`${baseURL}/no-page/`);expect(await page.locator('link[rel=canonical]').count()).toBe(0);
});
