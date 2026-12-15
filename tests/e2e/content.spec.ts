import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { HELPLINES } from '../../src/data/helplines';
import { SERVICES, DISTRICTS, PRIORITY_DISTRICTS } from '../../src/data/directory';
import { ARTICLES } from '../../src/data/articles';
import { REVIEW } from '../../src/data/review-status';
import { STUDIES } from '../../src/data/research';

// Checks the content data files themselves (no browser needed), so a bad
// edit to a helpline, service or article fails before it ships.
// Runs once, in the english-desktop project.
test.beforeEach(({}, info) => { test.skip(info.project.name !== 'english-desktop', 'data checks run once'); });

type L = { ps: string; ur: string; en: string };
const full = (l: L | undefined) => !!l && !!l.ps?.trim() && !!l.ur?.trim() && !!l.en?.trim();
const isDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(new Date(d).getTime());
const https = (u: string) => /^https:\/\/[^\s]+$/.test(u);

test('helplines: every field present, sourced, dated; 1166 is not called a crisis line', () => {
  const ids = new Set<string>();
  for (const h of HELPLINES) {
    expect(ids.has(h.id), `duplicate id ${h.id}`).toBe(false); ids.add(h.id);
    for (const k of ['name', 'org', 'desc', 'coverage', 'hours', 'contact'] as const) expect(full(h[k]), `${h.id}.${k}`).toBe(true);
    expect(h.dial, h.id).toMatch(/^\d+$/);
    expect(https(h.source), `${h.id} source`).toBe(true);
    if (h.source2) expect(https(h.source2)).toBe(true);
    expect(isDate(h.lastChecked), `${h.id} date`).toBe(true);
    expect(['verified', 'directory', 'confirm']).toContain(h.status);
  }
  const sehat = HELPLINES.find((h) => h.dial === '1166')!;
  expect(sehat.group).toBe('info');
  expect(sehat.caution?.en).toMatch(/not a suicide or crisis line/);
  expect(HELPLINES.find((h) => h.dial === '1122')!.group).toBe('emergency');
  expect(HELPLINES.find((h) => h.dial === '15')!.desc.en).toMatch(/Police/i);
});

test('directory: only known districts, sourced, dated, with tags; nothing invented', () => {
  const known = new Set(DISTRICTS.map((d) => d.id));
  for (const d of PRIORITY_DISTRICTS) expect(known.has(d), d).toBe(true);
  const ids = new Set<string>();
  for (const s of SERVICES) {
    expect(ids.has(s.id), `duplicate id ${s.id}`).toBe(false); ids.add(s.id);
    expect(known.has(s.district), `${s.id} district`).toBe(true);
    expect(full(s.name) && full(s.services), s.id).toBe(true);
    expect(s.tags.length, `${s.id} tags`).toBeGreaterThan(0);
    expect(https(s.source), `${s.id} source`).toBe(true);
    expect(isDate(s.lastChecked)).toBe(true);
    expect(['official', 'news', 'partial']).toContain(s.verification);
    if (s.phone) expect(s.phone, s.id).toMatch(/^\+92[\d ]+$/);
  }
});

test('articles: three languages, dated, review status honest, no forced positive thinking', () => {
  const ids = new Set<string>();
  for (const a of ARTICLES) {
    expect(ids.has(a.id), `duplicate ${a.id}`).toBe(false); ids.add(a.id);
    expect(full(a.title) && full(a.summary) && full(a.tips), a.id).toBe(true);
    expect(isDate(a.date), a.id).toBe(true);
    if (a.updated) expect(isDate(a.updated)).toBe(true);
    for (const r of a.refs ?? []) expect(https(r.url), `${a.id} ref`).toBe(true);
    // No article may claim review before the review record says so
    if (a.clinicallyReviewed) expect(REVIEW.articles.status).toBe('reviewed');
    expect(a.tips.en + a.summary.en).not.toMatch(/replace (it|them|negative thoughts?) with (a )?(good|positive)|\bhold (your|the) breath (for|until|\d)/i);
  }
  expect(ARTICLES.length).toBeGreaterThanOrEqual(42);
});

test('research: every study has a citation and https link', () => {
  for (const s of STUDIES) {
    expect(full(s.title) && full(s.summary)).toBe(true);
    expect(s.citation.length).toBeGreaterThan(5);
    expect(https(s.url)).toBe(true);
  }
});

test('one version number: no page hard-codes a version string', () => {
  const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
  const offenders = walk('src').filter((f) => /\.(tsx?|css)$/.test(f))
    // Look only at code, not comments
    .filter((f) => /ZehniSakoon v\d|سکون v\d|['"`]v[23]\.\d/.test(fs.readFileSync(f, 'utf8').replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, '')));
  expect(offenders).toEqual([]);
});
