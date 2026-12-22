import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { inside } from '../tools/workspace.mjs';
import { stageImport, validateImport } from '../tools/import-content.mjs';
test('review import preserves its source and cannot silently publish private fields',async()=>{
  await mkdir(inside('artifacts/import-test'),{recursive:true});
  const file=inside('artifacts/import-test/explicit-fixture.json');
  const content=[{id:'sample-review-only',category:'survival',status:'documented',title:{de:'Explizite Testfixture',en:'Explicit test fixture'},summary:{de:'Nur Importtest',en:'Import test only'},keywords:['fixture'],sections:{de:[{heading:'Test',paragraphs:['Keine Spielaussage.']}],en:[{heading:'Test',paragraphs:['No gameplay claim.']}]},related:[]}];
  await writeFile(file,JSON.stringify(content));const digest=async()=>createHash('sha256').update(await readFile(file)).digest('hex');const before=await digest();
  const output=await stageImport(file,'wiki');assert.ok(output.includes('import-review'));assert.equal(await digest(),before);
  assert.throws(()=>validateImport([{...content[0],serverIp:'private-value'}],'wiki'),/private fields/);
  assert.throws(()=>validateImport([{...content[0],title:{de:'Contact: owner@example.invalid',en:'Test'}}],'wiki'),/private data/);
});
