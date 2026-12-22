// 서치 콘솔 읽기 도구 (읽기 전용, CDP 9333). 매일 점검(measure.mjs)과 에이전트가 같이 쓴다.
//   node scripts/seo/daily/gsc.mjs days [일수] [필터]      날짜별 확정치 클릭·노출 (필터 예: '&page=*%2Fen%2Fpenpal-app' '&country=kor' '&query=*lettie')
//   node scripts/seo/daily/gsc.mjs pages [일수] [필터]     쪽별 클릭·노출 (노출 많은 순)
//   node scripts/seo/daily/gsc.mjs queries [일수] [필터]   검색어별 클릭·노출
//   node scripts/seo/daily/gsc.mjs index                   색인 생성됨·안 됨 수와 이유
//   node scripts/seo/daily/gsc.mjs issues                  수동 조치·보안 문제
// 함정: 성과 보고서 URL 의 num_of_days 는 화면 보기 값(7·28·90)만 먹고, 그 밖의 값(35 등)은 3개월이다. 기간을 나누려면 days 로 날짜별을 받는다.
// CTR·순위까지 받으려면 표를 읽지 말고 gsc-export.mjs(내보내기 CSV)를 쓴다.
// 「최근 24시간」 보기는 잠정치라 쓰지 않는다 — 확정치는 2~3일 늦다.
import { withTab, sleep, GSC_AU, assertGscAccess } from './cdp.mjs';

// 12/20 도메인 이전(lettie-dating.com → lettie-penpal.com, 옛 주소도 살아 있고 canonical 은 새 주소): 두 속성을 다 읽어 합친다.
// 옛 속성에 기록이 있고, 새 속성은 색인이 옮겨 가며 쌓인다. GSC_SITES=lettie-penpal.com 처럼 하나만 읽을 수도 있다.
export const SITES = (process.env.GSC_SITES || 'lettie-dating.com,lettie-penpal.com').split(',').map((x) => x.trim()).filter(Boolean);
const RES = (site) => `resource_id=sc-domain%3A${site}${GSC_AU}`;
const PERF = (site, breakdown, days, filter = '') =>
  `https://search.google.com/search-console/performance/search-analytics?${RES(site)}&num_of_days=${days}&breakdown=${breakdown}${filter}`;
/** 키별 [클릭, 노출] 을 더한다 */
const addRows = (into, rows) => { for (const [k, [c, i]] of rows) { const o = into.get(k) || [0, 0]; into.set(k, [o[0] + c, o[1] + i]); } return into; };

