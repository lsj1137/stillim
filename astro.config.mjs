import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// 대부분의 페이지는 빌드 때 HTML로 만들고(prerender),
// 기록·방명록·글쓰기처럼 DB를 읽는 페이지만 서버에서 그린다(prerender = false).
export default defineConfig({
  site: 'https://stillim.dev',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  adapter: node({ mode: 'standalone' }),
  // 쓰기 API는 모두 관리자 쿠키(SameSite=Lax)를 요구하고, 업로드는 Origin을 직접 확인한다
  security: { checkOrigin: false },
  vite: {
    ssr: { external: ['node:sqlite'] },
  },
});
