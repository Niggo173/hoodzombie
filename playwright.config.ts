import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
const tmp=resolve('artifacts/browser-tmp');mkdirSync(tmp,{recursive:true});
process.env.TMP=tmp;process.env.TEMP=tmp;process.env.TMPDIR=tmp;
export default defineConfig({
  testDir:'./tests/browser',timeout:90000,fullyParallel:false,workers:1,
  reporter:[['list'],['json',{outputFile:'artifacts/browser-results.json'}]],
  outputDir:'artifacts/browser-test-results',
  use:{browserName:'chromium',channel:'msedge',headless:true,screenshot:'only-on-failure',trace:'retain-on-failure',viewport:{width:1440,height:1000}},
  projects:[{name:'root',use:{baseURL:process.env.TEST_ROOT_URL||'http://127.0.0.1:4321'}},{name:'subpath',use:{baseURL:process.env.TEST_SUBPATH_URL||'http://127.0.0.1:4322/hoodzombie-test'}}],
});
