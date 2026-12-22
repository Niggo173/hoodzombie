import type { APIRoute } from 'astro';
import { withBase } from '../config';
export const GET: APIRoute = ({site}) => new Response(`User-agent: *\n${import.meta.env.ALLOW_INDEXING === true && site ? 'Allow: /' : 'Disallow: /'}\n${site ? `Sitemap: ${new URL(withBase('sitemap.xml'),site).href}\n` : ''}`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
