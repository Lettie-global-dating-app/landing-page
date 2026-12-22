import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
// 자동화 크롬(CDP 9333, ~/.lettie-chrome — 구글 로그인됨)에서 새 탭을 열어 읽고 닫는 도우미. 읽기 전용으로만 쓴다.
// 프로필을 지우거나 다시 복사하지 말 것 — 로그인은 복사로 안 옮겨진다.
export const PORT = 9333;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withTab(url, fn) {
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } };
  // 응답이 안 오는 호출이 전체를 멈추지 않게 8초에서 끊는다 (11/13 색인 화면에서 멈춤)
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (pending.has(i)) { pending.delete(i); r(null); } }, 8000); });
  const ev = async (js) => (await send('Runtime.evaluate', { expression: js, returnByValue: true }))?.result?.value;
  const click = async (x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  try {
    return await fn({ ev, click, send });
  } finally {
    try { ws.close(); } catch {}
    await fetch(`http://127.0.0.1:${PORT}/json/close/${t.id}`).catch(() => {});
  }
}

// 서치 콘솔 계정 고르기 (12/23). 자동화 크롬엔 구글 계정이 여럿이라 기본 계정(authuser=0)이 바뀌면
// 서치 콘솔이 「Oops, you don't have access to this property」(not-verified)를 띄운다 — 12/22 측정 전체가 0이었다.
// 속성 소유 계정을 이메일로 고르면 계정 순서와 상관없다. 공개 저장소라 주소는 여기 적지 않고
// GSC_AUTHUSER 또는 ~/.lettie-seo-daily/gsc-authuser 파일(한 줄)에서 읽는다.
export const GSC_AUTHUSER = process.env.GSC_AUTHUSER || (() => { try { return readFileSync(`${homedir()}/.lettie-seo-daily/gsc-authuser`, 'utf8').trim(); } catch { return ''; } })();
// 화면 언어도 한국어로 못 박는다(hl=ko) — 소유 계정의 화면이 영어라 날짜(「Dec 20, 2026」)·색인 이름표가 한국어 정규식에 안 걸렸다.
export const GSC_AU = `${GSC_AUTHUSER ? `&authuser=${encodeURIComponent(GSC_AUTHUSER)}` : ''}&hl=ko`;
/** 서치 콘솔 탭이 「권한 없음」 화면이면 이유를 붙여 던진다 — 빈 표로 조용히 넘어가지 않게 */
export async function assertGscAccess(ev) {
  const href = (await ev('location.href')) || '';
  if (!/not-verified/.test(href)) return;
  const who = (((await ev('document.body.innerText')) || '').match(/(?:Signed in as|로그인 계정)[:：]?\s*(\S+@\S+)/) || [])[1] || '?';
  throw new Error(`서치 콘솔 권한 없음 — ${who} 로 열림${GSC_AUTHUSER ? '' : ' (gsc-authuser 미설정)'}`);
}
