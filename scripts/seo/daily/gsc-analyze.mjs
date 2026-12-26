// 서치 콘솔 내보내기를 매일 받아(collect) 개선 후보를 뽑는다(analyze). 판단은 하지 않는다 — 고르는 건 규칙집을 읽은 점검 Claude 몫.
//   node scripts/seo/daily/gsc-analyze.mjs [--collect] [YYYY-MM-DD]
// 받는 곳: ~/.lettie-seo-daily/measure/gsc/<날짜>/
//   28d/  사이트 전체 최근 28일 (검색어 수·페이지·국가·기기·차트·필터 .csv)
//   90d/  사이트 전체 최근 3개월
//   pages/<쪽>/  28일 노출 상위 쪽과 changes.tsv 의 최근 변경 쪽, 쪽마다 「그 쪽으로 들어온 검색어」(필터 &page=!<주소>)
// 분석: 같은 폴더 analysis.md (측정 요약에 그대로 붙는다). 비교 기준은 5~9일 전 내보내기(가장 7일에 가까운 것).
// 12/16 고침(astra 교차 점검): 홈 필터 주소 끝 「/」, CSV 는 클릭순이라 노출순으로 다시 정렬, 최근 변경 쪽을 먼저 받기,
//   겹치지 않는 주별 노출, 급락 전 성과 쪽(lost-pages.tsv)·품질 감사(audit.tsv), 변경 효과는 14일 반영 확인·28일+ 겹치지 않는 비교.
// 12/26 고침: 도메인 이전(12/20) 뒤 노출 대부분이 새 속성에서 나는데 옛 속성만 분석했다 → 두 속성을 받아 경로 기준으로 합친다.
//   새 속성은 28d-penpal/·90d-penpal/·pages-penpal/. 쪽별 검색어는 노출 상위 쪽 자리를 먼저 주고, 그 속성에서 노출이 있는 쪽만 받는다.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { gscExport, readGscCsv } from './gsc-export.mjs';

// 속성 → 폴더 이름 꼬리. 옛 속성은 12/14 부터 쌓인 폴더 이름을 그대로 쓴다
const PROPS = [{ site: 'lettie-dating.com', tail: '' }, { site: 'lettie-penpal.com', tail: '-penpal' }];
const STATE = join(homedir(), '.lettie-seo-daily');
const ROOT = join(STATE, 'measure', 'gsc');
const TOP_PAGES = 8; // 쪽별 검색어를 받을 28일 노출 상위 쪽 수
const MAX_PAGES = 16; // 노출 상위 쪽을 먼저, 그다음 변경 쪽(최근 것부터) — 이만큼까지
const slug = (path) => (path.replace(/^\//, '').replace(/\//g, '_') || '_home');
const pathOf = (url) => url.replace(/^https:\/\/lettie-(dating|penpal)\.com/, '') || '/';
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const byImpr = (rows) => [...rows].sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks);
const NOISE_PAGE = '/en/blog/what-is-a-pen-pal'; // 노출 절반·데스크톱 ~50위·클릭 0 — 회복 판단에서 따로 뺀다

/** 두 속성의 같은 줄을 더한다: 클릭·노출은 합, 순위는 노출 가중 평균, CTR 은 다시 계산 */
function mergeRows(lists, keyOf = (k) => k) {
  const m = new Map();
  for (const r of lists.flat()) {
    const k = keyOf(r.key);
    const o = m.get(k) || { key: k, clicks: 0, impressions: 0, w: 0 };
    o.clicks += r.clicks; o.impressions += r.impressions; o.w += r.position * r.impressions;
    m.set(k, o);
  }
  return [...m.values()].map(({ w, ...o }) => ({ ...o, ctr: o.impressions ? (o.clicks / o.impressions) * 100 : 0, position: o.impressions ? w / o.impressions : 0 }));
}
const byDate = (rows) => rows.sort((a, b) => a.key.localeCompare(b.key));

/** 탭 구분 상태 파일(첫 줄 머리) */
function readTsv(name) {
  const f = join(STATE, name);
  if (!existsSync(f)) return [];
  const [head, ...rows] = readFileSync(f, 'utf8').split('\n').filter(Boolean);
  const keys = head.split('\t');
  return rows.map((l) => Object.fromEntries(l.split('\t').map((v, i) => [keys[i], v])));
}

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
  const tryExport = async (label, days, out, filter, site) => {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try { return await gscExport(days, out, filter, site); } catch (e) { if (attempt === 2) errors.push(`${label}: ${e.message}`); }
    }
    return null;
  };
  for (const { site, tail } of PROPS) {
    await tryExport(`28일 ${site}`, 28, join(dir, `28d${tail}`), '', site);
    await tryExport(`3개월 ${site}`, 90, join(dir, `90d${tail}`), '', site);
  }
  const perSite = PROPS.map(({ tail }) => readGscCsv(join(dir, `28d${tail}`, '페이지.csv')));
  const shown = perSite.map((rows) => new Set(rows.map((r) => pathOf(r.key))));
  const top = byImpr(mergeRows(perSite, pathOf)).slice(0, TOP_PAGES).map((r) => r.key);
  const changed = readChanges().filter((c) => /^\/[\w/-]*$/.test(c.page || '') && daysBetween(c.date, date) <= 45).sort((a, b) => b.date.localeCompare(a.date)).map((c) => c.page);
  const pages = [...new Set([...top, ...changed])].slice(0, MAX_PAGES);
  for (const p of pages) {
    for (const [i, { site, tail }] of PROPS.entries()) {
      if (!shown[i].has(p)) continue; // 28일 표에 없으면 노출 0 — 받을 것이 없다
      // 홈도 「https://…com/」 — 끝 「/」 가 없으면 정확히 일치 필터가 0 을 준다
      await tryExport(`쪽 ${site}${p}`, 28, join(dir, `pages${tail}`, slug(p)), `&page=!${encodeURIComponent(`https://${site}${p}`)}`, site);
    }
  }
  return { dir, pages, errors };
}

