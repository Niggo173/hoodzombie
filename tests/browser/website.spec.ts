import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
import { wikiArticles } from '../../src/content/wiki';
import { news } from '../../src/content/project';
const pages=['','game','features','launcher','wiki','news','patchnotes','gallery','server','faq','about','privacy','contact','legal','launcher/application'];
const path=(base:string,slug:string)=>`${base}/${slug}`;

test('all direct URLs render without script, image or external request errors',async({page,baseURL})=>{
  const failures:string[]=[];const origin=new URL(baseURL!).origin;
  page.on('pageerror',e=>failures.push(e.message));page.on('console',m=>{if(m.type()==='error')failures.push(m.text())});
  page.on('request',req=>{if(!req.url().startsWith(origin)&&!req.url().startsWith('data:'))failures.push(`External request: ${req.url()}`)});
  const slugs=[...pages,...wikiArticles.map(a=>`wiki/${a.id}`),...news.map(a=>`news/${a.id}`)];
  for(const lang of ['de','en'])for(const slug of slugs){const response=await page.goto(path(baseURL!,`${lang}/${slug?slug+'/':''}`));expect(response?.status()).toBe(200);await expect(page.locator('h1')).toBeVisible();expect(await page.locator('html').getAttribute('lang')).toBe(lang);await page.locator('.site-footer').scrollIntoViewIfNeeded();const broken=await page.locator('img[src]').evaluateAll(imgs=>imgs.map(i=>i as HTMLImageElement).filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src));expect(broken,`${lang}/${slug}`).toEqual([])}
  await page.reload();await expect(page.locator('h1')).toBeVisible();expect(failures).toEqual([]);
});

test('language detection, manual persistence and translated deep links',async({page,baseURL})=>{
  await page.goto(path(baseURL!,'de/wiki/helicopter/'));await page.locator('[data-language=en]').click();await expect(page).toHaveURL(/\/en\/wiki\/helicopter\/$/);await expect(page.locator('html')).toHaveAttribute('lang','en');expect(await page.evaluate(()=>localStorage.getItem('hz.lang'))).toBe('en');
  await page.goto(path(baseURL!,''));await expect(page).toHaveURL(/\/en\/$/);
  await page.goto(path(baseURL!,'de/'));await expect(page.locator('html')).toHaveAttribute('lang','de');
});

test('bilingual full-text wiki search, categories, empty state and reset',async({page,baseURL})=>{
  await page.goto(path(baseURL!,'de/wiki/'));const query=page.locator('#wiki-query');await query.fill('helicopter');await expect(page.locator('.wiki-card:visible')).not.toHaveCount(0);await expect(page.locator('.wiki-card:visible').filter({hasText:'Helikopter'})).not.toHaveCount(0);
  await query.fill('Kanister');await expect(page.locator('.wiki-card:visible')).not.toHaveCount(0);
  await query.fill('xyzneverfoundabc');await expect(page.locator('[data-empty]')).toBeVisible();await page.locator('button[type=reset]').click();await expect(page.locator('.wiki-card:visible')).toHaveCount(wikiArticles.length);
  await page.locator('[data-category=vehicles]').click();await expect(page.locator('.wiki-card:visible')).toHaveCount(wikiArticles.filter(a=>a.category==='vehicles').length);await page.reload();await expect(page.locator('[data-category=vehicles]')).toHaveAttribute('aria-pressed','true');
});

test('news, product patchnotes and FAQ filters',async({page,baseURL})=>{
  for(const [slug,filter,selector]of [['news','launcher','.news-card'],['patchnotes','website','.release'],['faq','technical','.faq-item']]){await page.goto(path(baseURL!,`en/${slug}/`));await page.locator(`[data-filter=${filter}]`).click();await expect(page.locator(`${selector}:visible`)).not.toHaveCount(0);expect(await page.locator(`${selector}:visible`).evaluateAll((items,expected)=>items.every(i=>(i as HTMLElement).dataset.filterItem===expected),filter)).toBe(true)}
  const details=page.locator('.faq-item:visible').first();await details.locator('summary').click();await expect(details).toHaveAttribute('open','');
});

