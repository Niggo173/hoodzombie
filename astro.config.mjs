import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const env = { ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ''), ...process.env };
const rawBase = env.BASE_PATH || '/';
if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(rawBase)) throw new Error('BASE_PATH must be / or a slash-delimited public path.');
if (env.SITE_URL && !/^https:\/\/[^/]+\/?$/.test(env.SITE_URL)) throw new Error('SITE_URL must be an HTTPS origin without a path.');
const websiteRoot = dirname(fileURLToPath(import.meta.url));
const outputDirectory = resolve(websiteRoot, env.BUILD_OUT_DIR || 'dist');
if (!outputDirectory.startsWith(websiteRoot + sep)) throw new Error('Build output must stay inside the Website directory.');
export default defineConfig({
  site: env.SITE_URL || undefined,
  base: rawBase,
  output: 'static',
  outDir: outputDirectory,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { define: { 'import.meta.env.ALLOW_INDEXING': JSON.stringify(env.ALLOW_INDEXING === 'true') } },
});
