import { project } from '../src/config.ts';
import { readOperator } from '../src/operator.ts';
import { loadEnv } from 'vite';
import { root } from './workspace.mjs';
readOperator({...loadEnv('production',root,''),...process.env},true);
if(!project.publication.approved||!project.publication.publicAssetRightsConfirmed||!project.publication.legalReviewed){
  console.error('Publication is blocked: explicit owner approval, public asset rights, reviewed legal/privacy text and approved public operator/contact information are required. The local website remains fully buildable.');
  process.exit(1);
}
console.log('Configured publication gates passed. Review the actual export and Git history before any push.');
