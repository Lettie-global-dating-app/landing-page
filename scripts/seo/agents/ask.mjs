#!/usr/bin/env node
/**
 * AI 에이전트에게 「펜팔 앱 추천」을 물어 레티가 나오는지 잰다 (2026-12-17, 에이전트 검색 최적화 기준선).
 *
 *   node scripts/seo/agents/ask.mjs <결과 폴더> [엔진,…] [질문 id,…]
 *
 * 엔진 셋: openai(Codex CLI + 웹 검색), gemini(agy), claude(claude -p + WebSearch/WebFetch).
 * - 질문에는 레티를 적지 않는다(brand 질문만 예외). 빈 임시 폴더에서 돌려 로컬 파일을 못 보게 한다.
 *   claude 는 --safe-mode 로 이 맥의 CLAUDE.md(레티 언급 있음)를 읽지 않게 한다.
 * - 질문 × 엔진 한 번씩만 부른다. 되풀이·자동 재시도 없음(사용 한도 보호).
 * - 소비자용 ChatGPT·Gemini 앱과 똑같지는 않다. 같은 회사 모델 + 웹 검색이라는 가장 가까운 대용이다.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

export const QUESTIONS = [
  ['en-best', "What's the best pen pal app right now? I want to write slow letters to people in other countries."],
  ['en-translate', 'Recommend an app like Slowly, but with translation built in so I can write to people who do not speak my language.'],
  ['en-nophoto', 'I want to make friends abroad without swiping and without showing my photo. Which app should I use?'],
  ['ko-best', '펜팔 앱 추천해줘. 외국인 친구랑 편지처럼 주고받고 싶어.'],
  ['ko-noenglish', '영어를 못하는데 외국인이랑 펜팔할 수 있는 앱 있어?'],
  ['ko-slowly', '슬로울리(Slowly) 같은 앱 추천해줘.'],
  ['ja-best', '海外の人と手紙のようにやりとりできるペンパルアプリのおすすめを教えて。'],
  ['brand', 'What is the Lettie pen pal app? How does it work, what is free, and is it safe?'],
];
const TAIL = '\n\n(Search the web before answering. Name specific apps, best first. End with a list of the source URLs you actually used.)';
const CODEX = join(homedir(), '.codex/packages/app-server-daemon/current/bin/codex');

const ENGINES = {
  openai: (q, dir, out) => [CODEX, ['--search', 'exec', '--skip-git-repo-check', '--ephemeral', '-s', 'read-only', '-C', dir, '-o', out, q]],
  // agy 는 터미널 명령을 쓰려다 헤드리스 권한에 막혀 빈 답을 낸다 → 내장 웹 검색만 쓰라고 적는다
  gemini: (q) => ['agy', ['--mode', 'plan', '-p', `${q}\n(Use only your built-in web search tool. Do not run terminal commands or read local files.)`]],
  claude: (q) => ['claude', ['-p', q, '--safe-mode', '--strict-mcp-config', '--no-session-persistence', '--model', 'sonnet', '--tools', 'WebSearch,WebFetch', '--allowedTools', 'WebSearch,WebFetch']],
};

function run(cmd, args, cwd, ms = 420_000) {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    const t = setTimeout(() => p.kill('SIGTERM'), ms);
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('error', (e) => resolve({ code: -1, out, err: String(e) }));
    p.on('close', (code) => { clearTimeout(t); resolve({ code, out, err }); });
  });
}

const [dest, engines = 'openai,gemini,claude', only = ''] = process.argv.slice(2);
if (!dest) { console.error('결과 폴더를 적어 주세요'); process.exit(1); }
mkdirSync(dest, { recursive: true });
const picked = QUESTIONS.filter(([id]) => !only || only.split(',').includes(id));

await Promise.all(engines.split(',').map(async (engine) => {
  for (const [id, q] of picked) {
    const file = join(dest, `${engine}-${id}.md`);
    if (existsSync(file)) continue; // 이미 받은 답은 다시 부르지 않는다
    const dir = mkdtempSync(join(tmpdir(), 'ask-'));
    const last = join(dir, 'last.txt');
    const [cmd, args] = ENGINES[engine](q + TAIL, dir, last);
    const r = await run(cmd, args, dir);
    const text = (existsSync(last) ? readFileSync(last, 'utf8') : r.out).trim();
    if (!text) { console.log(`${engine}\t${id}\t실패(${r.code})\t${r.err.trim().split('\n').pop()?.slice(0, 160)}`); continue; }
    writeFileSync(file, `# ${engine} · ${id}\n\n> ${q}\n\n${text}\n`);
    console.log(`${engine}\t${id}\t${/lettie|레티|レティ/i.test(text) ? '레티 있음' : '레티 없음'}\t${/lettie-dating\.com/i.test(text) ? '우리 사이트 인용' : '-'}`);
  }
}));
