// 관리자(=나) 로그인. 비밀번호는 환경변수 ADMIN_PASSWORD, 쿠키 서명 키는 SESSION_SECRET.
import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

const COOKIE = 'stillim_admin';
const DAYS = 30;
const SECRET = process.env.SESSION_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'dev-secret');

const sign = (v: string) => crypto.createHmac('sha256', SECRET).update(v).digest('base64url');

export function checkPassword(pw: string) {
  const want = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === 'production' ? '' : 'dev');
  if (!want || !SECRET) return false;
  const a = Buffer.from(pw), b = Buffer.from(want);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function login(cookies: AstroCookies) {
  const exp = String(Date.now() + DAYS * 864e5);
  cookies.set(COOKIE, `${exp}.${sign(exp)}`, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: DAYS * 86400,
  });
}

export function logout(cookies: AstroCookies) {
  cookies.delete(COOKIE, { path: '/' });
}

export function isAdmin(cookies: AstroCookies) {
  const v = cookies.get(COOKIE)?.value;
  if (!v || !SECRET) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const want = sign(exp);
  return sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}
