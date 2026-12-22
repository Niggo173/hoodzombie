import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {reviewLauncherContent} from '../tools/stage-launcher-content.mjs';
import {project} from '../src/config.ts';

test('approved 0.5.1 handoff is pinned and retains exact reference values and locked records',async()=>{
  const raw=await readFile(new URL('../src/content/imported/gameplay-0.9.2-v2.json',import.meta.url));
  const referenceRaw=await readFile(new URL('../src/content/imported/gameplay-0.9.2-reference.json',import.meta.url));
  assert.equal(createHash('sha256').update(raw).digest('hex'),'3d3960bab2ce85565067b6460f48caf1e73837487bf87c5a81fbabb8b61549dd');
  assert.equal(createHash('sha256').update(referenceRaw).digest('hex'),'328fb85acdf8e835972165867e2e8198a01a1b5ac3bafd4ec9d5e6d2ab862be7');
  const feed=JSON.parse(raw);const ref=JSON.parse(referenceRaw);
  // The two literal loopback examples are editorially replaced in visible prose.
  assert.throws(()=>reviewLauncherContent(feed),/potential private data/);
  for(const lang of ['de','en']){const body=feed.wiki.find(x=>x.id==='troubleshooting').body;body[lang]=body[lang].replaceAll('127.0.0.1',lang==='de'?'lokaler Loopback':'local loopback');}
  const reviewed=reviewLauncherContent(feed);
  assert.deepEqual(reviewed.review.counts,{items:7,wiki:23,guideSteps:6,keybindings:14,commands:9,faq:16});
  assert.equal(reviewed.review.excludedItemIds.length,0);
  assert.equal(feed.releaseInfo.launcherVersion,project.launcherVersion);
  assert.equal(feed.releaseInfo.clientVersion,project.launcherIntegratedClientVersion);
  assert.equal(feed.releaseInfo.serverVersion,project.launcherIntegratedServerVersion);
  assert.equal(feed.releaseInfo.clientJarCount,37);assert.equal(feed.releaseInfo.serverJarCount,32);
  assert.equal(ref.kind,'hoodzombie-gameplay-reference');assert.equal(ref.schemaVersion,1);assert.equal(ref.installerRevision,'migration.1');
  assert.deepEqual([ref.levels.length,ref.technologies.length,ref.catalog.length,ref.npcClasses.length,ref.vehicles.length,ref.backpacks.length],[8,38,77,6,3,5]);
  assert.equal(ref.technologies.filter(x=>x.available).length,22);assert.equal(ref.catalog.filter(x=>!x.available).length,5);
  assert.deepEqual(ref.backpacks.map(x=>x.price),[15,35,80,160,300]);
  assert.deepEqual(ref.vehicles.map(x=>x.cargoSlots),[78,102,27]);
});
