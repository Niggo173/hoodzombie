import {test,expect} from '@playwright/test';
import reference from '../../src/content/imported/gameplay-0.9.2-reference.json' with {type:'json'};
import feed from '../../src/content/imported/gameplay-0.9.2-v2.json' with {type:'json'};

test('complete research, settlement and purchase references retain configured costs and locks',async({page,baseURL})=>{
  for(const lang of ['de','en']){
    await page.goto(`${baseURL}/${lang}/wiki/research/`);
    await expect(page.locator('[data-reference=technologies] tbody tr')).toHaveCount(38);
    await expect(page.locator('[data-reference=technologies] .blocked')).toHaveCount(16);
    for(const entry of reference.technologies){
      const row=page.locator(`[data-reference=technologies] [data-record-id=${entry.id}]`);
      await expect(row.locator('th')).toContainText(entry.name[lang==='de'?'de_de':'en_us']);
      for(const price of entry.cost)await expect(row.locator('td').first()).toContainText(new Intl.NumberFormat(lang==='de'?'de-DE':'en-GB').format(price.count));
    }
    await page.goto(`${baseURL}/${lang}/wiki/settlement/`);await expect(page.locator('[data-reference=levels] tbody tr')).toHaveCount(8);
    let rows=0;let locked=0;
    for(const slug of ['catalog-arms','catalog-medical','catalog-supplies','catalog-services']){
      await page.goto(`${baseURL}/${lang}/wiki/${slug}/`);
      rows+=await page.locator('[data-reference=catalog] tbody tr').count();locked+=await page.locator('[data-reference=catalog] .blocked').count();
    }
    expect(rows).toBe(77);expect(locked).toBe(5);
    await page.goto(`${baseURL}/${lang}/wiki/npc-classes/`);await expect(page.locator('[data-reference=npcClasses] tbody tr')).toHaveCount(6);
    await page.goto(`${baseURL}/${lang}/wiki/vehicles/`);await expect(page.locator('[data-reference=vehicles] tbody tr')).toHaveCount(3);
    await page.goto(`${baseURL}/${lang}/wiki/backpacks/`);await expect(page.locator('[data-reference=backpacks] tbody tr')).toHaveCount(5);
  }
});

test('default keys, commands and complete local launcher remain usable on mobile and ultrawide',async({page,baseURL})=>{
  for(const width of [390,3440]){
    await page.setViewportSize({width,height:width===3440?1440:844});
    for(const lang of ['de','en']){
      await page.goto(`${baseURL}/${lang}/wiki/controls/`);
      await expect(page.locator('[data-keybindings] tbody tr')).toHaveCount(14);await expect(page.locator('[data-commands] tbody tr')).toHaveCount(9);
      for(const entry of feed.keybindings)await expect(page.locator(`[data-keybinding-id=${entry.id}]`)).toContainText(entry.key);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      await page.goto(`${baseURL}/${lang}/wiki/research/`);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      await page.goto(`${baseURL}/${lang}/launcher/`);await expect(page.locator('.setup-steps li')).toHaveCount(6);await expect(page.locator('.launcher-version-context')).toContainText('0.5.1');await expect(page.locator('.launcher-version-context')).toContainText('37');
    }
  }
});
