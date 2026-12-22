import { dirname, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lstat } from 'node:fs/promises';
export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export function inside(path) { const result=resolve(root,path);const rel=relative(root,result);if(!rel||rel.startsWith('..')||isAbsolute(rel))throw new Error('Target must be a descendant of the Website workspace.');return result; }
export async function assertNotLink(path) { const s=await lstat(path);if(s.isSymbolicLink())throw new Error(`Links/reparse points are not allowed: ${relative(root,path)}`);return s; }
