import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { root, inside } from './workspace.mjs';
import { project } from '../src/config.ts';
import { loadEnv } from 'vite';
import { readOperator } from '../src/operator.ts';
const env={...loadEnv('production',root,''),...process.env};
const pages=process.argv.includes('--pages');
readOperator(env,pages);
const base=env.BASE_PATH||(pages?project.hosting.plannedBasePath:'/');
const out=env.BUILD_OUT_DIR||(pages?'dist-pages':'dist');
if(pages&&!env.SITE_URL)env.SITE_URL=project.hosting.plannedOrigin;
inside(out);
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('Invalid public base path.');
if(project.downloads.enabled){
  if(project.phase!=='public'||!project.downloads.items.length)throw new Error('Downloads require public phase and approved records.');
  for(const item of project.downloads.items)if(!/^https:\/\//.test(item.url)||!(/^[a-f0-9]{64}$/.test(item.sha256)))throw new Error('Each approved download needs an HTTPS URL and SHA-256.');
}
if(project.serverStatus.enabled)throw new Error('Implement and review a public status adapter before enabling it. Private server access is never a fallback.');
const result=spawnSync(process.execPath,[resolve(root,'tools/astro.mjs'),'build'],{cwd:root,env:{...env,BUILD_OUT_DIR:out,BASE_PATH:base},stdio:'inherit'});
if(result.status!==0)process.exit(result.status||1);
await mkdir(inside(out),{recursive:true});
await writeFile(inside(`${out}/site-config.json`),JSON.stringify({version:project.websiteVersion,basePath:base,phase:project.phase}));
await writeFile(inside(`${out}/.nojekyll`),'');
const audit=spawnSync(process.execPath,[resolve(root,'tools/audit-scope.mjs'),out],{cwd:root,stdio:'inherit'});
if(audit.status!==0)process.exit(audit.status||1);
