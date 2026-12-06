import type { APIRoute } from 'astro';
import { isAdmin } from '../../lib/auth';
import { addGuestbook, hideGuestbook } from '../../lib/db';

export const prerender = false;

// 같은 곳에서 연달아 남기는 걸 막는다 (30초에 1번)
const last = new Map<string, number>();

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const b = await request.json().catch(() => ({}));
  if (b.website) return Response.json({ ok: true }); // 봇이 채우는 숨은 칸
  const name = String(b.name ?? '').trim().slice(0, 20);
  const message = String(b.message ?? '').trim().slice(0, 500);
  if (!name || !message) return Response.json({ error: '이름과 내용을 적어 주세요.' }, { status: 400 });

  // nginx 뒤에서는 접속 주소가 항상 127.0.0.1 이라, nginx 가 넘겨준 실제 IP 를 쓴다
  const ip = request.headers.get('x-real-ip') ?? clientAddress ?? 'local';
  const t = last.get(ip) ?? 0;
  if (Date.now() - t < 30_000) return Response.json({ error: '조금 뒤에 다시 남겨 주세요.' }, { status: 429 });
  last.set(ip, Date.now());

  addGuestbook(name, message);
  return Response.json({ ok: true });
};

export const DELETE: APIRoute = async ({ url, cookies }) => {
  if (!isAdmin(cookies)) return new Response(null, { status: 401 });
  hideGuestbook(Number(url.searchParams.get('id')));
  return Response.json({ ok: true });
};
