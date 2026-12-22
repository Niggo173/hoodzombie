import { readdir, readFile, lstat } from 'node:fs/promises';
import { resolve, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inside } from './workspace.mjs';
import { root } from './workspace.mjs';
import { loadEnv } from 'vite';
import { readOperator } from '../src/operator.ts';
export async function auditOutput(directory = 'dist') {
  const target=inside(directory);
  const operator=readOperator({...loadEnv('production',root,''),...process.env});
  const allowed=new Set(['.html','.css','.js','.json','.svg','.webp','.woff2','.woff','.txt','.xml','.ico','.png','']);
  const forbidden=[
    [/\b[A-Z]:[\\/](?:Users|Windows|Program Files)[\\/]/i,'local Windows path'],
    [/\b(?:10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|127\.0\.0\.1)\b/,'private or fixture IP address'],
    [/\b(?:access_token|refresh_token|client_secret|Authorization: Bearer)\s*["':=]+\s*[A-Za-z0-9._-]{12,}/i,'credential-like value'],
    [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,'private key'],

    [/\b(?:src-tauri|SPIELERHANDBUCH\.md|AZURE-STATUS\.md)\b/i,'internal source reference'],
  ];
  let count=0;let bytes=0;const failures=[];
  async function walk(path){
    const info=await lstat(path);if(info.isSymbolicLink()){failures.push(`${relative(target,path)}: link/reparse point`);return}
    if(info.isDirectory()){for(const name of await readdir(path))await walk(resolve(path,name));return}
    count++;bytes+=info.size;
    if(!allowed.has(extname(path)))failures.push(`${relative(target,path)}: forbidden artifact type`);
    if(/(?:\.map$|\.env|\.git(?:\/|\\)|account.*\.json|session.*\.json|server\.properties|\.jar$|\.exe$|\.zip$)/i.test(relative(target,path)))failures.push(`${relative(target,path)}: forbidden artifact name`);
    if(['.html','.css','.js','.json','.svg','.txt','.xml'].includes(extname(path))){
      const value=await readFile(path,'utf8');
      for(const [pattern,label]of forbidden)if(pattern.test(value))failures.push(`${relative(target,path)}: ${label}`);
      const name=relative(target,path).replaceAll('\\','/');
      if(operator&&!/^(?:de|en)\/(?:legal|privacy|contact)\/index\.html$/.test(name)&&Object.values(operator).some(input=>value.includes(input)))failures.push(`${name}: operator values outside approved HTML pages`);
    }
  }
  await walk(target);
  if(failures.length)throw new Error(`Publication scope audit failed:\n${failures.join('\n')}`);
  console.log(`Scope audit passed: ${count} static files, ${(bytes/1024/1024).toFixed(2)} MiB. No launcher payloads, unexpected operator locations or local paths detected.`);
  return {files:count,bytes};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await auditOutput(process.argv[2]||'dist');