async function readTable(url, rowRe, maxPages = 60) {
  return withTab(url, async ({ ev, click }) => {
    for (let i = 0; i < 30; i++) { await sleep(1000); if (i === 4) await assertGscAccess(ev); if (i > 8 && /총 ?노출수|Total impressions/.test((await ev('document.body.innerText')) || '')) break; }
    const rows = new Map();
    for (let pg = 0; pg < maxPages; pg++) {
      const txt = (await ev('document.body.innerText')) || '';
      for (const m of txt.matchAll(rowRe)) rows.set(m[1], [Number(m[2].replace(/,/g, '')), Number(m[3].replace(/,/g, ''))]);
      const rect = await ev(`(()=>{const b=[...document.querySelectorAll('[aria-label="Next page"],[aria-label="다음 페이지"]')].filter(e=>e.offsetParent).pop();if(!b||b.getAttribute('aria-disabled')==='true'||b.disabled)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
      if (!rect) break;
      // 다음 쪽이 실제로 바뀔 때까지 기다린다 — 1.5초 고정으로는 표가 안 넘어간 채 끝나는 날이 있었다(11/13 날짜 표 10줄만)
      const before = (txt.match(rowRe) || [])[0] || '';
      await click(rect.x, rect.y);
      for (let w = 0; w < 12; w++) { await sleep(500); const now = (((await ev('document.body.innerText')) || '').match(rowRe) || [])[0] || ''; if (now && now !== before) break; }
    }
    return rows;
  });
}

const toIso = (k) => { const [y, m, d] = k.replace(/\.$/, '').split('. ').map(Number); return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`; };

/** 날짜별 확정치 [{date, clicks, impressions}] 오래된 순 */
export async function gscDays(days = 30, filter = '', minRows = 60) {
  // 표는 늘 3개월(90줄 안팎)이다. 덜 읽혔으면(쪽 넘기기 실패) 두 번까지 다시 읽는다 — 앞 7일 비교가 틀어진다(11/13)
  // 필터를 건 표는 노출 없는 날이 빠져 줄이 적은 게 정상이다 — minRows 를 낮춰 부른다
  // 새 속성은 처음엔 줄이 적은 게 정상이다 — 기록 있는 첫 속성만 minRows 로 다시 읽는다
  const all = new Map();
  for (const [si, site] of SITES.entries()) {
    let rows = new Map();
    const need = site === 'lettie-dating.com' ? minRows : 0;
    for (let attempt = 0; attempt < 3 && (attempt === 0 || rows.size < need); attempt++) {
      const r = await readTable(PERF(site, 'date', days, filter), /^(20\d\d\. \d+\. \d+\.)\t(\d[\d,]*)\t(\d[\d,]*)$/gm, 20);
      if (r.size > rows.size) rows = r;
    }
    addRows(all, rows);
  }
  return [...all].map(([k, [clicks, impressions]]) => ({ date: toIso(k), clicks, impressions })).sort((a, b) => a.date.localeCompare(b.date));
}

/** 쪽별 [{page, clicks, impressions}] 노출 많은 순 */
export async function gscPages(days = 90, filter = '') {
  const rows = new Map();
  for (const site of SITES) addRows(rows, await readTable(PERF(site, 'page', days, filter), /^(https:\/\/lettie-(?:dating|penpal)\.com\S*)\t(\d[\d,]*)\t(\d[\d,]*)$/gm));
  return [...rows].map(([page, [clicks, impressions]]) => ({ page, clicks, impressions })).sort((a, b) => b.impressions - a.impressions);
}

/** 검색어별 [{query, clicks, impressions}] — 구글이 익명 처리한 검색어는 빠진다 */
export async function gscQueries(days = 90, filter = '') {
  const rows = new Map();
  for (const site of SITES) addRows(rows, await readTable(PERF(site, 'query', days, filter), /^([^\t\n]{1,120})\t(\d[\d,]*)\t(\d[\d,]*)$/gm, 10));
  return [...rows].filter(([q]) => !/^20\d\d\. /.test(q)).map(([query, [clicks, impressions]]) => ({ query, clicks, impressions })).sort((a, b) => b.impressions - a.impressions);
}

/** 색인 생성됨·안 됨 수와 이유별 수 */
export async function gscIndex() {
  // 속성마다 읽어 더한다 — bySite 에 속성별 값도 남긴다
  const bySite = {};
  for (const site of SITES) bySite[site] = await gscIndexOf(site);
  const vals = Object.values(bySite);
  const sumOf = (k) => (vals.every((v) => v[k] == null) ? null : vals.reduce((a, v) => a + (v[k] || 0), 0));
  const reasons = {};
  for (const v of vals) for (const [k, n] of Object.entries(v.reasons || {})) reasons[k] = (reasons[k] || 0) + n;
  return { indexed: sumOf('indexed'), notIndexed: sumOf('notIndexed'), updated: vals.map((v) => v.updated).filter(Boolean)[0] || '', reasons, bySite };
}

async function gscIndexOf(site) {
  return withTab(`https://search.google.com/search-console/index?${RES(site)}`, async ({ ev }) => {
    await sleep(9000);
    await assertGscAccess(ev);
    const L = ((await ev('document.body.innerText')) || '').split('\n').map((s) => s.trim());
    const after = (label) => { const i = L.indexOf(label); return i >= 0 ? Number((L[i + 1] || '').replace(/,/g, '')) : null; };
    const k = L.findIndex((l) => /생성되지 않는 이유/.test(l));
    const reasons = {};
    if (k >= 0) {
      let cur = null;
      for (const l of L.slice(k, k + 60)) {
        const m = l.match(/^(.+?)\t(웹사이트|Google 시스템)/);
        if (m) cur = m[1].trim();
        else if (cur && /^\d[\d,]*$/.test(l)) { reasons[cur] = Number(l.replace(/,/g, '')); cur = null; }
      }
    }
    const updated = (L.find((l) => /^최종 업데이트/.test(l)) || '').replace('최종 업데이트:', '').trim();
    return { indexed: after('색인 생성됨'), notIndexed: after('색인이 생성되지 않은 페이지'), updated, reasons };
  });
}

/** 수동 조치·보안 문제 — 둘 다 「감지된 문제 없음」이면 ok */
export async function gscIssues() {
  // 화면이 늦게 뜨는 날이 있다(11/13 8초로는 보안 화면이 비어 「확인 필요」 오판) — 문구가 나올 때까지 25초까지 기다린다
  const read = (path, site) => withTab(`https://search.google.com/search-console/${path}?${RES(site)}`, async ({ ev }) => {
    let t = '';
    for (let i = 0; i < 25; i++) { await sleep(1000); if (i === 4) await assertGscAccess(ev); t = (await ev('document.body.innerText')) || ''; if (i > 4 && /감지된 문제 없음|No issues detected|문제가 감지|issues? detected/i.test(t)) break; }
    return t;
  });
  const ok = (t) => /감지된 문제 없음|No issues detected/.test(t);
  let manualActionsOk = true; let securityOk = true;
  for (const site of SITES) {
    manualActionsOk = ok(await read('manual-actions', site)) && manualActionsOk;
    securityOk = ok(await read('security-issues', site)) && securityOk;
  }
  return { manualActionsOk, securityOk };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd = 'days', a, b] = process.argv.slice(2);
  if (cmd === 'days') for (const r of await gscDays(a || 30, b)) console.log(`${r.date}\t${r.clicks}\t${r.impressions}`);
  else if (cmd === 'pages') for (const r of await gscPages(a || 90, b)) console.log(`${r.page}\t${r.clicks}\t${r.impressions}`);
  else if (cmd === 'queries') for (const r of await gscQueries(a || 90, b)) console.log(`${r.query}\t${r.clicks}\t${r.impressions}`);
  else if (cmd === 'index') console.log(JSON.stringify(await gscIndex(), null, 1));
  else if (cmd === 'issues') console.log(JSON.stringify(await gscIssues()));
  else { console.error('명령: days|pages|queries|index|issues'); process.exit(2); }
}
