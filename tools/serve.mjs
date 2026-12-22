import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

import { inside } from './workspace.mjs';
const args=process.argv.slice(2);const arg=(key,fallback)=>args.includes(key)?args[args.indexOf(key)+1]:fallback;
const dir=inside(arg('--dir','dist'));
let meta;try{meta=JSON.parse(await readFile(resolve(dir,'site-config.json'),'utf8'))}catch{throw new Error('Build the website first: npm run build')}
const base=arg('--base',meta.basePath||'/');const port=Number(arg('--port','4321'));
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('Invalid base path');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.woff':'font/woff','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon'};
const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return}
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://preview.local').pathname);
    if(base!=='/'&&pathname===base.slice(0,-1)){res.writeHead(302,{Location:base});res.end();return}
    if(!pathname.startsWith(base)){res.writeHead(404);res.end('Not found');return}
    const part=pathname.slice(base.length);if(part.includes('\\')||part.split('/').some(s=>s==='..'||s.startsWith('.'))){res.writeHead(400);res.end();return}
    let path=resolve(dir,part);if(path!==dir&&!path.startsWith(dir+sep)){res.writeHead(400);res.end();return}
    let info=await stat(path).catch(()=>null);
    if(info?.isDirectory()){
      if(!pathname.endsWith('/')){res.writeHead(301,{Location:pathname+'/'});res.end();return}
      path=resolve(path,'index.html');info=await stat(path).catch(()=>null);
    }
    if(!info?.isFile()){res.statusCode=404;path=resolve(dir,'404.html')}
    res.setHeader('Content-Type',types[extname(path)]||'application/octet-stream');
    res.setHeader('Cache-Control',path.includes(`${sep}_astro${sep}`)?'public, max-age=31536000, immutable':'no-cache');
    const content=await readFile(path);res.setHeader('Content-Length',content.length);res.end(req.method==='HEAD'?undefined:content);
  }catch{res.writeHead(404);res.end('Not found')}
});
server.on('error',error=>{console.error(`Preview could not start: ${error.message}`);process.exit(1)});
server.listen(port,'127.0.0.1',()=>console.log(`HoodZombie Website preview: http://127.0.0.1:${port}${base}`));
