import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { root, inside } from './workspace.mjs';
const temp=inside('artifacts/tmp');mkdirSync(temp,{recursive:true});
const result=spawnSync(process.execPath,[resolve(root,'node_modules/astro/bin/astro.mjs'),...process.argv.slice(2)],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',TEMP:temp,TMP:temp,TMPDIR:temp,XDG_CACHE_HOME:inside('.astro/cache')},stdio:'inherit'});
process.exit(result.status||0);
