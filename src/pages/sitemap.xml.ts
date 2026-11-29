// /sitemap.xml（Search Console に登録済みの URL をそのまま使う）。
// 日英の対応関係を hreflang で Google に伝える。
import type { APIRoute } from 'astro';
import { SITE_URL, langs, type Lang } from '../data/site';
import { works } from '../data/works';
import { localize } from '../lib/i18n';

export const GET: APIRoute = () => {
  const paths = ['/', '/about/', ...works.map((work) => `/works/${work.slug}/`)];
  const href = (lang: Lang, path: string) => new URL(localize(lang, path), SITE_URL).href;

  const urls = paths.flatMap((path) =>
    langs.map((lang) =>
      [
        '  <url>',
        `    <loc>${href(lang, path)}</loc>`,
        ...langs.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${href(alt, path)}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${href('ja', path)}"/>`,
        '  </url>',
      ].join('\n'),
    ),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
