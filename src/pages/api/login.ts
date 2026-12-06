import type { APIRoute } from 'astro';
import { checkPassword, login, logout } from '../../lib/auth';

export const prerender = false;

// 비밀번호를 여러 번 틀리면 잠깐 막는다
const fails = new Map<string, { n: number; until: number }>();

export const POST: APIRoute = async ({ request, cookies, clientAddress }) => {
  // nginx 뒤에서는 접속 주소가 항상 127.0.0.1 이라, nginx 가 넘겨준 실제 IP 를 쓴다
  const ip = request.headers.get('x-real-ip') ?? clientAddress ?? 'local';
  const f = fails.get(ip);
  if (f && f.until > Date.now()) return Response.json({ error: '잠시 후 다시 시도하세요.' }, { status: 429 });

  const { password = '' } = await request.json().catch(() => ({}));
  if (!checkPassword(String(password))) {
    const n = (f?.n ?? 0) + 1;
    fails.set(ip, { n, until: n >= 5 ? Date.now() + 10 * 60_000 : 0 });
    return Response.json({ error: '비밀번호가 맞지 않아요.' }, { status: 401 });
  }
  fails.delete(ip);
  login(cookies);
  return Response.json({ ok: true });
};

export const DELETE: APIRoute = async ({ cookies }) => {
  logout(cookies);
  return Response.json({ ok: true });
};
