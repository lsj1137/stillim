import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;
export type Log = CollectionEntry<'log'>;

export const STATUS = {
  live: '운영 중',
  building: '만드는 중',
  local: '로컬',
  private: '비공개',
  archived: '보관',
} as const;

export const KIND = {
  service: '서비스',
  tool: '도구',
  lab: '실험',
} as const;

export const NAV = [
  { href: '/work', label: '작업' },
  { href: '/log', label: '기록' },
  { href: '/guestbook', label: '방명록' },
  { href: '/about', label: '소개' },
];

export const GITHUB = 'https://github.com/lsj1137';
export const EMAIL = 'lsj1137@naver.com';

export async function getWork() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}

// 기록 = 파일 글(src/content/log/*.md) + 사이트에서 직접 쓴 글(DB). 같은 모양으로 맞춰서 돌려준다.
export type Post = {
  id: string;
  source: 'file' | 'db';
  data: { title: string; date: Date; summary: string; work: string[]; draft: boolean };
  entry?: Log;
  dbId?: number;
  body?: string;
};

export const dbDate = (s: string) => new Date(s.replace(' ', 'T') + 'Z');

export async function getLog({ withDb = true, drafts = false } = {}): Promise<Post[]> {
  const files: Post[] = (await getCollection('log', ({ data }) => drafts || !data.draft)).map((e) => ({
    id: e.id,
    source: 'file',
    data: e.data,
    entry: e,
  }));
  let db: Post[] = [];
  if (withDb) {
    const { listPosts } = await import('./db');
    db = listPosts({ drafts }).map((p) => ({
      id: p.slug,
      source: 'db',
      dbId: p.id,
      body: p.body,
      data: { title: p.title, date: dbDate(p.created_at), summary: p.summary, work: p.work, draft: p.draft },
    }));
  }
  return [...files, ...db].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const ymd = (d: Date) => `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;

export const host = (url?: string) => (url ? new URL(url).host : '');

export function period(w: Work) {
  const a = w.data.started.getFullYear();
  const b = w.data.updated.getFullYear();
  return a === b ? `${a}` : `${a}–${String(b).slice(2)}`;
}
