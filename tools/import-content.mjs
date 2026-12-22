import { readFile, lstat, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inside } from './workspace.mjs';
export function validateImport(data, kind) {
  if(!['wiki','releases'].includes(kind)||!Array.isArray(data)||data.length>100)throw new Error('Expected up to 100 reviewed wiki or release entries.');
  const allowed=kind==='wiki'?['id','category','status','title','summary','keywords','sections','related']:['id','product','version','date','status','added','changed','fixed','known'];
  const ids=new Set();for(const entry of data){if(!entry||typeof entry!=='object'||Object.keys(entry).some(k=>!allowed.includes(k)))throw new Error('Unknown or private fields in content.');if(!/^[a-z0-9-]+$/.test(entry.id)||ids.has(entry.id))throw new Error('Invalid or duplicate ID.');ids.add(entry.id);for(const field of kind==='wiki'?['title','summary','sections']:['status','added','changed','fixed','known'])if(!entry[field]||!('de'in entry[field])||!('en'in entry[field]))throw new Error(`Both languages required: ${field}`)}
  const value=JSON.stringify(data);if(/\b[A-Z]:[\\/]|(?:\b(?:10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|127\.0\.0\.1)\b)|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|<(?:script|iframe)|(?:access_token|refresh_token|client_secret)|-----BEGIN.*PRIVATE KEY/i.test(value))throw new Error('Potential private data or executable markup. Review the source manually.');
  return data;
}
export async function stageImport(source,kind){
  const file=resolve(source);const info=await lstat(file);if(!info.isFile()||info.isSymbolicLink()||info.size>524288||!file.endsWith('.json'))throw new Error('An explicit regular JSON file up to 512 KiB is required.');
  const data=validateImport(JSON.parse(await readFile(file,'utf8')),kind);
  const output=inside(`artifacts/import-review/${kind}-${Date.now()}.json`);await mkdir(inside('artifacts/import-review'),{recursive:true});await writeFile(output,JSON.stringify(data,null,2));
  console.log('Staged content for local review. Nothing was written to src, public, the source project, or a remote service.');return output;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!process.argv[2]||!process.argv[3])throw new Error('Usage: node tools/import-content.mjs <reviewed-source.json> <wiki|releases>');
  await stageImport(process.argv[2],process.argv[3]);
}
