// DB에 저장된 글(마크다운)을 HTML로. 파일 글과 같은 Astro 마크다운 처리기를 쓴다.
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

let proc: Awaited<ReturnType<typeof createMarkdownProcessor>> | null = null;

export async function renderMarkdown(src: string) {
  proc ??= await createMarkdownProcessor();
  const r = await proc.render(src);
  return { html: r.code, headings: r.metadata.headings };
}
