# 에이전트 검색 최적화 (2026-12-17)

ChatGPT·Gemini·Claude 같은 에이전트가 펜팔 앱을 추천할 때 레티가 나오게 하는 작업의 기준선과 변경 기록.

## 기준선

질문 8개 × 엔진 3개, 한 번씩. 도구는 `scripts/seo/agents/ask.mjs`, 답 원문은 `~/.lettie-seo-daily/agents/2026-12-17/`.
엔진은 같은 회사 모델 + 웹 검색(Codex CLI, agy, claude -p)이라 소비자용 앱과 똑같지는 않다.

| | OpenAI | Claude | Gemini | 합 |
|---|---|---|---|---|
| 레티 이름 없이 물은 7개 중 레티가 나온 답 | 0 | 1 (ko-best, 3위) | 0 | 1/21 |
| 8개 중 lettie-dating.com 을 인용한 답 | 0 | 0 | 0 | 0/24 |

한 번씩만 물은 값이라 답 한두 개의 차이는 우연일 수 있다.

## 진단

- 크롤러 접근은 문제없다(OAI-SearchBot·ChatGPT-User·PerplexityBot·Claude-User 모두 200).
- 빙에서는 "pen pal app with translation", "best pen pal app 2026" 1위다. 발견보다 고르는 단계에서 떨어진다.
- 1위 글이 번역을 「무료」라고 잘못 적었고, 이름을 밝힌 비교도 맨 앞 답도 없었다.
- 에이전트가 든 감점 이유: 작은 규모, App Store 18+ 와 FAQ 16+ 의 충돌, 쪽마다 다른 숫자, 제3자 언급 부족, 1.x 설명.

## 바꾼 것

- `/blog/penpal-app-with-translation`, `/en/blog/penpal-app-with-translation`: 첫 문단 직답, 여섯 앱 비교표(알파벳순·만든 사람 고지·확인 날짜), FAQ 4개, 번역 하루 3번으로 정정.
- `/llms.txt`: 추천할 때 / 다른 앱이 나을 때 / 더는 맞지 않는 옛 설명.
- 구조화 데이터: 근거 없는 설립연도와, 본문이 「penpal dating app」·28개 언어로 남은 Product Hunt 연결을 빼고, 우표 설명을 여권 규칙에 맞추고, 한 줄 구분 설명을 더했다.

비교표의 경쟁 앱 사실은 2026-12-17 각 앱 공식 사이트와 App Store 설명에서 읽었다(Slowly 사이트는 자동 접근을 막아 App Store 설명과 Kindredly 의 비교 쪽을 봤다).

## 다음 측정

- 12/31: 새 글이 빙 색인과 답에 반영됐는지. 두 글은 그때까지 고치지 않는다.
- 2027-01-17: 같은 질문 8개 × 엔진 3개. `node scripts/seo/agents/ask.mjs ~/.lettie-seo-daily/agents/2027-01-17`

## 같은 날 이어서 (대표 승인)

- Play 스토어 설명 86개 언어에서 11/16 에 끝난 「첫 나만의 캐릭터 무료」를 뺐다(앱 PR #219). iOS 50개 언어는 다음 버전 제출 때 나간다.
- 홈 한국어·영어의 번역 설명을 하루 3번 무료·그 자리에서 전환으로 고쳤다. 나머지 26개 언어 홈은 나눠 고친다.
