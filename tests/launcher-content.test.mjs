import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewLauncherContent} from '../tools/stage-launcher-content.mjs';
import {project} from '../src/config.ts';
const localized=value=>({de:value,en:value});
const fixture=()=>({schemaVersion:2,revision:'explicit-synthetic-test',publishedAt:'2026-12-22T00:00:00Z',releaseInfo:{launcherVersion:'0.5.1',clientVersion:'0.9.2',serverVersion:'0.9.2',minecraftVersion:'1.20.1',forgeVersion:'47.4.32',javaMajor:17,clientJarCount:37,serverJarCount:32},items:[],wiki:[{id:'sample',status:'planned',title:localized('Test fixture'),body:localized('No gameplay claim.')}],guideSteps:[],keybindings:[],commands:[],faq:[]});
test('future launcher metadata cannot promote release status or planned content',()=>{
  const data=fixture();data.releaseInfo.launcherVersion='0.99.0';
  const result=reviewLauncherContent(data);assert.equal(result.candidate.wiki[0].status,'planned');assert.equal(result.review.releaseApproval,'not granted by this adapter');assert.equal(project.launcherVersion,'0.5.1');assert.equal(project.launcherStatus,'local-complete');
});
test('draft, hidden, unlisted and future items never enter the candidate public list',()=>{
  const data=fixture();const item={id:'public',kind:'news',category:'project',status:'approved',visibility:'public',publishedAt:'2026-12-22T00:00:00Z',title:localized('Test'),summary:localized('Fixture'),body:localized('Explicit fixture only.')};
  data.items=[item,{...item,id:'draft',status:'draft'},{...item,id:'hidden',visibility:'hidden'},{...item,id:'unlisted',visibility:'unlisted'},{...item,id:'future',publishedAt:'2099-01-01T00:00:00Z'}];
  const result=reviewLauncherContent(data,{now:Date.parse('2026-12-22T12:00:00Z')});assert.deepEqual(result.candidate.items.map(i=>i.id),['public']);assert.deepEqual(result.review.excludedItemIds,['draft','hidden','unlisted','future']);
});
test('unreviewed markup, private data and unknown policy fields are rejected',()=>{
  const html=fixture();html.wiki[0].body.de='<script>example()</script>';assert.throws(()=>reviewLauncherContent(html),/HTML markup/);
  const privateData=fixture();privateData.faq=[{id:'private',question:localized('Fixture'),answer:localized('owner@example.invalid')}];assert.throws(()=>reviewLauncherContent(privateData),/private data/);
  assert.throws(()=>reviewLauncherContent({...fixture(),releaseApproval:true}),/unknown fields/);
  const unicode=fixture();unicode.wiki[0].title.de='ä'.repeat(200);assert.throws(()=>reviewLauncherContent(unicode),/UTF-8 byte limit/);
});
