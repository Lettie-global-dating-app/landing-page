#!/usr/bin/env node
/**
 * 옛 제품 사실이 문구에 다시 들어오지 않게 막는다 (npm run check:facts, 빌드 전 prebuild 로도 돈다).
 * 2026-09-30: 앱은 73개 언어인데 랜딩 38개 파일 200여 곳이 "28개 언어", 발견 "8시간마다", 배달 "최소 30분",
 * 홈 통계 "150+개국"(실제 78)을 말하고 있었다. 정본은 src/data/facts.ts · src/data/letterMap.ts.
 * 규칙을 바꾸려면 facts.ts 주석과 이 목록을 함께 고친다.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const STALE = [
  ['번역 언어 수 28 (지금 70개 넘음)', /(?<![\d.,:/-])28 ?(개 ?언어|languages|idiomas|langues|Sprachen|lingue|bahasa|языков|языках|भाषाओं|भाषाएँ|か国語|言語|种语言|種語言)/],
  ['발견 8시간마다 (2026-09-21 부터 하루 한 번)', /(8 ?시간마다|every (8|eight) hours|cada ocho horas|a cada oito horas|toutes les huit heures|alle acht Stunden|ogni otto ore|setiap delapan jam|каждые восемь часов|हर आठ घंटे|8時間ごと|每 ?8 ?小时)/i],
  ['배달 최소 30분 (최소 1시간)', /(최소 30분|30분~24시간|at least 30 minutes|30 minutes to 24 hours|Minimum 30 minutes)/],
  ['가입 나라 150+ (COMMUNITY.countries 를 쓸 것)', /'150\+'/],
  ['무료 편지 하루 3통 (하루 1통)', /(하루 편지 3통|three letters a day)/],
  // 2026-09-27 부터 발견에 AI 계정의 편지도 나온다 → 홈 하단 문구로 "진짜 사람"을 약속하지 않는다
  ['홈 하단 "진짜 사람" (발견에 AI 계정 편지가 섞인다)', /tag: '[^']*(진짜 사람|real people|personas reales|pessoas reais|本物の人|vraies personnes|真人|echte Menschen|असली लोग|orang sungguhan|настоящие люди|persone vere)/],
  // 2.0.31 부터 번역은 그 자리에서 바뀐다(예전엔 원문 아래 상자). "나란히"는 둘 다 틀린 말이다 (2026-10-18)
  ['번역을 원문과 나란히 (그 자리에서 바뀐다)', /(원문과 번역(문)?을 나란히|원문과 나란히 보|original and (the )?translation (are )?(shown )?side by side|both versions sit (side by side|next to each other)|shown beside the original|with the original shown beside it|you can read the original alongside the translation)/i],
  // 같은 옛 표시의 영어 꼴 — 2026-12-27·29 글 6편에서 고쳤다. 일반 조언("Read the original next to the translation")은 걸지 않는다
  ['번역 원문을 옆에 (그 자리에서 바뀐다)', /(you can (see|read) the original (next to|beside|alongside) the translation|with the original shown (alongside|beside|next to)|original (is )?shown (alongside|beside|next to) the translation)/i],
  // 무료 번역은 하루 3번이고 Plus 가 무제한이다 (FACTS.translateFreePerDay, 2026-10-26)
  ['번역 무제한 무료 (무료 하루 3번·Plus 무제한)', /(translat[a-z]*[^.]{0,60}without metering|unmetered translation)/i],
  // 「5통 뒤 연락처 교환」은 1.x 규칙이고 2.0 에서 없어졌다 (2026-09-24 4곳, 2026-12-29 interpals 대안 글)
  ['5통 뒤 연락처 (2.0 에서 없어짐)', /(contact[^.]{0,40}(until|after) (five|5) letters|(until|after) (we exchange )?(five|5) letters[^.]{0,40}contact|(five|5) letters[^.]{0,30}before contact|연락처[^.]{0,20}(편지 )?5통 ?(이후|뒤|후)|5통[^.]{0,20}(뒤|후|이후|지나)[^.]{0,10}연락처)/i],
  // 발견 편지 순서는 2026-09-27 부터 관심사 점수가 아니다(facts.ts 발견 순서). 학습 언어로 펜팔을 추천하는 기능도 없다 (2026-12-22 가이드, 12-30 FAQ)
  ['발견 관심사 순·학습 언어 추천 (9/27 부터 아님)', /(발견에서 관심사가 겹치는 편지|share an interest with you come first|관심사와 배우고 싶은 언어를 설정|languages you want to learn, and you\\?'ll receive)/i],
  // 편지는 번갈아 쓰고 새 편지 띄우기는 무료 하루 1통이다. 신고 「24시간 안 검토」는 근거 없는 약속 (영어 FAQ 2026-11-26, 한국어 12-30)
  ['편지 무제한 전송 (번갈아 쓰기·띄우기 하루 1통)', /(편지 전송에는 제한이 없|no limit on sending letters|send as many letters as you like)/i],
  ['신고 24시간 안 검토 (근거 없는 약속)', /(24 ?시간 ?(내|안)에 검토|review within 24 hours)/i],
  // Slowly 가 편지 번역을 어떻게 하는지는 공개 정보로 확인 못 했다(lettie-vs-slowly 12-18, 번역 비교 글 12-17). 「별도·유료·가장 잦은 불만」 단정은 근거가 없다 (2026-12-31 비교 글 2편)
  ['Slowly 번역 별도·유료 단정 (확인 못 함)', /(번역은 별도[.,]|translation is separate[.,;]|most common complaint about Slowly is translation|Slowly에서 가장 자주 나오는 아쉬움이 번역|\| (외부·유료|External \/ paid) \|)/],
  // 나라 우표는 여권 도장(5통·각자 2통)과 함께 온다. 편지가 닿기만 해서 모이지 않는다 (2026-10-18)
  ['나라마다 우표가 모인다 (여권 규칙: 5통·각자 2통)', /(편지가 닿은 나라마다 우표|나라마다 모이는 우표|그 나라의 우표가 우표첩에 모입니다|adds its stamp to your album|A stamp for every country you reach)/],
  // 젬으로 여는 무제한 대화는 없어졌다(2026-10-07 「한 번 더 보내기」, Plus 는 기다림 없음) (2026-10-18)
  ['젬으로 무제한 대화 (없어진 기능)', /(젬으로 (\*\*)?무제한 대화|무제한 대화를 열|unlock (an )?(\*\*)?unlimited conversation|unlimited conversation can be unlocked|unlimited back-and-forth|unlimited conversations, stamp draws)/i],
  // 2026-11-16 부터 첫 나만의 캐릭터 그리기도 젬이 든다(backend #104). 기본 16종만 무료, 파츠 꾸미기는 무료·프리미엄 파츠는 젬/Plus
  ['첫 캐릭터 무료 (2026-11-16 꺼짐)', /(첫 (나만의 )?캐릭터(는|까지)? ?무료|첫 나만의 캐릭터|두 번째 캐릭터|first one is free|first (own |custom )?character (is )?free|your first (own|custom) character)/i],
  // 레티는 펜팔 앱이다 (2026-09-21 대표 지시). 홈·FAQ 문구에 데이팅·연애 매칭 표현을 쓰지 않는다
  ['홈·FAQ 에 데이팅 표현 (펜팔 앱이다)', /(데이팅|소개팅|\bdating\b|\bflört|hẹn hò|หาคู่|\bdaten\b|seznamk|randk[ai]|побачен|γνωριμί|întâlniri romantice|kencan|cita romántica|encontro amoroso|rencontres amoureuses|出会い系|约会)/i, /src[\/](i18n[\/]home|data[\/](faq|articles))[\/]/],
];
// 과거 시점을 설명하는 문장은 허용 (예: llms.txt 의 "every eight hours until 2026-09-21", 「없어진 기능」 목록)
const ALLOW = [/until 2026-09-21/, /that feature was removed/];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(name)) files.push(p);
  }
})('src');

let bad = 0;
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const [why, re, only] of STALE) {
      if (only && !only.test(f)) continue;
      if (re.test(line) && !ALLOW.some((a) => a.test(line))) {
        bad++;
        console.error(`${f}:${i + 1}  ${why}\n    ${line.trim().slice(0, 160)}`);
      }
    }
  });
}
if (bad) {
  console.error(`\n옛 제품 사실 ${bad}곳 — 정본(src/data/facts.ts)에 맞춰 고치세요.`);
  process.exit(1);
}
console.log(`check:facts ok (${files.length} files)`);
