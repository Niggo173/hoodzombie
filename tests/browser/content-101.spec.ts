import {test,expect} from '@playwright/test';
test('current gameplay and unfinished launcher integration remain distinct in both languages',async({page,baseURL})=>{
  for(const lang of ['de','en']){
    await page.goto(`${baseURL}/${lang}/launcher/application/`);const article=page.locator('.information-article');await expect(article).toContainText('0.9.2');await expect(article).toContainText('migration.1');await expect(article).toContainText('0.5.0');await expect(article).toContainText('0.5.1');await expect(article).toContainText(lang==='de'?'noch nicht abgeschlossen':'is not complete');
    await page.goto(`${baseURL}/${lang}/wiki/versions/`);await expect(page.locator('.wiki-article')).toContainText('0.9.2');await expect(page.locator('.wiki-article')).toContainText('migration.1');
    await page.goto(`${baseURL}/${lang}/`);await expect(page.locator('.site-footer')).toContainText('1.0.1');await expect(page.locator('.footer-disclaimer')).toContainText('Not an official Minecraft product');
  }
});
test('AI artwork and historical browser capture have different clear labels',async({page,baseURL})=>{
  for(const lang of ['de','en']){
    await page.goto(`${baseURL}/${lang}/gallery/`);const art=page.locator('[data-gallery][data-category=art]');expect(await art.count()).toBe(2);
    for(const entry of await art.all()){expect(await entry.getAttribute('data-caption')).toContain('ChatGPT');expect(await entry.getAttribute('data-caption')).toContain(lang==='de'?'KI-generierte':'AI-generated')}
    const capture=page.locator('[data-gallery][data-category=launcher]');expect(await capture.getAttribute('data-caption')).toContain('0.4.0');expect(await capture.getAttribute('data-caption')).toContain('FixtureOrange');expect(await capture.getAttribute('data-caption')).toContain(lang==='de'?'Tatsächliche Browser':'Actual browser');
  }
});
test('preferences expire, legacy values migrate once and explicit language URLs remain authoritative',async({page,baseURL})=>{
  await page.goto(`${baseURL}/de/`);await page.locator('[data-language=en]').click();const lifetime=await page.evaluate(()=>Number(localStorage.getItem('hz.lang.expiresAt'))-Date.now());expect(lifetime).toBeGreaterThan(29*86400000);expect(lifetime).toBeLessThanOrEqual(30*86400000);
  await page.evaluate(()=>{localStorage.setItem('hz.lang.expiresAt','1');localStorage.setItem('hz.effects','off');localStorage.setItem('hz.effects.expiresAt','1')});await page.goto(`${baseURL}/de/`);await expect(page.locator('html')).toHaveAttribute('lang','de');await expect(page.locator('html')).toHaveAttribute('data-effects','on');expect(await page.evaluate(()=>localStorage.getItem('hz.lang'))).toBeNull();
  await page.evaluate(()=>localStorage.setItem('hz.effects','off'));await page.reload();await expect(page.locator('html')).toHaveAttribute('data-effects','off');const expires=await page.evaluate(()=>localStorage.getItem('hz.effects.expiresAt'));expect(Number(expires)).toBeGreaterThan(Date.now());await page.reload();expect(await page.evaluate(()=>localStorage.getItem('hz.effects.expiresAt'))).toBe(expires);
});
