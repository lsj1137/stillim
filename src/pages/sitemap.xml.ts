// 검색엔진용 사이트맵. 사이트에서 쓴 글(DB)도 들어가도록 요청 때 만든다.
import type { APIRoute } from 'astro';
import { getLog, getWork } from '../lib/site';

export const prerender = false;

const day = (d: Date) => d.toISOString().slice(0, 10);

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://stillim.dev')).origin;
  const work = await getWork();
  const log = await getLog();
  const latest = [...work.map((w) => w.data.updated), ...log.map((p) => p.data.date)].sort((a, b) => b.valueOf() - a.valueOf())[0];

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/', lastmod: latest && day(latest) },
    { loc: '/work' },
    { loc: '/log', lastmod: log[0] && day(log[0].data.date) },
    { loc: '/about' },
    { loc: '/guestbook' },
    ...work.map((w) => ({ loc: `/work/${w.id}`, lastmod: day(w.data.updated) })),
    ...log.map((p) => ({ loc: `/log/${encodeURIComponent(p.id)}`, lastmod: day(p.data.date) })),
  ];

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    '\n</urlset>\n';

  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
};
