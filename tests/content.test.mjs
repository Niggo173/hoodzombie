import test from 'node:test';
import assert from 'node:assert/strict';
import { wikiArticles } from '../src/content/wiki.ts';
import { features } from '../src/content/features.ts';
import { faqs, news, releases } from '../src/content/project.ts';
import { project, pageUrl } from '../src/config.ts';
import { categoryLabels } from '../src/i18n.ts';
test('bilingual content references and version tracks are consistent',()=>{
  const ids=new Set(wikiArticles.map(a=>a.id));assert.equal(ids.size,wikiArticles.length);assert.ok(ids.size>=20);
  for(const a of wikiArticles){assert.ok(categoryLabels[a.category]);for(const lang of ['de','en']){assert.ok(a.title[lang]&&a.summary[lang]);assert.ok(a.sections[lang].length>0);for(const section of a.sections[lang])assert.ok(section.heading&&(section.paragraphs.length||(section.list?.length??0)))}for(const id of a.related)assert.ok(ids.has(id),`Missing related article ${id}`)}
  for(const f of features)assert.ok(ids.has(f.wikiId));
  for(const entries of [faqs,news,releases])assert.equal(new Set(entries.map(a=>a.id)).size,entries.length);
  assert.deepEqual(new Set(releases.map(r=>r.product)),new Set(['gameplay','launcher','website']));
  assert.equal(project.modpackVersion,'0.9.2');assert.equal(project.installerRevision,'migration.1');assert.equal(project.launcherVersion,'0.5.1');assert.equal(project.launcherStatus,'local-complete');assert.equal(project.launcherIntegratedClientVersion,'0.9.2');assert.equal(project.launcherIntegratedServerVersion,'0.9.2');assert.equal(project.clientModCount,37);assert.equal(project.publication.publicAssetRightsConfirmed,true);assert.equal(project.publication.legalReviewed,true);assert.equal('contact' in project,false);assert.equal(project.review.minecraftServicesApproved,false);assert.equal(project.downloads.enabled,false);assert.equal(project.serverStatus.enabled,false);
});
test('anchors are preserved without an extra slash in the fragment',()=>assert.equal(pageUrl('en','features#vehicles'),'/en/features/#vehicles'));

