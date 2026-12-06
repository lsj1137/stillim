// 글에 올린 이미지를 내려준다 (DATA_DIR/uploads)
import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { UPLOADS } from '../../lib/db';

export const prerender = false;

const TYPE: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
};

export const GET: APIRoute = ({ params }) => {
  const name = path.basename(String(params.file ?? ''));
  const type = TYPE[name.split('.').pop() ?? ''];
  const file = path.join(UPLOADS, name);
  if (!type || !fs.existsSync(file)) return new Response(null, { status: 404 });
  return new Response(fs.readFileSync(file), {
    headers: { 'content-type': type, 'cache-control': 'public, max-age=31536000, immutable' },
  });
};