test('gallery keyboard, focus return, filters and touch swipe',async({page,baseURL})=>{
  await page.goto(path(baseURL!,'en/gallery/'));const first=page.locator('[data-gallery]').first();await first.click();await expect(page.locator('dialog')).toBeVisible();await expect(page.locator('[data-gallery-title]')).toHaveText('Nightfall');await page.keyboard.press('ArrowRight');await expect(page.locator('[data-gallery-title]')).toHaveText('Outbreak');await page.keyboard.press('ArrowLeft');await expect(page.locator('[data-gallery-title]')).toHaveText('Nightfall');
  await page.locator('[data-gallery-image]').dispatchEvent('touchstart',{changedTouches:[{identifier:0,clientX:240,clientY:100}]});await page.locator('[data-gallery-image]').dispatchEvent('touchend',{changedTouches:[{identifier:0,clientX:100,clientY:110}]});await expect(page.locator('[data-gallery-title]')).toHaveText('Outbreak');await page.keyboard.press('Escape');await expect(page.locator('dialog')).not.toBeVisible();await expect(first).toBeFocused();
  await page.locator('[data-filter=launcher]').click();await expect(page.locator('.gallery-item:visible')).toHaveCount(1);await page.locator('[data-gallery]:visible').click();await expect(page.locator('[data-gallery-counter]')).toHaveText('01 / 01');
});

test('mobile navigation, keyboard controls and motion preferences',async({page,baseURL})=>{
  await page.setViewportSize({width:390,height:844});await page.goto(path(baseURL!,'de/'));const menu=page.locator('.menu-toggle');await menu.click();await expect(menu).toHaveAttribute('aria-expanded','true');await expect(page.locator('#main-nav')).toBeVisible();await page.keyboard.press('Escape');await expect(menu).toHaveAttribute('aria-expanded','false');await expect(menu).toBeFocused();await menu.click();await page.locator('#main-nav a').filter({hasText:'Wiki'}).first().click();await expect(page).toHaveURL(/\/de\/wiki\/$/);
  await page.goto(path(baseURL!,'de/'));await page.locator('.effects-toggle').click();await expect(page.locator('html')).toHaveAttribute('data-effects','off');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-effects','off');
  await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>localStorage.removeItem('hz.effects'));await page.reload();await expect(page.locator('.atmosphere')).toBeHidden();await expect(page.locator('html')).toHaveAttribute('data-effects','off');
});

test('responsive matrix without horizontal overflow or hero overlap',async({page,baseURL},testInfo)=>{
  const sizes=[[1280,720],[1366,768],[1920,1080],[2560,1440],[3440,1440],[3840,2160],[5120,1440],[768,1024],[1024,1366],[360,800],[390,844],[430,932]];
  await mkdir('artifacts/screenshots',{recursive:true});
  for(const [width,height]of sizes){await page.setViewportSize({width,height});await page.goto(path(baseURL!,'de/'));await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} home overflow`).toBe(true);const copy=await page.locator('.hero-copy').boundingBox();const bottom=await page.locator('.hero-bottom').boundingBox();expect(copy!.y+copy!.height,`${width} copy intersects footer`).toBeLessThanOrEqual(bottom!.y+1);await expect(page.locator('.hero-actions .primary')).toBeVisible();if(testInfo.project.name==='root')await page.screenshot({path:`artifacts/screenshots/home-${width}x${height}.png`});
    if([360,768,1280,3440].includes(width))for(const slug of ['wiki','launcher','features','patchnotes','gallery','faq','launcher/application']){await page.goto(path(baseURL!,`de/${slug}/`));expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${slug} overflow`).toBe(true)}
  }
});

test('representative pages meet WCAG A/AA automated checks',async({page,baseURL})=>{
  for(const slug of ['','wiki/','launcher/','gallery/','launcher/application/']){await page.goto(path(baseURL!,`en/${slug}`));const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(result.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>n.target)})),slug).toEqual([])}
});

test('designed 404 and no public download/login actions',async({page,baseURL})=>{
  const response=await page.goto(path(baseURL!,'missing-page/'));expect(response?.status()).toBe(404);await expect(page.locator('h1')).toContainText('Keine Spur');await page.goto(path(baseURL!,'en/launcher/'));expect(await page.locator('a[href$=".exe"],form[action*=login],input[type=password]').count()).toBe(0);
});

