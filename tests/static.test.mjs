import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { root } from '../tools/workspace.mjs';
import { auditOutput } from '../tools/audit-scope.mjs';
const out=process.env.TEST_BUILD_DIR||'dist';const directory=resolve(root,out);
test('all generated internal links, fragments and asset references resolve',async()=>{
  const meta=JSON.parse(await readFile(resolve(directory,'site-config.json'),'utf8'));const base=meta.basePath;
  const pages=[];async function walk(dir){for(const name of await readdir(dir,{withFileTypes:true})){const path=resolve(dir,name.name);if(name.isDirectory())await walk(path);else if(name.name.endsWith('.html'))pages.push(path)}}await walk(directory);
  const errors=[];const cache=new Map();const get=async path=>{if(!cache.has(path))cache.set(path,await readFile(path,'utf8'));return cache.get(path)};
  for(const page of pages){
    const html=await get(page);const rel=page.slice(directory.length+1).replaceAll('\\','/').replace(/index\.html$/,'');const pageURL=new URL(base+rel,'https://build.invalid');
    assert.match(html,/<h1(?:\s|>)/,`No h1 in ${rel}`);assert.match(html,/<html[^>]+lang="(?:de|en)"/,`No language in ${rel}`);
    const urls=[...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1]);
    for(const srcset of html.matchAll(/srcset="([^"]+)"/g))urls.push(...srcset[1].split(',').map(p=>p.trim().split(/\s/)[0]));
    for(const value of urls){
      if(/^(?:https?:|mailto:|data:|tel:)/.test(value))continue;
      const url=new URL(value.replaceAll('&amp;','&'),pageURL);if(!url.pathname.startsWith(base)){errors.push(`${rel}: escaped base ${value}`);continue}
      let path=resolve(directory,decodeURIComponent(url.pathname.slice(base.length)));if(url.pathname.endsWith('/'))path=resolve(path,'index.html');
      const info=await stat(path).catch(()=>null);if(!info?.isFile()){errors.push(`${rel}: missing ${value}`);continue}
      if(url.hash&&path.endsWith('.html')){const target=await get(path);const anchor=decodeURIComponent(url.hash.slice(1));if(!target.includes(`id="${anchor}"`))errors.push(`${rel}: missing fragment ${value}`)}
    }
  }
  assert.deepEqual(errors,[]);assert.ok(pages.length>=80);console.log(`Crawled ${pages.length} HTML pages under ${base}`);
});
test('publication output has no payloads or private data',()=>auditOutput(out));
