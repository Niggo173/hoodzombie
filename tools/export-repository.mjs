import { readdir, readFile, mkdir, writeFile, lstat } from 'node:fs/promises';
import { resolve, relative, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { root, inside } from './workspace.mjs';
import { project } from '../src/config.ts';
import { readOperator } from '../src/operator.ts';
import { loadEnv } from 'vite';
const operator=readOperator({...loadEnv('production',root,''),...process.env});
const out=inside(`publication/repository-${new Date().toISOString().replaceAll(/[:.]/g,'-')}`);
const directories=['src','public','tests'];
const files=['AGENTS.md','README.md','package.json','package-lock.json','astro.config.mjs','tsconfig.json','playwright.config.ts','.npmrc','.gitignore','.env.example','Start-Website.cmd','Build-Website.cmd','.github/workflows/pages.yml','docs/ARCHITECTURE.md','docs/CONTENT.md','docs/DEPLOYMENT.md','docs/RIGHTS.md','docs/ARTWORK.md','docs/CONTENT-EXCHANGE.md',
  ...['workspace','astro','build','serve','audit-scope','check-publication','export-repository','import-content','stage-launcher-content','open-preview'].map(n=>`tools/${n}.mjs`)];
async function collect(dir){if((await lstat(inside(dir))).isSymbolicLink())throw new Error(`Refusing linked directory ${dir}`);for(const entry of await readdir(resolve(root,dir),{withFileTypes:true})){const path=`${dir}/${entry.name}`;if((await lstat(inside(path))).isSymbolicLink())throw new Error(`Refusing linked path ${path}`);if(entry.isDirectory())await collect(path);else files.push(path)}}
for(const directory of directories)await collect(directory);
const inventory=[];const approved=[];
for(const name of files){
  const source=inside(name);if((await lstat(source)).isSymbolicLink())throw new Error(`Refusing symlink ${name}`);
  const generated=name==='AGENTS.md';
  const data=generated?Buffer.from(`# HoodZombie Website ${project.websiteVersion}\n\nAstro static website, TypeScript, local bilingual content and local assets. Keep German and English routes and content complete. Run npm run check, npm run build and npm test for changes, plus affected browser tests.\n\nThis repository contains website material only. Never import accounts, credentials, personal profiles, private server information, local machine paths, internal reports or unrelated source trees. Keep dependencies, caches, test output and backups out of publication. No public game downloads or website sign-in. Distinguish documented gameplay, unfinished launcher integration and personal live testing.\n\nNightfall and Outbreak are AI-generated concept art created with ChatGPT; the historical launcher capture uses a synthetic test profile. Preserve their labels, font licences and the visible Mojang/Microsoft independence notice. Operator/contact information needs explicit approval before publication.\n\nPublish only a reviewed static build through the manually controlled workflow. No purchases, domains or additional services are required.\n`):await readFile(source);
  if(/\.(?:ts|mjs|json|astro|css|yml|md|cmd|txt)$/.test(name)){
    const text=data.toString('utf8');
    if(operator&&Object.values(operator).some(value=>text.includes(value)))throw new Error(`Operator build values must not enter repository source: ${name}`);
    if(/\b[A-Z]:[\\/](?:Users|Windows|Program Files)[\\/]|\b(?:10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+)\b|(?:^|\n)-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i.test(text))throw new Error(`Non-public data in export candidate ${name}`);
  }
  approved.push({name,data});inventory.push({file:name,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex'),...(generated?{origin:'generated public contributor rules; internal session instructions excluded'}:{})});
}
// Create the review directory only after every candidate has passed, preventing partial exports.
await mkdir(out,{recursive:true});for(const{name,data}of approved){const destination=resolve(out,name);await mkdir(dirname(destination),{recursive:true});await writeFile(destination,data);}
const manifest=Buffer.from(JSON.stringify({websiteVersion:project.websiteVersion,createdAt:new Date().toISOString(),note:'Reviewed website-only source export. No Git history, credentials, parent projects, binaries or deployment included. Approved operator details are injected only at build time, outside repository history.',metadataFiles:['PUBLICATION-MANIFEST.json','SHA256SUMS.txt'],files:inventory},null,2));
await writeFile(resolve(out,'PUBLICATION-MANIFEST.json'),manifest);
await writeFile(resolve(out,'SHA256SUMS.txt'),inventory.map(file=>`${file.sha256}  ${file.file}`).join('\n')+`\n${createHash('sha256').update(manifest).digest('hex')}  PUBLICATION-MANIFEST.json\n`);
console.log(`Prepared a local review copy: ${relative(root,out)} (${inventory.length} allowlisted files). No repository was created online or uploaded.`);