function load(date) {
  const dir = join(ROOT, date);
  if (!existsSync(join(dir, '28d', '페이지.csv'))) return null;
  const read = (kind, file) => PROPS.map(({ tail }) => readGscCsv(join(dir, `${kind}${tail}`, file)));
  const slugs = new Set(PROPS.flatMap(({ tail }) => { const d = join(dir, `pages${tail}`); return existsSync(d) ? readdirSync(d) : []; }));
  const perPage = {};
  for (const s of slugs) {
    const pg = mergeRows(read('pages', join(s, '페이지.csv')), pathOf)[0];
    if (pg) perPage[pg.key] = { total: pg, queries: byImpr(mergeRows(read('pages', join(s, '검색어 수.csv')))), chart: byDate(mergeRows(read('pages', join(s, '차트.csv')))) };
  }
  const charts = read('28d', '차트.csv');
  return {
    date,
    both: existsSync(join(dir, '28d-penpal', '페이지.csv')),
    queries: byImpr(mergeRows(read('28d', '검색어 수.csv'))),
    pages: byImpr(mergeRows(read('28d', '페이지.csv'), pathOf)),
    countries: byImpr(mergeRows(read('28d', '국가.csv'))),
    chart: byDate(mergeRows(charts)),
    newChart: charts[1],
    pages90: mergeRows(read('90d', '페이지.csv'), pathOf),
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
  const nt = totals(cur.newChart);
  out.push(cur.both ? `- 옛·새 주소 속성을 합친 값이다. 새 주소 몫: ${nt.clicks}클릭·${nt.impressions}노출.` : '- **새 주소 속성 내보내기가 없다 — 옛 주소만의 값이다.** 노출이 준 것처럼 보여도 이전 때문일 수 있다.');
  if (base && cur.both && !base.both && baseDate >= '2026-12-20') out.push(`- **비교 주의:** ${baseDate} 내보내기는 옛 주소만 받았다. 늘어난 노출·「새로 보이는 검색어」에는 측정 범위가 넓어진 몫이 섞여 있다 — 성과로 쓰지 말 것.`);
  const qShown = cur.queries.reduce((s, r) => s + r.impressions, 0);
  const qClicks = cur.queries.reduce((s, r) => s + r.clicks, 0);
  out.push(`- 검색어가 보이는 행 ${cur.queries.length}개(노출 ${qShown}/${t.impressions}·클릭 ${qClicks}/${t.clicks}) — 나머지는 구글이 익명 처리. 클릭 대부분이 검색어 없이 온다: 검색어 표만 보고 고르지 말 것. 노출 있는 쪽 ${cur.pages.length}개(3개월 ${cur.pages90.length}개), 클릭 낸 쪽 ${cur.pages.filter((r) => r.clicks > 0).length}개.`);

  // 겹치지 않는 주별 — 「앞 7일의 N배」 한 쌍만 보면 들쭉날쭉한 주를 회복으로 읽는다(12/15 「1.6배」가 그랬다)
  const noise = cur.perPage[NOISE_PAGE]?.chart || [];
  const nmap = new Map(noise.map((r) => [r.key, r.impressions]));
  const weeks = [];
  for (let i = cur.chart.length; i >= 7; i -= 7) weeks.unshift(cur.chart.slice(i - 7, i));
  if (weeks.length) {
    const cell = (w) => { const im = w.reduce((s, r) => s + r.impressions, 0); const cl = w.reduce((s, r) => s + r.clicks, 0); const nz = w.reduce((s, r) => s + (nmap.get(r.key) || 0), 0); return `${w[0].key.slice(5)}~${w.at(-1).key.slice(5)} ${im}노출·${cl}클릭${noise.length ? `(${NOISE_PAGE.split('/').pop()} 뺀 노출 ${im - nz})` : ''}`; };
    out.push(`- 겹치지 않는 주별: ${weeks.map(cell).join(' → ')}`);
  }

  // 급락 전 성과 쪽 — 지금 노출이 없어서 아래 후보 묶음에는 안 잡힌다. 품질 감사로 하루 한 쪽씩 본다
  const lost = readTsv('lost-pages.tsv');
  if (lost.length) {
    const audits = readTsv('audit.tsv');
    const recent = new Set(readChanges().filter((c) => daysBetween(c.date, date) < 14).map((c) => c.page));
    out.push('', '#### 급락 전 성과 쪽 — 품질 감사 차례 (lost-pages.tsv, 클릭 많던 순)');
    let next = null;
    for (const l of lost) {
      const now = cur.pages.find((r) => pathOf(r.key) === l.쪽);
      const a = audits.filter((x) => x.쪽 === l.쪽).at(-1);
      const busy = recent.has(l.쪽);
      if (!a && !busy && !next) next = l.쪽;
      out.push(`- ${l.쪽} 급락 전 ${l.클릭}클릭·${l.노출}노출 → 지금 28일 ${now ? `${now.clicks}클릭·${now.impressions}노출·${f1(now.position)}위` : '노출 0'} | ${a ? `감사 ${a.날짜}: ${a.결과}` : busy ? '14일 규칙(최근 변경)' : '감사 안 함'}${l.쪽 === next ? ' ← 다음 차례' : ''}`);
    }
  }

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
    out.push('', '#### 바꾼 쪽 추적 (changes.tsv, 최근 60일) — 14일까지는 반영 확인만, 28일 창이 변경 뒤 날짜로만 채워지는 31일째부터 전후 비교, 전후 노출 합이 100 아래면 판단 유보');
    const all = earlier.concat(date);
    for (const c of changes) {
      const now = cur.perPage[c.page]?.total || cur.pages.find((r) => pathOf(r.key) === c.page);
      const bDate = all.filter((d) => d <= c.date).at(-1);
      const before = bDate ? (load(bDate)?.pages || []).find((r) => pathOf(r.key) === c.page) : null;
      const age = daysBetween(c.date, date);
      const n = (now?.impressions || 0) + (before?.impressions || 0);
      const stage = age < 14 ? '반영 확인 전' : age < 31 ? '반영 확인만 — 28일 창에 변경 전 날짜가 섞여 효과 판정 안 함' : n < 100 ? '전후 안 겹침 — 노출이 적어 판단 유보' : '전후 안 겹침 — 비교 가능';
      out.push(`- ${c.date} ${c.pr} ${c.page} (${c.kind}, ${age}일째 — ${stage}): 지금 ${now ? row(now) : '28일 노출 0'}${before ? ` | ${bDate} 내보내기 ${row(before)}` : c.note ? ` | ${c.note}` : ''}`);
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
