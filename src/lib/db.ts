// SQLite (Node 내장 node:sqlite). 데이터는 DATA_DIR(기본 ./data)에 둔다. 코드와 분리해서 백업 대상으로.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

export const DATA_DIR = path.resolve(process.env.DATA_DIR ?? 'data');
export const UPLOADS = path.join(DATA_DIR, 'uploads');

let db: DatabaseSync | null = null;

export function getDb() {
  if (db) return db;
  fs.mkdirSync(UPLOADS, { recursive: true });
  db = new DatabaseSync(path.join(DATA_DIR, 'stillim.db'));
  db.exec(`
    pragma journal_mode = wal;
    create table if not exists posts (
      id integer primary key,
      slug text not null unique,
      title text not null,
      summary text not null default '',
      body text not null default '',
      work text not null default '[]',
      draft integer not null default 1,
      created_at text not null default (datetime('now')),
      updated_at text not null default (datetime('now'))
    );
    create table if not exists guestbook (
      id integer primary key,
      name text not null,
      message text not null,
      created_at text not null default (datetime('now')),
      hidden integer not null default 0
    );
  `);
  return db;
}

export type DbPost = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  body: string;
  work: string[];
  draft: boolean;
  created_at: string;
  updated_at: string;
};

const toPost = (r: any): DbPost => ({ ...r, work: JSON.parse(r.work || '[]'), draft: Boolean(r.draft) });

export function listPosts({ drafts = false } = {}): DbPost[] {
  const rows = getDb()
    .prepare(`select * from posts ${drafts ? '' : 'where draft = 0'} order by created_at desc`)
    .all();
  return rows.map(toPost);
}

export function getPost(slug: string): DbPost | null {
  const r = getDb().prepare('select * from posts where slug = ?').get(slug);
  return r ? toPost(r) : null;
}

export function savePost(p: { id?: number; slug: string; title: string; summary: string; body: string; work: string[]; draft: boolean }) {
  const d = getDb();
  const work = JSON.stringify(p.work);
  if (p.id) {
    d.prepare(
      `update posts set slug = ?, title = ?, summary = ?, body = ?, work = ?, draft = ?, updated_at = datetime('now') where id = ?`,
    ).run(p.slug, p.title, p.summary, p.body, work, p.draft ? 1 : 0, p.id);
    return p.id;
  }
  const r = d
    .prepare('insert into posts (slug, title, summary, body, work, draft) values (?, ?, ?, ?, ?, ?)')
    .run(p.slug, p.title, p.summary, p.body, work, p.draft ? 1 : 0);
  return Number(r.lastInsertRowid);
}

export function deletePost(id: number) {
  getDb().prepare('delete from posts where id = ?').run(id);
}

export type GuestEntry = { id: number; name: string; message: string; created_at: string };

export function listGuestbook(): GuestEntry[] {
  return getDb().prepare('select id, name, message, created_at from guestbook where hidden = 0 order by id desc limit 300').all() as GuestEntry[];
}

export function addGuestbook(name: string, message: string) {
  getDb().prepare('insert into guestbook (name, message) values (?, ?)').run(name, message);
}

export function hideGuestbook(id: number) {
  getDb().prepare('update guestbook set hidden = 1 where id = ?').run(id);
}
