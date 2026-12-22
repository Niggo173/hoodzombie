import {test,expect} from '@playwright/test';
import {loadEnv} from 'vite';
import {readOperator} from '../../src/operator';

const operator=readOperator({...loadEnv('production',process.cwd(),''),...process.env},true)!;
test('approved build-time operator details, privacy and bilingual navigation remain accessible',async({page,baseURL})=>{
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:900});
    for(const lang of ['de','en']){
      for(const slug of ['legal','privacy','contact']){
        const response=await page.goto(`${baseURL}/${lang}/${slug}/`);
        expect(response?.status()).toBe(200);
        const block=page.locator('#operator');
        await expect(block).toContainText(operator.ownerName);
        await expect(block).toContainText(operator.postalAddress);
        await expect(block.locator('a')).toHaveAttribute('href',`mailto:${operator.publicEmail}`);
        await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex, nofollow');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        if(slug==='privacy'){
          await expect(page.locator('.information-article')).toContainText('GitHub');
          await expect(page.locator('.information-article')).toContainText('Google');
          await expect(page.locator('.information-article')).toContainText('Baden-Württemberg');
        }
        const target=lang==='de'?'en':'de';
        await page.locator(`.language-switch[data-language=${target}]`).click();
        await expect(page).toHaveURL(new RegExp(`/${target}/${slug}/$`));
        await expect(page.locator('#operator')).toContainText(operator.publicEmail);
      }
    }
  }
});
