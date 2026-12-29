// 네이버 서치어드바이저 읽기 (읽기 전용, CDP 9333). 매일 측정(measure.mjs)이 부른다 — 12/26 대표 「네이버에도 잘 돌아가는지」.
//   node scripts/seo/daily/naver.mjs
// 두 주소를 다 읽는다: 옛 주소에 기록이 있고, 새 주소는 12/26 등록했다.
// 함정: 콘솔 화면을 여러 탭으로 한꺼번에 열면 「로그인에 문제가 발생하였습니다」가 뜬다 — 한 쪽씩 차례로 연다.
//       총계는 「1.4백」「1.5만」처럼 줄인 값이라 대략이다. 지표는 최근 30일, 갱신은 이틀쯤 늦다.
import { withTab, sleep } from './cdp.mjs';

const SITES = ['lettie-dating.com', 'lettie-penpal.com'];
const num = (s) => { const m = (s || '').replace(/,/g, '').match(/^([\d.]+)([백천만]?)$/); return m ? Math.round(Number(m[1]) * ({ 백: 100, 천: 1000, 만: 10000 }[m[2]] || 1)) : null; };

async function read(path, site, ready) {
  return withTab(`https://searchadvisor.naver.com/console/site/${path}?site=${encodeURIComponent(`https://${site}`)}`, async ({ ev }) => {
    let t = '';
    for (let i = 0; i < 12; i++) {
      await sleep(1000);
      t = (await ev('document.body.innerText')) || '';
      if (/nid\.naver\.com|nidlogin/.test((await ev('location.href')) || '') || /로그인에 문제가/.test(t)) throw new Error('네이버 로그인 풀림');
      if (/접근권한이 없습니다/.test(t)) throw new Error('서치어드바이저에 등록·소유확인 안 됨');
      if (i > 3 && ready.test(t)) break;
    }
    return t.split('\n').map((s) => s.trim()).filter(Boolean);
  });
}

/** 표 「번호 / 이름 / 클릭 노출 CTR」 → [{key, clicks, impressions}] */
function table(L, from, to) {
  const a = L.findIndex((l) => l.startsWith(from));
  if (a < 0) return [];
  const b = to ? L.findIndex((l, i) => i > a && l.startsWith(to)) : -1;
  const text = L.slice(a + 1, b < 0 ? undefined : b).join('\n');
  return [...text.matchAll(/^\d+\n(.+)\n([\d,]+)\s+([\d,]+)\s+[\d.,]+$/gm)].map((m) => ({ key: m[1], clicks: num(m[2]), impressions: num(m[3]) }));
}

export async function naverReport() {
  const out = {};
  for (const site of SITES) {
    try {
      const e = await read('report/expose', site, /검색 웹문서 TOP/);
      const after = (label) => { const i = e.indexOf(label); return i < 0 ? null : num(e[i + 1]); };
      const d = await read('report/diagnosis', site, /유형별 진단 정보|데이터가 없습니다/);
      const count = (label) => { const i = d.indexOf(label); return i < 0 ? null : num(d[i + 1]); };
      out[site] = {
        updated: (e.join('\n').match(/최근 업데이트: ([\d.]+)/) || [])[1] || '',
        clicks: after('최근 총 클릭'), impressions: after('최근 총 노출'),
        indexed: count('색인'), limited: count('수집제한'), excluded: count('색인제외'),
        keywords: table(e, '검색 키워드 TOP', '검색 웹문서 TOP'),
        pages: table(e, '검색 웹문서 TOP', 'info').map((r) => ({ ...r, key: r.key.replace(/^https?:\/\/[^/]+/, '') || '/' })),
      };
    } catch (err) { out[site] = { error: err.message }; }
  }
  return out;
}

export function naverSummary(n) {
  const L = [];
  for (const [site, r] of Object.entries(n || {})) {
    if (r.error) { L.push(`네이버 ${site}: 오류 — ${r.error}`); continue; }
    L.push(`네이버 ${site} (최근 30일, ${r.updated || '갱신일 없음'}): 클릭 약 ${r.clicks ?? '-'}·노출 약 ${r.impressions ?? '-'} | 색인 ${r.indexed ?? '-'}·수집제한 ${r.limited ?? '-'}·색인제외 ${r.excluded ?? '-'}`);
    const f = (x) => `${x.key} ${x.clicks}/${x.impressions}`;
    if (r.keywords.length) L.push(`  검색어(클릭/노출): ${r.keywords.map(f).join(' · ')}`);
    if (r.pages.length) L.push(`  쪽(클릭/노출): ${r.pages.map(f).join(' · ')}`);
  }
  return L.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(naverSummary(await naverReport()));
