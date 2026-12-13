// 서치 콘솔 내보내기를 매일 받아(collect) 개선 후보를 뽑는다(analyze). 판단은 하지 않는다 — 고르는 건 규칙집을 읽은 점검 Claude 몫.
//   node scripts/seo/daily/gsc-analyze.mjs [--collect] [YYYY-MM-DD]
// 받는 곳: ~/.lettie-seo-daily/measure/gsc/<날짜>/
//   28d/  사이트 전체 최근 28일 (검색어 수·페이지·국가·기기·차트·필터 .csv)
//   90d/  사이트 전체 최근 3개월
//   pages/<쪽>/  28일 노출 상위 쪽과 changes.tsv 의 최근 변경 쪽, 쪽마다 「그 쪽으로 들어온 검색어」(필터 &page=!<주소>)
// 분석: 같은 폴더 analysis.md (측정 요약에 그대로 붙는다). 비교 기준은 5~9일 전 내보내기(가장 7일에 가까운 것).
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { gscExport, readGscCsv } from './gsc-export.mjs';

const SITE = 'https://lettie-dating.com';
const STATE = join(homedir(), '.lettie-seo-daily');
const ROOT = join(STATE, 'measure', 'gsc');
const TOP_PAGES = 8; // 쪽별 검색어를 받을 28일 노출 상위 쪽 수
const MAX_PAGES = 14; // 변경 쪽을 더해도 이만큼까지
const slug = (path) => (path.replace(/^\//, '').replace(/\//g, '_') || '_home');
const pathOf = (url) => url.replace(SITE, '') || '/';
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

/** changes.tsv — 점검이 바꾼 쪽 기록(날짜·PR·쪽·종류·기준·메모) */
export function readChanges() {
  const f = join(STATE, 'changes.tsv');
  if (!existsSync(f)) return [];
  return readFileSync(f, 'utf8').split('\n').slice(1).filter(Boolean).map((l) => {
    const [date, pr, page, kind, note = ''] = l.split('\t');
    return { date, pr, page, kind, note };
  });
}

/** 오늘 내보내기 받기. 실패한 것은 errors 에 담고 나머지는 계속한다. */
export async function collect(date) {
  const dir = join(ROOT, date);
  const errors = [];
  const tryExport = async (label, days, out, filter = '') => {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try { return await gscExport(days, out, filter); } catch (e) { if (attempt === 2) errors.push(`${label}: ${e.message}`); }
    }
    return null;
  };
  await tryExport('28일', 28, join(dir, '28d'));
  await tryExport('3개월', 90, join(dir, '90d'));
  const top = readGscCsv(join(dir, '28d', '페이지.csv')).slice(0, TOP_PAGES).map((r) => pathOf(r.key));
  const changed = readChanges().filter((c) => c.page && daysBetween(c.date, date) <= 45).map((c) => c.page);
  const pages = [...new Set([...top, ...changed])].slice(0, MAX_PAGES);
  for (const p of pages) {
    const url = SITE + (p === '/' ? '' : p);
    await tryExport(`쪽 ${p}`, 28, join(dir, 'pages', slug(p)), `&page=!${encodeURIComponent(url)}`);
  }
  return { dir, pages, errors };
}

function load(date) {
  const dir = join(ROOT, date);
  if (!existsSync(join(dir, '28d', '페이지.csv'))) return null;
  const pagesDir = join(dir, 'pages');
  const perPage = {};
  if (existsSync(pagesDir)) {
    for (const s of readdirSync(pagesDir)) {
      const pg = readGscCsv(join(pagesDir, s, '페이지.csv'))[0];
      if (pg) perPage[pathOf(pg.key)] = { total: pg, queries: readGscCsv(join(pagesDir, s, '검색어 수.csv')) };
    }
  }
  return {
    date,
    queries: readGscCsv(join(dir, '28d', '검색어 수.csv')),
    pages: readGscCsv(join(dir, '28d', '페이지.csv')),
    countries: readGscCsv(join(dir, '28d', '국가.csv')),
    chart: readGscCsv(join(dir, '28d', '차트.csv')),
    pages90: readGscCsv(join(dir, '90d', '페이지.csv')),
    perPage,
  };
}

function totals(chart) {
  const clicks = chart.reduce((s, r) => s + r.clicks, 0);
  const impressions = chart.reduce((s, r) => s + r.impressions, 0);
  const position = impressions ? chart.reduce((s, r) => s + r.position * r.impressions, 0) / impressions : 0;
  return { clicks, impressions, ctr: impressions ? (clicks / impressions) * 100 : 0, position, from: chart[0]?.key, to: chart.at(-1)?.key };
}

const f1 = (n) => (Math.round(n * 10) / 10).toString();
const dPos = (now, before) => (before == null ? '새로' : now - before > 0.05 ? `▼${f1(now - before)}` : before - now > 0.05 ? `▲${f1(before - now)}` : '=');
const dNum = (now, before) => (before == null ? '' : now === before ? ' (=)' : ` (${now > before ? '+' : ''}${now - before})`);
const row = (r) => `${r.clicks}클릭·${r.impressions}노출·CTR ${f1(r.ctr)}%·${f1(r.position)}위`;

/** 분석 글(마크다운) */
export function analyze(date) {
  const cur = load(date);
  if (!cur) return `서치 콘솔 내보내기: ${date} 28일 파일 없음 — 오늘은 데이터 기반 개선 후보 없음`;
  const earlier = existsSync(ROOT) ? readdirSync(ROOT).filter((d) => /^\d{4}-\d\d-\d\d$/.test(d) && d < date) : [];
  const baseDate = earlier.filter((d) => { const g = daysBetween(d, date); return g >= 5 && g <= 9; }).sort((a, b) => Math.abs(daysBetween(a, date) - 7) - Math.abs(daysBetween(b, date) - 7))[0];
  const base = baseDate ? load(baseDate) : null;
  const bq = new Map((base?.queries || []).map((r) => [r.key, r]));
  const bp = new Map((base?.pages || []).map((r) => [pathOf(r.key), r]));
  const out = [];
  const t = totals(cur.chart);
  out.push(`### 서치 콘솔 내보내기 분석 (${date} 받음, 최근 28일 ${t.from}~${t.to})`);
  if (base) {
    const b = totals(base.chart);
    out.push(`- 28일 합: ${t.clicks}클릭·${t.impressions}노출·CTR ${f1(t.ctr)}%·평균 ${f1(t.position)}위 | ${baseDate} 받은 28일: ${b.clicks}클릭·${b.impressions}노출·CTR ${f1(b.ctr)}%·${f1(b.position)}위`);
  } else {
    out.push(`- 28일 합: ${t.clicks}클릭·${t.impressions}노출·CTR ${f1(t.ctr)}%·평균 ${f1(t.position)}위 | 비교할 5~9일 전 내보내기 없음(${earlier[0] || date}부터 쌓는 중)`);
  }
  out.push(`- 검색어가 보이는 행 ${cur.queries.length}개(노출 ${cur.queries.reduce((s, r) => s + r.impressions, 0)}) — 나머지는 구글이 익명 처리. 노출 있는 쪽 ${cur.pages.length}개(3개월 ${cur.pages90.length}개).`);

  // 검색어 → 들어온 쪽 (쪽별 내보내기에서)
  const landing = new Map();
  for (const [p, v] of Object.entries(cur.perPage)) for (const q of v.queries) {
    const prev = landing.get(q.key);
    if (!prev || q.impressions > prev.impressions) landing.set(q.key, { page: p, impressions: q.impressions, position: q.position });
  }
  const land = (q) => { const l = landing.get(q); return l ? ` → ${l.page}` : ''; };

  out.push('', '#### 검색어 상위 15 (28일, 노출순 — 변화는 비교 내보내기 대비)');
  for (const r of cur.queries.slice(0, 15)) out.push(`- 「${r.key}」 ${row(r)} ${base ? dPos(r.position, bq.get(r.key)?.position) : ''}${land(r.key)}`);

  out.push('', '#### 쪽 상위 12 (28일)');
  for (const r of cur.pages.slice(0, 12)) { const b = bp.get(pathOf(r.key)); out.push(`- ${pathOf(r.key)} ${row(r)}${base ? ` | 노출${dNum(r.impressions, b?.impressions)} 순위 ${dPos(r.position, b?.position)}` : ''}`); }

  out.push('', '#### 개선 후보 — 규칙집 「데이터로 고르는 개선」에서 하나를 고른다');
  const near = cur.queries.filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= 3).sort((a, b) => b.impressions - a.impressions).slice(0, 10);
  out.push(`- **가까운 순위(4~20위·노출 3+)** ${near.length ? '' : '없음'}`);
  for (const r of near) out.push(`  - 「${r.key}」 ${row(r)}${land(r.key) || ' → (들어온 쪽 모름: gsc.mjs pages 28 필터로 확인)'}`);
  const lowCtrPages = cur.pages.filter((r) => r.position <= 10 && r.impressions >= 20 && r.ctr < 1.5).slice(0, 6);
  const lowCtrQueries = cur.queries.filter((r) => r.position <= 6 && r.impressions >= 8 && r.clicks === 0).slice(0, 8);
  out.push(`- **보이는데 안 눌림(10위 안·노출 20+·CTR 1.5% 미만 쪽 / 6위 안·노출 8+·클릭 0 검색어)** ${lowCtrPages.length + lowCtrQueries.length ? '' : '없음'}`);
  for (const r of lowCtrPages) out.push(`  - 쪽 ${pathOf(r.key)} ${row(r)}`);
  for (const r of lowCtrQueries) out.push(`  - 「${r.key}」 ${row(r)}${land(r.key)}`);
  if (base) {
    const fresh = cur.queries.filter((r) => !bq.has(r.key) && r.impressions >= 4).slice(0, 8);
    out.push(`- **새로 보이는 검색어(비교 내보내기에 없던 것·노출 4+)** ${fresh.length ? '' : '없음'}`);
    for (const r of fresh) out.push(`  - 「${r.key}」 ${row(r)}${land(r.key)}`);
    const falling = cur.pages.map((r) => ({ r, b: bp.get(pathOf(r.key)) })).filter(({ r, b }) => b && b.impressions >= 15 && (r.position - b.position >= 3 || r.impressions <= b.impressions * 0.6)).slice(0, 6);
    const gone = [...bp.values()].filter((b) => b.impressions >= 15 && !cur.pages.some((r) => pathOf(r.key) === pathOf(b.key))).slice(0, 4);
    out.push(`- **떨어지는 쪽(노출 40%↓ 또는 3위↓)** ${falling.length + gone.length ? '' : '없음'}`);
    for (const { r, b } of falling) out.push(`  - ${pathOf(r.key)} ${row(r)} ← ${row(b)}`);
    for (const b of gone) out.push(`  - ${pathOf(b.key)} 28일 표에서 사라짐 ← ${row(b)}`);
  }

  // 쪽별 검색어 — 고칠 쪽을 고르면 여기서 그 쪽의 검색 의도를 본다
  const pp = Object.entries(cur.perPage).sort((a, b) => b[1].total.impressions - a[1].total.impressions);
  if (pp.length) {
    out.push('', '#### 쪽별로 들어온 검색어 (28일, 쪽마다 노출 상위 6)');
    for (const [p, v] of pp) {
      const shown = v.queries.reduce((s, q) => s + q.impressions, 0);
      out.push(`- ${p} ${row(v.total)} — 검색어 보이는 노출 ${shown}/${v.total.impressions}`);
      if (v.queries.length) out.push(`  - ${v.queries.slice(0, 6).map((q) => `「${q.key}」${q.impressions}·${f1(q.position)}위${q.clicks ? `·${q.clicks}클릭` : ''}`).join(' ')}`);
    }
  }

  // 바꾼 쪽 효과 — changes.tsv 의 변경일(또는 그 직전) 내보내기와 오늘을 맞댄다
  const changes = readChanges().filter((c) => daysBetween(c.date, date) <= 60);
  if (changes.length) {
    out.push('', '#### 바꾼 쪽 추적 (changes.tsv, 최근 60일 — 효과는 14일 뒤부터 판단)');
    const all = earlier.concat(date);
    for (const c of changes) {
      const now = cur.perPage[c.page]?.total || cur.pages.find((r) => pathOf(r.key) === c.page);
      const bDate = all.filter((d) => d <= c.date).at(-1);
      const before = bDate ? (load(bDate)?.pages || []).find((r) => pathOf(r.key) === c.page) : null;
      const age = daysBetween(c.date, date);
      out.push(`- ${c.date} ${c.pr} ${c.page} (${c.kind}, ${age}일째${age < 14 ? ' — 판단 전' : ''}): 지금 ${now ? row(now) : '28일 노출 0'}${before ? ` | ${bDate} 내보내기 ${row(before)}` : c.note ? ` | ${c.note}` : ''}`);
    }
  }
  return out.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const date = args.find((a) => /^\d{4}-\d\d-\d\d$/.test(a)) || new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  if (args.includes('--collect')) { const r = await collect(date); if (r.errors.length) console.error(`내보내기 오류: ${r.errors.join(' | ')}`); }
  const md = analyze(date);
  mkdirSync(join(ROOT, date), { recursive: true });
  writeFileSync(join(ROOT, date, 'analysis.md'), md + '\n');
  console.log(md);
}
