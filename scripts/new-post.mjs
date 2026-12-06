// 새 기록 글 만들기
//   npm run new -- "글 제목"                 → src/content/log/2026-12-06-글-제목.md
//   npm run new -- "글 제목" --slug my-post  → src/content/log/my-post.md (주소: /log/my-post)
//   npm run new -- "글 제목" --work puppeteer,dots   (관련 작업 태그)
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const slugArg = opt('slug');
const workArg = opt('work');
const title = args.join(' ').trim();
if (!title) {
  console.error('제목을 적어 주세요: npm run new -- "글 제목"');
  process.exit(1);
}

const d = new Date();
const ymd = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const slug = slugArg ?? `${ymd}-${title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase()}`;
const file = path.join('src/content/log', `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`이미 있어요: ${file}`);
  process.exit(1);
}

const work = workArg ? workArg.split(',').map((s) => JSON.stringify(s.trim())).join(', ') : '';
fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
date: ${ymd}
summary: ""
work: [${work}]
draft: true
---

여기에 본문을 쓴다. 마크다운 문법 그대로.

## 소제목

이미지는 public/log/ 에 넣고 이렇게 건다.

![설명](/log/파일이름.png)
`,
);
console.log(`만들었어요: ${file}`);
console.log('draft: true 인 동안은 사이트에 안 보여요. 다 쓰면 false 로 바꾸세요.');
