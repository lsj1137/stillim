import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { isAdmin } from '../../lib/auth';
import { getDb, UPLOADS } from '../../lib/db';

export const prerender = false;

const EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return new Response(null, { status: 401 });
  const origin = request.headers.get('origin');
  const hostHeader = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (origin && new URL(origin).host !== hostHeader) return new Response(null, { status: 403 });
  getDb(); // uploads 폴더 보장
  const form = await request.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return Response.json({ error: '파일이 없어요.' }, { status: 400 });
  const ext = EXT[file.type];
  if (!ext) return Response.json({ error: '이미지(png, jpg, webp, gif, avif)만 올릴 수 있어요.' }, { status: 400 });
  if (file.size > 10 * 1024 * 1024) return Response.json({ error: '10MB 이하만 올릴 수 있어요.' }, { status: 400 });

  const d = new Date();
  const name = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS, name), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/uploads/${name}` });
};
