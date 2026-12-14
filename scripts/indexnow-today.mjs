// 오늘(KST) 공개된 차종·가이드 URL을 IndexNow와 네이버에 제출한다. 배포 직후 GitHub Actions가 매일 실행.
//   node scripts/indexnow-today.mjs --dry-run              제출 없이 목록만 확인
//   node scripts/indexnow-today.mjs --date=2026-12-17      다른 날짜 기준
import { readFileSync } from 'node:fs';

const ORIGIN = 'https://batterycall.kr';
const KEY = '17704514497dc1adab37292669443552';
const ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://searchadvisor.naver.com/indexnow',
];

const dryRun = process.argv.includes('--dry-run');
const date =
  process.argv.find((a) => a.startsWith('--date='))?.slice(7) ??
  new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

// lib/scheduled/*.ts의 배열 부분은 JSON 형식이다
const load = (name) => {
  const src = readFileSync(new URL(`../lib/scheduled/${name}.ts`, import.meta.url), 'utf8');
  return JSON.parse(src.slice(src.indexOf('= [') + 2, src.lastIndexOf(';')));
};
const due = (name) =>
  load(name)
    .filter((x) => x.publishedAt === date)
    .map((x) => `${ORIGIN}/${name}/${x.slug}`);

const planned = [...due('vehicles'), ...due('guides')];
console.log(`${date} 공개 예정 ${planned.length}개`);
planned.forEach((url) => console.log(`  ${url}`));
if (dryRun || !planned.length) process.exit(0);

// 배포가 퍼질 시간을 두고, 실제로 열린 주소만 제출한다
const isOpen = async (url) => {
  for (let i = 0; i < 6; i++) {
    const res = await fetch(url).catch(() => null);
    if (res?.ok) return true;
    await new Promise((r) => setTimeout(r, 10_000));
  }
  console.log(`열리지 않아 제외: ${url}`);
  return false;
};
const open = await Promise.all(planned.map(isOpen));
const urlList = planned.filter((_, i) => open[i]);
let failed = urlList.length !== planned.length;

if (urlList.length) {
  for (const endpoint of ENDPOINTS) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(ORIGIN).host,
        key: KEY,
        keyLocation: `${ORIGIN}/${KEY}.txt`,
        urlList,
      }),
    }).catch((e) => ({ ok: false, status: e.message }));
    console.log(`${endpoint} → ${res.status}`);
    if (!res.ok) failed = true;
  }
}
process.exit(failed ? 1 : 0);
