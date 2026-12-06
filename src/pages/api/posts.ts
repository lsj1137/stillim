import type { APIRoute } from 'astro';
import { isAdmin } from '../../lib/auth';
import { deletePost, getDb, getPost, savePost } from '../../lib/db';

export const prerender = false;

const slugify = (s: string) =>
  s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 80);

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return new Response(null, { status: 401 });
  const b = await request.json().catch(() => null);
  if (!b || !String(b.title ?? '').trim()) return Response.json({ error: '제목을 적어 주세요.' }, { status: 400 });

  const id = b.id ? Number(b.id) : undefined;
  let slug = slugify(b.slug || b.title) || `post-${Date.now()}`;
  // 주소가 겹치면 뒤에 숫자를 붙인다
  const taken = (s: string) => {
    const p = getPost(s);
    return p && p.id !== id;
  };
  for (let n = 2; taken(slug); n++) slug = `${slugify(b.slug || b.title)}-${n}`;

  const saved = savePost({
    id,
    slug,
    title: String(b.title).trim(),
    summary: String(b.summary ?? '').trim(),
    body: String(b.body ?? ''),
    work: Array.isArray(b.work) ? b.work.map(String) : [],
    draft: Boolean(b.draft),
  });
  return Response.json({ ok: true, id: saved, slug });
};

export const DELETE: APIRoute = async ({ url, cookies }) => {
  if (!isAdmin(cookies)) return new Response(null, { status: 401 });
  const id = Number(url.searchParams.get('id'));
  if (!id) return new Response(null, { status: 400 });
  deletePost(id);
  getDb();
  return Response.json({ ok: true });
};
