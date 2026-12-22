import type { APIRoute } from 'astro';
import { project, pageUrl } from '../config';
import { pageNames } from '../i18n';
import { wikiArticles } from '../content/wiki';
import { news } from '../content/project';
export const GET: APIRoute = ({site}) => {
  const slugs=[...Object.keys(pageNames),...wikiArticles.map(a=>`wiki/${a.id}`),...news.map(a=>`news/${a.id}`)];
  const urls=site?project.languages.flatMap(lang=>slugs.map(slug=>`<url><loc>${new URL(pageUrl(lang,slug),site).href}</loc>${project.languages.map(other=>`<xhtml:link rel="alternate" hreflang="${other}" href="${new URL(pageUrl(other,slug),site).href}"/>`).join('')}</url>`)).join(''):'';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
