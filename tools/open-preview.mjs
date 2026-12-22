import { spawn } from 'node:child_process';
import { openSync } from 'node:fs';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { root, inside } from './workspace.mjs';
const meta=JSON.parse(await readFile(inside('dist/site-config.json'),'utf8'));
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(meta.basePath))throw new Error('Invalid preview base path.');
const url=`http://127.0.0.1:4321${meta.basePath}`;
const probe=async()=>{try{const r=await fetch(`${url}site-config.json`,{signal:AbortSignal.timeout(1000)});const data=await r.json();return r.ok&&data.version===meta.version&&data.basePath===meta.basePath}catch{return false}};
if(!await probe()){
  await mkdir(inside('artifacts/tmp'),{recursive:true});
  const log=openSync(inside('artifacts/preview.log'),'a');
  const child=spawn(process.execPath,[resolve(root,'tools/serve.mjs'),'--port','4321'],{cwd:root,env:{...process.env,TEMP:inside('artifacts/tmp'),TMP:inside('artifacts/tmp'),TMPDIR:inside('artifacts/tmp')},detached:true,windowsHide:true,stdio:['ignore',log,log]});child.unref();
  let ready=false;for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,150));if(await probe()){ready=true;break}}
  if(!ready)throw new Error('Preview did not start. Port 4321 may already be in use. See artifacts/preview.log. No existing process was stopped.');
}
if(process.argv.includes('--no-browser'))console.log(url);
else if(process.platform==='win32'){
  const browser=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',`Start-Process -FilePath '${url}'`],{windowsHide:true,stdio:'ignore'});browser.on('error',()=>console.log(url));
}else console.log(`Open ${url} in your browser.`);
