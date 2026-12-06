import type { APIRoute } from 'astro';
import { isAdmin } from '../../lib/auth';
import { renderMarkdown } from '../../lib/md';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return new Response(null, { status: 401 });
  const { body = '' } = await request.json().catch(() => ({}));
  const { html } = await renderMarkdown(String(body));
  return Response.json({ html });
};
