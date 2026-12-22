// 서치 콘솔 성과 보고서 「내보내기 > CSV 다운로드」 (읽기 전용, CDP 9333). 매일 측정(measure.mjs)이 부른다.
//   node scripts/seo/daily/gsc-export.mjs <일수 28|90> <받을 폴더> [필터]   예: … 28 /tmp/x '&page=*%2Fen%2Fblog%2Fwhat-is-a-pen-pal'
// 받은 zip 은 폴더에 풀고 지운다. 파일: 검색어 수.csv(검색어별)·페이지.csv·국가.csv·기기.csv·차트.csv(날짜별)·필터.csv — 모두 클릭수·노출·CTR·게재 순위.
// 함정:
// - 9333 중계기(cdp_guard)는 Browser.setDownloadBehavior 의 폴더를 무시한다 — 파일은 늘 ~/Downloads 로 간다. 받은 직후 거기서 옮긴다.
// - 내보내기 버튼은 [role=button][aria-label="내보내기"] 로 찾는다(innerText 로는 못 찾는다). 압축은 ditto 로 푼다(unzip 은 한글 파일명이 깨진다).
// - 성과 URL 의 num_of_days 는 화면의 보기 값(7·28·90)만 먹는다(필터.csv 의 「날짜」 줄로 확인). 35 같은 값은 3개월로 돌아간다.
// - 필터: 쪽 하나는 &page=!<인코딩한 전체 주소>(정확히 일치), 포함은 &page=*<인코딩한 경로>, 검색어 포함은 &query=*<인코딩한 검색어>.
// - 「준비됨」 문구는 「총노출수」(띄어쓰기 없음)로 바뀌었다(12/14) — 옛 「총 노출수」만 기다리면 매번 40초를 다 기다린다.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { PORT, sleep, GSC_AU, assertGscAccess } from './cdp.mjs';

// 12/20 도메인 이전: 내보내기 분석은 기록(급락 전후·변경 효과)이 있는 옛 속성에서 한다. 새 속성이 쌓이면 GSC_EXPORT_SITE=lettie-penpal.com
export const EXPORT_SITE = process.env.GSC_EXPORT_SITE || 'lettie-dating.com';
const R = `resource_id=sc-domain%3A${EXPORT_SITE}${GSC_AU}`;
const DOWNLOADS = join(homedir(), 'Downloads');
const PREFIX = `${EXPORT_SITE}-Performance-on-Search-`;

function conn(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } else if (d.method) events.push(d); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (pending.has(i)) { pending.delete(i); r(null); } }, 15000); });
  return { ws, send, events, open: new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }) };
}

/** 내보내기 한 번. 성공하면 outDir 에 CSV 들이 풀리고 { files, range } 를 돌려준다. */
export async function gscExport(days, outDir, filter = '') {
  mkdirSync(outDir, { recursive: true });
  const started = Date.now();
  const ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
  const b = conn(ver.webSocketDebuggerUrl);
  await b.open;
  const url = `https://search.google.com/search-console/performance/search-analytics?${R}&num_of_days=${days}${filter}`;
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
  const p = conn(t.webSocketDebuggerUrl);
  await p.open;
  const ev = async (js) => (await p.send('Runtime.evaluate', { expression: js, returnByValue: true }))?.result?.result?.value;
  const click = async (x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await p.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  const center = (sel) => ev(`(()=>{const e=${sel};if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
  try {
    // 진행 이벤트를 받으려고 켠다(폴더 지정은 중계기가 무시한다)
    await b.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DOWNLOADS, eventsEnabled: true });
    for (let i = 0; i < 40; i++) { await sleep(1000); if (i === 4) await assertGscAccess(ev); if (i > 3 && /총 ?노출수|Total impressions/.test((await ev('document.body.innerText')) || '')) break; }
    const exp = await center(`[...document.querySelectorAll('[role=button][aria-label="내보내기"],[role=button][aria-label="Export"]')].filter(e=>e.offsetParent).pop()`);
    if (!exp) throw new Error('내보내기 버튼 없음');
    await click(exp.x, exp.y);
    let csv = null;
    for (let i = 0; i < 10 && !csv; i++) {
      await sleep(500);
      csv = await center(`[...document.querySelectorAll('[role=menuitem],[role=option],li,div,span')].filter(e=>e.offsetParent&&/(CSV 다운로드|Download CSV)\\s*$/.test((e.innerText||'').trim())&&(e.innerText||'').trim().length<40).pop()`);
    }
    if (!csv) throw new Error('CSV 메뉴 없음');
    await click(csv.x, csv.y);
    let done = null;
    for (let i = 0; i < 60 && !done; i++) { await sleep(1000); done = b.events.find((e) => e.method === 'Browser.downloadProgress' && ['completed', 'canceled'].includes(e.params.state)); }
    if (done?.params.state !== 'completed') throw new Error(`다운로드 ${done ? '취소' : '시간 초과'}`);
  } finally {
    await b.send('Browser.setDownloadBehavior', { behavior: 'default' });
    try { p.ws.close(); } catch {}
    await fetch(`http://127.0.0.1:${PORT}/json/close/${t.id}`).catch(() => {});
    try { b.ws.close(); } catch {}
  }
  // ~/Downloads 에서 방금 받은 zip (같은 이름이 있으면 크롬이 「 (1)」을 붙인다)
  let zip = null;
  for (let i = 0; i < 20 && !zip; i++) {
    zip = readdirSync(DOWNLOADS).filter((f) => f.startsWith(PREFIX) && f.endsWith('.zip'))
      .map((f) => join(DOWNLOADS, f)).filter((f) => statSync(f).mtimeMs >= started - 2000)
      .sort((a, c) => statSync(c).mtimeMs - statSync(a).mtimeMs)[0] ?? null;
    if (!zip) await sleep(500);
  }
  if (!zip) throw new Error('받은 zip 을 ~/Downloads 에서 못 찾음');
  const dest = join(outDir, 'export.zip');
  renameSync(zip, dest);
  execFileSync('ditto', ['-x', '-k', dest, outDir]);
  unlinkSync(dest);
  const range = (readFileSync(join(outDir, '필터.csv'), 'utf8').match(/^날짜,(.+)$/m) || [])[1] || '';
  return { files: readdirSync(outDir).filter((f) => f.endsWith('.csv')), range };
}

/** CSV 한 개 → [{key, clicks, impressions, ctr, position}] (첫 칸이 이름, 나머지 클릭수·노출·CTR·게재 순위) */
export function readGscCsv(file) {
  if (!existsSync(file)) return [];
  const lines = readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).slice(1);
  const parse = (line) => {
    const out = []; let cur = ''; let q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === ',' && !q) { out.push(cur); cur = ''; }
      else cur += ch;
    }
    out.push(cur);
    return out;
  };
  return lines.map(parse).filter((c) => c.length >= 5).map((c) => {
    const n = c.length;
    return {
      key: c.slice(0, n - 4).join(','),
      clicks: Number(c[n - 4]) || 0,
      impressions: Number(c[n - 3]) || 0,
      ctr: parseFloat(c[n - 2]) || 0,
      position: parseFloat(c[n - 1]) || 0,
    };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [days, out, filter = ''] = process.argv.slice(2);
  if (!days || !out) { console.error('사용: gsc-export.mjs <28|90> <폴더> [필터]'); process.exit(2); }
  console.log(JSON.stringify(await gscExport(days, out, filter)));
}
