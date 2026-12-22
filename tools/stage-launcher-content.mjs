// Explicit local-only review adapter for the documented complete launcher ContentFeed v2.
// It never changes src/config.ts, public files, release approval or a remote service.
import {readFile,lstat,mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {inside} from './workspace.mjs';
const fail=where=>{throw new Error(`Content export rejected: ${where}`)};
function object(value,required,optional,where){
  if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>![...required,...optional].includes(k))||required.some(k=>!Object.hasOwn(value,k)))fail(`${where}: missing or unknown fields`);
}
function string(value,max,where){if(typeof value!=='string'||!value.trim()||value.includes('\0')||Buffer.byteLength(value,'utf8')>max)fail(`${where}: invalid text or UTF-8 byte limit`)}
function localized(value,max,where){object(value,['de','en'],[],where);for(const lang of ['de','en'])string(value[lang],max,`${where}.${lang}`)}
function timestamp(value,where){string(value,100,where);if(!/(?:Z|[+-]\d{2}:\d{2})$/.test(value)||!Number.isFinite(Date.parse(value)))fail(`${where}: timestamp needs a timezone`)}
function list(value,max,required,optional,fields,where){
  if(!Array.isArray(value)||value.length>max)fail(`${where}: list limit`);const ids=new Set();
  for(const entry of value){object(entry,required,optional,where);if(typeof entry.id!=='string'||!/^[A-Za-z0-9_-]{1,100}$/.test(entry.id)||ids.has(entry.id))fail(`${where}: invalid or duplicate ID`);ids.add(entry.id);for(const[field,bytes]of Object.entries(fields))localized(entry[field],bytes,`${where}.${field}`)}
}
export function reviewLauncherContent(data,{now=Date.now()}={}){
  object(data,['schemaVersion','revision','publishedAt','releaseInfo','items','wiki','guideSteps','keybindings','commands','faq'],[],'root');
  if(data.schemaVersion!==2)fail('only documented complete schema 2 is supported');string(data.revision,100,'revision');timestamp(data.publishedAt,'publishedAt');
  const release=data.releaseInfo;object(release,['launcherVersion','clientVersion','serverVersion','minecraftVersion','forgeVersion','javaMajor','clientJarCount','serverJarCount'],[],'releaseInfo');
  for(const key of ['launcherVersion','clientVersion','serverVersion']){string(release[key],100,key);if(!/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?(?:\+[A-Za-z0-9.-]+)?$/.test(release[key]))fail(`${key}: invalid version`)}
  for(const key of ['minecraftVersion','forgeVersion'])string(release[key],100,key);
  for(const key of ['javaMajor','clientJarCount','serverJarCount'])if(!Number.isSafeInteger(release[key])||release[key]<1)fail(`${key}: positive integer required`);
  list(data.items,250,['id','kind','category','status','visibility','publishedAt','title','summary','body'],['version','image'],{title:256,summary:2048,body:50000},'items');
  for(const item of data.items){
    if(!['news','development','gameplayPatchnotes','launcherPatchnotes','maintenance','versionNotice'].includes(item.kind)||!['draft','approved','published'].includes(item.status)||!['public','unlisted','hidden'].includes(item.visibility))fail('items: invalid classification');
    string(item.category,100,'item.category');timestamp(item.publishedAt,'item.publishedAt');if(item.version!==undefined)string(item.version,100,'item.version');
    if(item.image!==undefined&&item.image!==null)fail('images need separate local asset review; no imported remote images');
  }
  list(data.wiki,100,['id','status','title','body'],[],{title:256,body:50000},'wiki');for(const entry of data.wiki)if(!['available','planned'].includes(entry.status))fail('wiki: invalid status');
  list(data.guideSteps,100,['id','title','body'],[],{title:256,body:50000},'guideSteps');
  list(data.keybindings,100,['id','key','action','note'],[],{action:256,note:4096},'keybindings');for(const entry of data.keybindings)string(entry.key,100,'keybinding.key');
  list(data.commands,100,['id','command','description'],[],{description:4096},'commands');for(const entry of data.commands)string(entry.command,256,'command.command');
  list(data.faq,100,['id','question','answer'],[],{question:256,answer:20000},'faq');
  const encoded=JSON.stringify(data);if(Buffer.byteLength(encoded)>4*1024*1024)fail('4 MiB limit');
  if(/\b[A-Z]:[\\/]|\b(?:10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|127\.0\.0\.1)\b|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|<\/?[a-z][^>]*>|\b(?:access_token|refresh_token|client_secret)\b|-----BEGIN.*PRIVATE KEY/i.test(encoded))fail('potential private data, credential field or HTML markup');
  const eligible=data.items.filter(item=>item.visibility==='public'&&['approved','published'].includes(item.status)&&Date.parse(item.publishedAt)<=now);
  return {candidate:{...data,items:eligible},review:{revision:data.revision,releaseInfo:release,excludedItemIds:data.items.filter(item=>!eligible.includes(item)).map(item=>item.id),counts:{items:eligible.length,wiki:data.wiki.length,guideSteps:data.guideSteps.length,keybindings:data.keybindings.length,commands:data.commands.length,faq:data.faq.length},releaseApproval:'not granted by this adapter',requiresEditorialReview:true}};
}
export async function stageLauncherContent(source,expectedSha256){
  const path=resolve(source);const info=await lstat(path);if(!info.isFile()||info.isSymbolicLink()||!path.endsWith('.json')||info.size>4*1024*1024)fail('explicit regular local JSON file up to 4 MiB required');
  const raw=await readFile(path);const sha256=createHash('sha256').update(raw).digest('hex');if(expectedSha256&&expectedSha256!==sha256)fail('source SHA-256 mismatch');
  const result=reviewLauncherContent(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw)));const destination=inside(`artifacts/import-review/launcher-v2-${Date.now()}`);await mkdir(destination,{recursive:true});
  await writeFile(resolve(destination,'candidate.json'),JSON.stringify(result.candidate,null,2));await writeFile(resolve(destination,'REVIEW.json'),JSON.stringify({...result.review,sourceSha256:sha256},null,2));return {destination,sourceSha256:sha256,...result.review};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!process.argv[2])throw new Error('Usage: node tools/stage-launcher-content.mjs <explicit-content-v2.json> [expected-sha256]');
  const result=await stageLauncherContent(process.argv[2],process.argv[3]);console.log(JSON.stringify({sourceSha256:result.sourceSha256,counts:result.counts,excludedItemIds:result.excludedItemIds,releaseApproval:result.releaseApproval,output:'artifacts/import-review only; no public integration'},null,2));
}
