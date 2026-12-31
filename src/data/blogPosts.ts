import { APP_LANGUAGES, FACTS, HOLIDAY_STAMPS, PASSPORT_STATS, PASSPORT_TITLES, enDate, enUtc, holiday, koDate, koKst } from '@/data/facts';
import { COMMUNITY, LETTER_MAP } from '@/data/letterMap';
import { LETTER_ENDINGS, LETTER_LANGS, LETTER_PETS, LETTER_PHOTOS, LETTER_STATS } from '@/data/letterStats';

/** 편지 지도의 나라별 「보내거나 받은 편지」 수 — 글 속 숫자를 정본에서 읽는다. 없는 나라면 빌드가 멈춘다 */
const mapLetters = (cc: string) => LETTER_MAP.byCountry.find(([c]) => c === cc)![1];

export type BlogPost = {
    id: string;
    title: string;
    titleEn: string;
    description: string;
    descriptionEn: string;
    content: string;
    contentEn: string;
    date: string;
    readTime: string;
    readTimeEn: string;
    category: string;
    categoryEn: string;
    image: string;
    author: string;
    keywords: string[];
    /** 영어 페이지 전용 키워드. 없으면 한국어 keywords 가 그대로 나가 영어권 검색에 무의미하다. */
    keywordsEn?: string[];
    /** 글 하단에 보이는 FAQ. 같은 내용이 FAQPage JSON-LD 로도 나간다 (보이는 글과 구조화 데이터를 다르게 두지 않는다). */
    faq?: { q: string; a: string }[];
    faqEn?: { q: string; a: string }[];
    /** 내용을 실제로 고친 날 (YYYY-MM-DD). dateModified 로 나간다. 내용 변경 없이 올리지 않는다. */
    updated?: string;
    /** 영어 본문만 고친 날 — 없으면 updated. 영어 페이지 dateModified 로 나간다 */
    updatedEn?: string;
    /** 검색 결과용 짧은 제목 (60칸 안). 화면 제목은 title 그대로. */
    seoTitle?: string;
    seoTitleEn?: string;
};

export const blogPosts: Record<string, BlogPost> = {
    'slow-letter-beauty': {
        id: 'slow-letter-beauty',
        title: '느린 편지의 아름다움: 빠름이 지배하는 세상에서',
        titleEn: 'The Beauty of Slow Letters: In a World Dominated by Speed',
        seoTitleEn: 'What Is a Slow Letter? Why Writing Slowly Still Matters',
        description: '모든 것이 빠르게 흘러가는 세상에서, 느리게 주고받는 편지의 가치. 기다림과 설렘, 깊이 있는 소통이 주는 특별한 경험.',
        descriptionEn: 'In a world where everything moves fast, discover the value of slow letters. Experience the special joy of waiting, anticipation, and deep communication.',
        date: '2025-11-18',
        updated: '2026-09-30',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['느린 편지', '슬로우 커뮤니케이션', '펜팔', '기다림의 미학', '깊은 소통', '아날로그 감성', '의미있는 연결', '디지털 디톡스'],
        keywordsEn: ['slow letters', 'slow communication', 'pen pal', 'meaningful connection', 'digital detox', 'analog writing', 'deep conversation'],
        content: `
# 느린 편지의 아름다움: 빠름이 지배하는 세상에서

## 빠름에 지친 우리

모든 것이 빠릅니다. 메시지는 즉시 전달되고, 답장은 곧바로 옵니다.
1초도 기다리지 않는 세상. 그런데 왜 우리는 점점 더 외로워질까요?

**속도가 빠르다고 해서 깊이도 깊은 건 아닙니다.**

### 빠른 소통의 역설

- 메시지는 많지만 대화는 적습니다
- 연결은 많지만 관계는 얕습니다
- 답장은 빠르지만 진심은 부족합니다
- 정보는 많지만 이해는 적습니다

## 편지가 느린 이유

편지는 느립니다. 의도적으로 느립니다.

**쓰는 시간**: 생각을 정리하고, 단어를 고르고, 마음을 담는 시간
**보내는 시간**: 우편함에 넣고, 배달되기를 기다리는 시간
**읽는 시간**: 천천히 한 줄 한 줄 읽으며 상대를 이해하는 시간
**답장하는 시간**: 다시 생각하고, 다시 쓰는 시간

### 이 느림이 주는 것

느림은 단점이 아닙니다. 오히려 느림이기에 가능한 것들이 있습니다.

**깊이**: 빠르게 쓸 때는 놓치는 깊은 생각들
**진심**: 서두르지 않을 때 드러나는 진실한 마음
**설렘**: 답장을 기다리는 동안의 설렘
**존중**: 상대를 위해 시간을 쓴다는 것의 의미

## 기다림의 미학

Lettie에서 편지를 보내고 답장을 기다립니다.
하루가 될 수도, 며칠이 될 수도 있습니다.

**이 기다림이 나쁜가요?**
아닙니다. 이 기다림이야말로 가장 아름다운 순간입니다.

### 기다리는 동안

기다리는 동안 우리는:
- 상대가 무슨 생각을 할지 상상합니다
- 내가 쓴 편지를 다시 떠올립니다
- 다음 편지에 쓸 이야기를 준비합니다
- 상대에 대해 더 궁금해집니다

**기다림은 관계를 깊게 만듭니다.**

## 생각하며 쓰는 편지

즉시 답장하지 않아도 됩니다.
천천히, 생각하며 쓸 수 있습니다.

### 편지 쓰기의 과정

1. **생각하기**: 무엇을 말하고 싶은지
2. **정리하기**: 어떻게 표현할지
3. **쓰기**: 한 문장 한 문장 정성스럽게
4. **다듬기**: 더 나은 표현은 없을지
5. **보내기**: 마음을 담아서

이 과정 자체가 상대를 존중하는 방식입니다.

## 디지털 시대의 아날로그 감성

Lettie는 디지털 플랫폼입니다.
하지만 아날로그 편지의 감성을 담았습니다.

### 디지털의 장점 + 아날로그의 감성

**편리함**: 언제 어디서나 편지 쓰기
**느림**: 즉시 답장하지 않는 여유
**깊이**: 긴 편지를 쓸 수 있는 공간
**진심**: 생각을 담을 수 있는 시간

## 빠르지 않아도 괜찮습니다

세상은 빠르게 돌아갑니다.
하지만 모든 것이 빨라야 하는 건 아닙니다.

**어떤 것들은 느려야 더 아름답습니다.**

### 느린 것들의 가치

- 천천히 읽는 좋은 책
- 오래 우려낸 차 한 잔
- 시간을 들여 만든 요리
- 정성스럽게 쓴 편지

## 당신에게 묻고 싶습니다

**마지막으로 누군가에게 긴 편지를 쓴 게 언제인가요?**

**메시지가 아닌 편지를.**
**빠르게가 아닌 천천히.**
**간단하게가 아닌 정성스럽게.**

Lettie에서 그 편지를 다시 시작해보세요.

## 느린 소통의 시작

오늘부터 시작해보세요.
- 즉시 답장하지 않아도 됩니다
- 긴 편지를 써도 됩니다
- 생각을 정리할 시간을 가져도 됩니다
- 기다림을 즐겨도 됩니다

**느린 편지는 당신을 더 깊은 관계로 이끌 것입니다.**

---

*Lettie에서 느린 편지의 아름다움을 경험해보세요.*
    `,
        contentEn: `
# The Beauty of Slow Letters: In a World Dominated by Speed

A slow letter is a letter that takes real time to arrive — hours or days rather than seconds — so both people slow down: you think before you write, and you wait before you read.

## Exhausted by Speed

Everything is fast. Messages are delivered instantly, replies come immediately.
A world where we don't wait even a second. Yet why do we feel increasingly lonely?

**Just because something is fast doesn't mean it's deep.**

### The Paradox of Fast Communication

- Many messages but few conversations
- Many connections but shallow relationships
- Quick replies but lacking sincerity
- Lots of information but little understanding

## Why Letters Are Slow

Letters are slow. Intentionally slow.

**Time to write**: Time to organize thoughts, choose words, and pour in feelings
**Time to send**: Time to put in the mailbox and wait for delivery
**Time to read**: Time to slowly read line by line and understand the other person
**Time to reply**: Time to think again and write again

### What This Slowness Gives Us

Slowness is not a disadvantage. Rather, there are things possible only because of slowness.

**Depth**: Deep thoughts we miss when writing quickly
**Sincerity**: The genuine heart revealed when not hurrying
**Excitement**: The thrill while waiting for a reply
**Respect**: The meaning of spending time for someone

## The Aesthetics of Waiting

On Lettie, you send a letter and wait for a reply.
It could be a day, it could be several days.

**Is this waiting bad?**
No. This waiting is the most beautiful moment.

### While Waiting

While waiting, we:
- Imagine what the other person will think
- Recall the letter we wrote
- Prepare stories for the next letter
- Become more curious about the other person

**Waiting deepens relationships.**

## Writing Letters with Thought

You don't have to reply immediately.
You can write slowly, with thought.

### The Process of Letter Writing

1. **Thinking**: What do I want to say
2. **Organizing**: How to express it
3. **Writing**: Carefully, sentence by sentence
4. **Refining**: Is there a better expression
5. **Sending**: With heart

This process itself is a way of respecting the other person.

## Analog Sensibility in the Digital Age

Lettie is a digital platform.
But it contains the sensibility of analog letters.

### Digital Advantages + Analog Sensibility

**Convenience**: Write letters anytime, anywhere
**Slowness**: The leisure of not replying immediately
**Depth**: Space to write long letters
**Sincerity**: Time to contain thoughts

## It's Okay Not to Be Fast

The world spins quickly.
But not everything needs to be fast.

**Some things are more beautiful when slow.**

### The Value of Slow Things

- A good book read slowly
- A cup of tea steeped for a long time
- Food made with time
- A letter written with care

## I Want to Ask You

**When was the last time you wrote a long letter to someone?**

**A letter, not a message.**
**Slowly, not quickly.**
**Carefully, not simply.**

Start that letter again on Lettie.

## The Beginning of Slow Communication

Start today.
- You don't have to reply immediately
- You can write long letters
- You can take time to organize your thoughts
- You can enjoy the waiting

**Slow letters will lead you to deeper relationships.**

---

*Experience the beauty of slow letters on Lettie.*
    `
    },
    'winter-letter-warmth': {
        id: 'winter-letter-warmth',
        title: '겨울 편지: 차가운 계절에 전하는 따뜻한 마음',
        titleEn: 'Winter Letters: Sharing Warm Hearts in a Cold Season',
        description: '첫눈이 내리는 겨울, 당신에게 보내는 편지 한 통. 추운 계절이지만 따뜻한 마음으로 서로를 응원하며, Lettie에서 시작하는 겨울 펜팔 이야기.',
        descriptionEn: 'A letter to you on the first snow of winter. Though it\'s a cold season, we encourage each other with warm hearts—a winter penpal story that begins on Lettie.',
        date: '2025-11-16',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['겨울 편지', '펜팔 겨울', '따뜻한 편지', '겨울 감성', '크리스마스 펜팔', '연말 편지', '위로의 편지', '겨울 소통', '따뜻한 마음'],
        keywordsEn: ['winter letters', 'seasonal pen pal letters', 'holiday letter ideas', 'warm letter writing'],
        content: `
# 겨울 편지: 차가운 계절에 전하는 따뜻한 마음

## 첫눈이 내리는 날

창밖을 보니 첫눈이 내리고 있습니다.
하얀 눈송이들이 하늘에서 천천히 내려와 세상을 하얗게 물들입니다.

이런 날이면 문득 누군가에게 편지를 쓰고 싶어집니다. 멀리 있는 당신에게, 아직 만나지 못한 당신에게, 따뜻한 안부를 전하고 싶어집니다.

**당신의 겨울은 어떤가요?**

## 추운 계절, 따뜻한 마음

겨울은 차갑습니다. 날씨도, 바람도, 밤도 길고 춥습니다. 하지만 겨울이기에 더욱 빛나는 것들이 있습니다.

### 겨울에만 느낄 수 있는 따뜻함

**따뜻한 차 한 잔**: 찬 공기 속에서 마시는 뜨거운 차는 온몸을 녹여줍니다
**포근한 담요**: 추운 밤, 담요 속에 웅크리는 작은 행복
**창가의 눈송이**: 창문에 앉아 내리는 눈을 바라보는 고요한 순간
**따뜻한 편지**: 차가운 계절에 받는 따뜻한 마음의 편지

### 편지가 주는 온기

Lettie에서 주고받는 편지는 겨울의 찬 공기를 뚫고 따뜻함을 전합니다.

당신이 어디에 있든, 얼마나 추운 겨울을 보내고 있든, 편지 한 통은 당신의 마음을 따뜻하게 만들어줄 수 있습니다.

## 겨울 밤의 편지

긴 겨울 밤, 혼자 있는 시간이 많아집니다. 해가 일찍 지고, 밤은 깁니다.

하지만 이 긴 밤이 나쁜 것만은 아닙니다. 천천히 생각을 정리하고, 한 해를 돌아보고, 마음을 담은 편지를 쓸 수 있는 시간이기도 합니다.

### 겨울 밤에 쓰는 편지의 특별함

**진솔함**: 어둠 속에서는 더 솔직해집니다
**깊이**: 긴 밤은 깊은 생각을 가능하게 합니다
**위로**: 외로운 밤, 누군가와 연결된다는 느낌
**희망**: 긴 밤이 지나면 아침이 온다는 것을 압니다

## 크리스마스가 다가오는 계절

크리스마스가 다가오는 계절입니다. 거리는 조명으로 화려해지고, 캐럴이 들려옵니다.

하지만 모두가 행복한 것은 아닙니다. 어떤 이에게 연말은 외로움이 더 크게 느껴지는 시간이기도 합니다.

### Lettie에서의 연말

Lettie에서는 혼자가 아닙니다. 전 세계 어딘가에서 당신을 기다리는 펜팔이 있습니다.

**함께 보내는 연말**: 멀리 있어도 마음은 가까이
**서로를 응원하는 시간**: 힘든 시기를 함께 이겨냅니다
**새해를 향한 희망**: 함께 새로운 해를 맞이합니다
**진정한 연결**: 선물보다 마음을 나눕니다

## 당신에게 묻고 싶은 것들

이 겨울, 당신에게 묻고 싶습니다.

**당신의 겨울은 어떤 색인가요?**
누군가에게는 하얀색, 누군가에게는 따뜻한 주황색, 또 누군가에게는 차가운 파란색.

**추운 날 당신을 따뜻하게 해주는 것은 무엇인가요?**
따뜻한 음료? 좋아하는 음악? 아늑한 공간? 아니면 누군가의 따뜻한 말 한마디?

**겨울 밤, 당신은 무슨 생각을 하나요?**
한 해를 돌아보나요? 새해를 계획하나요? 아니면 그저 고요함을 즐기나요?

**올 겨울, 누구에게 편지를 쓰고 싶나요?**
오래된 친구? 새로운 펜팔? 아니면 아직 만나지 못한 누군가?

## Lettie에서의 겨울 여정

Lettie에서 보내는 겨울은 특별합니다.

### 첫 번째 겨울 편지: 얼음을 녹이는 인사

처음 만나는 낯선 사람에게 보내는 편지. 어색하지만 설레는 순간입니다.

**자기소개**: 짧지만 진솔하게, 당신이 누구인지
**겨울 이야기**: 당신의 겨울은 어떤지, 무엇을 좋아하는지
**호기심**: 상대방에 대한 진심 어린 질문들
**따뜻함**: 차가운 계절이지만 따뜻한 마음으로

### 두 번째 겨울 편지: 조금씩 녹아가는 얼음

서로에 대해 조금 알게 되었습니다. 대화가 자연스러워집니다.

**공감**: 서로의 경험에 공감하기
**나눔**: 좋아하는 겨울 음악, 영화, 책 공유하기
**위로**: 힘든 점이 있다면 서로 위로하기
**응원**: 서로의 꿈과 목표를 응원하기

### 세 번째 겨울 편지: 완전히 녹은 얼음

이제는 친구가 되어갑니다. 편지가 기다려집니다.

**일상**: 소소한 일상을 나누는 편안함
**진솔함**: 진짜 마음을 보여줄 수 있음
**유머**: 함께 웃을 수 있는 관계
**신뢰**: 서로를 믿고 의지할 수 있음

### 네 번째 겨울 편지: 따뜻한 우정

편지를 주고받을수록 우정은 깊어집니다.

**깊은 대화**: 표면적인 이야기를 넘어서
**서로의 성장**: 함께 배우고 성장하기
**특별한 순간**: 크리스마스, 새해를 함께 맞이하기
**감사**: 서로의 존재에 감사하기

### 다섯 번째 겨울 편지: 봄을 기다리며

긴 겨울이 지나가고 봄이 다가옵니다. 하지만 우정은 계절과 상관없이 계속됩니다.

**추억**: 함께한 겨울을 돌아보기
**기대**: 다가올 봄에 대한 설렘
**약속**: 계속 연락하자는 약속
**영원**: 거리와 시간을 넘어선 우정

## 겨울이 주는 선물

겨울은 춥고 어둡습니다. 하지만 겨울이기에 더 소중한 것들이 있습니다.

### 느림의 가치

겨울은 모든 것을 느리게 만듭니다. 자연도, 사람도 느려집니다.

**하지만 그것이 좋습니다.**

Lettie에서 주고받는 편지도 느립니다. 즉각적이지 않습니다. 기다림이 필요합니다.

**하지만 그 기다림 속에서 우정이 익어갑니다.**

### 고요함의 아름다움

눈 내리는 날의 고요함처럼, 편지에도 고요함이 있습니다.

**시끄러운 세상에서 벗어나**: 조용히 마음을 전합니다
**깊은 생각**: 신중하게 단어를 고릅니다
**진정한 소통**: 표면이 아닌 마음을 나눕니다
**평화**: 편지를 쓰고 읽는 순간의 평온함

### 따뜻함의 소중함

추운 겨울에 따뜻함은 더욱 소중합니다.

**작은 따뜻함도 크게 느껴집니다**: 따뜻한 말 한마디의 힘
**나눔의 기쁨**: 따뜻함을 나누면 배가 됩니다
**상호작용**: 주고받는 따뜻함
**지속성**: 계절이 바뀌어도 계속되는 따뜻한 마음

## 첫 편지를 시작하세요

밖은 춥습니다. 눈이 내립니다. 바람이 붑니다.

**하지만 당신의 마음은 따뜻할 수 있습니다.**

Lettie를 열고 첫 편지를 써보세요.

**누구에게 쓸까요?**

- 세상 어딘가에서 당신을 기다리는 누군가
- 당신처럼 따뜻한 연결을 찾는 사람
- 겨울의 외로움을 이해하는 친구
- 함께 봄을 기다릴 펜팔

### 첫 편지에 담을 것들

**솔직한 인사**: 안녕하세요, 저는...
**겨울 이야기**: 지금 제 창밖에는...
**당신의 관심사**: 저는 ... 를 좋아합니다
**진심 어린 질문**: 당신의 겨울은 어떤가요?
**따뜻한 마무리**: 당신의 답장을 기다립니다

## 겨울의 약속

겨울은 약속합니다.

**추운 날이 지나면 따뜻한 봄이 온다고.**

긴 밤이 지나면 밝은 아침이 온다고.

**나도 당신에게 약속합니다.**

Lettie에서 당신을 기다리고 있다고.

당신의 편지를 읽고 싶다고.

함께 이 겨울을 따뜻하게 보내고 싶다고.

## 눈 내리는 밤에

눈이 내립니다. 조용히, 천천히, 아름답게.

**각각의 눈송이가 다르듯, 우리 모두 다릅니다.**

하지만 함께 모이면 아름다운 겨울 풍경을 만듭니다.

Lettie에서 당신과 나, 그리고 전 세계의 펜팔들이 함께 모여 아름다운 이야기를 만듭니다.

## 따뜻한 초대

이 겨울, 혼자 보내지 마세요.

**Lettie에서 새로운 친구를 만나보세요.**

- 첫눈을 함께 기뻐할 친구
- 크리스마스 이야기를 나눌 펜팔
- 새해 계획을 공유할 동반자
- 긴 겨울 밤을 함께할 친구

### 지금 시작하세요

**Lettie를 다운로드하고**

첫 편지를 쓰세요.

당신의 겨울 이야기를 나누세요.

누군가의 겨울을 따뜻하게 만들어주세요.

**그리고 당신의 겨울도 따뜻해질 것입니다.**

## 겨울 편지의 끝

이 편지를 마치며, 당신에게 따뜻한 안부를 전합니다.

**추운 날씨에 건강하시길 바랍니다.**

외로운 밤에 따뜻한 편지가 있기를.

힘든 시간에 응원해줄 친구가 있기를.

**이 겨울, Lettie에서 만나요.**

눈 내리는 창가에서, 따뜻한 차를 마시며, 당신의 편지를 기다립니다.

— 따뜻한 마음을 담아

*P.S. 당신의 겨울은 어떤가요? 무엇이 당신을 따뜻하게 해주나요? 편지로 들려주세요. 함께 이 겨울을 나누고 싶습니다.*

**❄️ 첫눈이 내리는 날, 첫 편지를 시작하세요 ❄️**
    `,
        contentEn: `
# Winter Letters: Sharing Warm Hearts in a Cold Season

## On the Day of First Snow

Looking out the window, I see the first snow falling.
White snowflakes slowly descend from the sky, painting the world white.

On days like this, I suddenly want to write a letter to someone. To you far away, to you I haven't met yet, I want to send warm greetings.

**How is your winter?**

## Cold Season, Warm Hearts

Winter is cold. The weather, the wind, the nights are long and cold. But there are things that shine even brighter because it's winter.

### Warmth You Can Only Feel in Winter

**A warm cup of tea**: Hot tea in cold air warms your entire body
**A cozy blanket**: The small happiness of curling up under a blanket on a cold night
**Snowflakes by the window**: The quiet moment of sitting by the window watching snow fall
**A warm letter**: A heartfelt letter received in the cold season

### The Warmth Letters Bring

Letters exchanged on Lettie pierce through winter's cold air to deliver warmth.

Wherever you are, however cold your winter may be, a single letter can warm your heart.

## Letters on Winter Nights

On long winter nights, we spend more time alone. The sun sets early, and the nights are long.

But these long nights aren't all bad. They're also time to slowly organize your thoughts, reflect on the year, and write heartfelt letters.

### What Makes Winter Night Letters Special

**Honesty**: In darkness, we become more truthful
**Depth**: Long nights enable deep thoughts
**Comfort**: On lonely nights, the feeling of being connected to someone
**Hope**: Knowing that morning comes after the long night

## The Season When Christmas Approaches

Christmas is approaching. Streets become decorated with lights, and carols play.

But not everyone is happy. For some, year-end is a time when loneliness feels even greater.

### Year-End on Lettie

On Lettie, you're not alone. Somewhere in the world, there's a penpal waiting for you.

**Year-end spent together**: Far in distance, but close at heart
**Time to support each other**: Together we overcome difficult times
**Hope for the new year**: Together we welcome the new year
**True connection**: Sharing hearts rather than gifts

## Things I Want to Ask You

This winter, I want to ask you.

**What color is your winter?**
For some it's white, for some it's warm orange, for others it's cold blue.

**What warms you up on cold days?**
A warm drink? Your favorite music? A cozy space? Or someone's warm words?

**What do you think about on winter nights?**
Do you reflect on the year? Plan for the new year? Or simply enjoy the quiet?

**This winter, who do you want to write a letter to?**
An old friend? A new penpal? Or someone you haven't met yet?

## Your Winter Journey on Lettie

Winter spent on Lettie is special.

### First Winter Letter: A Greeting That Melts the Ice

A letter sent to a stranger you're meeting for the first time. An awkward but exciting moment.

**Self-introduction**: Brief but honest, who you are
**Winter story**: What your winter is like, what you enjoy
**Curiosity**: Sincere questions about the other person
**Warmth**: A cold season, but with a warm heart

### Second Winter Letter: Ice Slowly Melting

You've gotten to know each other a little. Conversation becomes natural.

**Empathy**: Empathizing with each other's experiences
**Sharing**: Sharing favorite winter music, movies, books
**Comfort**: Comforting each other if there are difficulties
**Support**: Encouraging each other's dreams and goals

### Third Winter Letter: Completely Melted Ice

Now you're becoming friends. You look forward to the letters.

**Daily life**: The comfort of sharing small everyday moments
**Honesty**: Being able to show your true heart
**Humor**: A relationship where you can laugh together
**Trust**: Being able to rely on each other

### Fourth Winter Letter: Warm Friendship

As you exchange letters, friendship deepens.

**Deep conversations**: Going beyond superficial talk
**Growing together**: Learning and growing together
**Special moments**: Welcoming Christmas and New Year together
**Gratitude**: Being grateful for each other's presence

### Fifth Winter Letter: Waiting for Spring

The long winter passes and spring approaches. But friendship continues regardless of season.

**Memories**: Reflecting on the winter spent together
**Anticipation**: Excitement for the coming spring
**Promise**: A promise to keep in touch
**Forever**: Friendship beyond distance and time

## Gifts Winter Gives

Winter is cold and dark. But there are things more precious because of winter.

### The Value of Slowness

Winter makes everything slow. Nature and people slow down.

**But that's good.**

Letters exchanged on Lettie are also slow. Not instant. Requiring patience.

**But within that waiting, friendship ripens.**

### The Beauty of Silence

Like the quietness of a snowy day, letters also have silence.

**Escaping a noisy world**: Quietly conveying hearts
**Deep thoughts**: Carefully choosing words
**True communication**: Sharing hearts, not surfaces
**Peace**: The tranquility of the moment writing and reading letters

### The Preciousness of Warmth

In cold winter, warmth is even more precious.

**Even small warmth feels great**: The power of one warm word
**Joy of sharing**: Warmth shared is warmth doubled
**Interaction**: Warmth given and received
**Continuity**: Warm hearts that continue even as seasons change

## Start Your First Letter

Outside it's cold. Snow is falling. Wind is blowing.

**But your heart can be warm.**

Open Lettie and write your first letter.

**To whom will you write?**

- Someone somewhere in the world waiting for you
- Someone seeking warm connection like you
- A friend who understands winter loneliness
- A penpal to wait for spring together with

### What to Include in Your First Letter

**Honest greeting**: Hello, I am...
**Winter story**: Outside my window right now...
**Your interests**: I enjoy...
**Sincere question**: How is your winter?
**Warm closing**: I look forward to your reply

## Winter's Promise

Winter promises.

**That warm spring comes after cold days.**

That bright morning comes after long nights.

**I also promise you.**

That I'm waiting for you on Lettie.

That I want to read your letter.

That I want to spend this winter warmly together.

## On a Snowy Night

Snow is falling. Quietly, slowly, beautifully.

**Just as each snowflake is different, we are all different.**

But together, we create a beautiful winter landscape.

On Lettie, you and I, and penpals from around the world come together to create beautiful stories.

## A Warm Invitation

This winter, don't spend it alone.

**Meet new friends on Lettie.**

- A friend to rejoice in the first snow with
- A penpal to share Christmas stories with
- A companion to share new year plans with
- A friend to spend long winter nights with

### Start Now

**Download Lettie**

Write your first letter.

Share your winter story.

Warm someone's winter.

**And your winter will become warm too.**

## The End of This Winter Letter

As I finish this letter, I send you warm greetings.

**I hope you stay healthy in the cold weather.**

May you have warm letters on lonely nights.

May you have friends to cheer you on during hard times.

**This winter, let's meet on Lettie.**

By a snowy window, drinking warm tea, I await your letter.

— With a warm heart

*P.S. How is your winter? What warms you up? Please tell me in a letter. I want to share this winter together.*

**❄️ On the day of first snow, start your first letter ❄️**
    `
    },
    'halloween-connections': {
        id: 'halloween-connections',
        title: '할로윈 고백: 어둠 속에서 찾는 연결',
        titleEn: 'Halloween Confessions: Finding Connections in the Dark',
        description: '이번 할로윈, Vampiro가 전하는 특별한 유령 이야기 — 진심 어린 편지를 통해 예상치 못한 곳에서 진정한 우정을 찾는 이야기.',
        descriptionEn: 'This Halloween, Vampiro shares a special ghost story—finding true friendship in unexpected places through heartfelt letters.',
        date: '2025-10-29',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '커뮤니티',
        categoryEn: 'Community',
        image: '/letter-writing.png',
        author: 'Vampiro (Sebastian)',
        keywords: ['할로윈 펜팔', '대안 우정', '고딕 펜팔', '할로윈 연결', '스푸키 시즌 친구', '뱀파이어 미학', '다크 아카데미아 펜팔', '10월 편지'],
        keywordsEn: ['halloween letters', 'seasonal pen pal', 'autumn letter writing', 'honest conversation'],
        content: `
# 할로윈 고백: 어둠 속에서 찾는 연결

## 조금 다른 유령 이야기

안녕하세요, 저는 Vampiro입니다 — 기억하기 편하시다면 Sebastian이라고 불러주셔도 좋아요.

10월의 늦은 밤, 별 기대 없이 Lettie를 다운로드했어요. 저는 항상 나뭇잎이 주황색으로 물들고 공기가 차가워질 때 더 살아있는 것 같은 기분이 들거든요. 할로윈 시즌에는 모든 것이 조금 더 마법 같고, 조금 더 진실하게 느껴져요.

## 이 편지에 숨어 있는 사람은?

**기본 정보**: 24살, 얼터너티브 패션 미학과 아늑한 차 의식 사이 어딘가에 살고 있어요. 사람들은 종종 제가 고딕 소설에서 걸어나온 것 같다고 말하는데, 솔직히? 그 말을 칭찬으로 받아들여요.

**제 밤을 채우는 것들**:
- **음악**: 색소폰과 기타를 연주해요, 주로 자정 이후에 더 좋게 들리는 우울한 곡들이죠
- **시각적 이야기**: 웹툰과 만화에 집착해요 — 어둡고 분위기 있을수록 좋아요
- **창작 활동**: 먹기 아까울 정도로 예쁜 페이스트리를 굽거나 촛불 아래에서 타로 카드를 읽는 일
- **차 의식**: 완벽한 차 한 잔을 우려내는 데는 예술이 필요해요, 아직 배우는 중이에요

## 할로윈 호박의 은유

할로윈에 사람들이 호박을 어떻게 조각하는지 아시나요? 안쪽의 지저분한 부분을 다 파내고, 안에서 빛나는 무언가를 만들어, 모두가 볼 수 있게 밖에 내놓죠.

진정한 우정을 찾는 것도 그런 것 같아요.

우리는 조각된 겉모습 — 빛나고, 사진 찍기 좋은 부분을 보여주는 데 너무 많은 시간을 써요. 하지만 지저분하게 파낸 안쪽 부분은 어떤가요? "너무 틈새 시장"으로 보이는 관심사, "너무 이상한" 음악, 사람들이 눈썹을 치켜올리게 만드는 취미들?

**바로 여기가 Lettie가 등장하는 곳이에요.**

## 좋아요 대신 편지를 선택한 이유

저도 흔한 앱들을 써봤어요. 아시죠 — 왼쪽으로 스와이프, 오른쪽으로 스와이프, 사진과 "여행과 좋은 분위기를 좋아해요"라고 쓴 소개글로 3초 만에 판단하는 그런 앱들요.

하지만 문제는 제 분위기가 항상 일반적으로 "좋은" 건 아니라는 거예요. 제 분위기는:
- 영감이 떠오를 때가 새벽 2시라서 색소폰을 연주하는 것
- 새로운 타로 스프레드에 진심으로 흥분하는 것
- 특정 웹툰 장면이 왜 다르게 와닿는지 몇 시간 동안 토론하는 것
- 비 오는 가을 저녁에 완벽한 차 페어링을 공유하는 것

이런 것들은 신중하게 큐레이션된 인스타그램 사진으로 담아낼 수 없어요. 대화를 통해 발견되는 것들이에요. 편지를 통해. 시간을 통해.

## 이번 할로윈에 찾고 있는 것

**진실한 영혼들** — 얼터너티브가 접근하기 어렵다는 뜻이 아니라는 걸 이해하는 사람들. 고딕 미학과 따뜻한 마음이 서로 배타적이지 않다는 걸 아는 사람들.

**창의적인 영혼들** — 이런 것에 흥분하는 사람들:
- 무언가를 느끼게 만드는 음악 (우울해도 괜찮아요)
- 컷과 프레임으로 전해지는 이야기
- 베이킹과 양조의 연금술
- 타로와 찻잎의 신비

**인내심 있는 친구들** — 진정한 연결이 5분보다 더 걸린다는 걸 이해하는 사람들. 5개의 메시지보다 더 걸린다는 걸. 어쩌면 5통의 편지, 천천히 주고받으며, 점차 우리가 누구인지 드러나는 것.

## 천천히 드러나는 아름다움

Lettie에서는 편지가 거리만큼 시간이 걸려 도착하고, 상대의 답장이 와야 다음 편지를 쓸 수 있어요. 처음에는 답답하다고 생각했어요.

이제는 그게 자유롭다는 걸 깨달았어요.

**즉각 응답해야 한다는 압박감이 없어요.** "읽씹"에 대한 불안도 없어요. 그냥 두 사람이, 시간을 갖고, 신중하게 단어를 선택하는 거예요.

**사진이 대화를 지배하지 않아요.** 생각, 관심사, 꿈, 두려움만 있어요 — 당신을 이해하는 사람을 찾으려 할 때 실제로 중요한 모든 것들.

**서두를 필요가 없어요.** 자신 외에 다른 무언가가 되어야 한다는 압박도 없어요. 지저분하게 파낸 호박 안쪽 부분, 그 모든 것을 포함해서요.

## 이번 할로윈의 초대

자, 여기 제 할로윈 고백이 있어요: 저는 복잡한 방에서 더 심해지는 방식으로 외로워요. 사람들에 둘러싸여 있지만, 진정한 연결을 찾는 것은 유령을 찾는 것처럼 느껴져요.

혹시 당신도 같은 기분인가요?

그렇다면, 서로의 받은편지함을 (좋은 의미로) 맴돌아볼까요?

### 저에게 말해주세요:
- 당신에게 진짜 무언가를 느끼게 한 마지막 노래
- 당신이 좋아하는 웹툰이나 만화, 그리고 그것이 중요한 이유
- 당신이 창작하고 있는 것 (또는 창작하고 싶은 것)
- 당신의 안락 음료와 그것에 얽힌 이야기
- 당신을 가장 자신답게 느끼게 하는 미학

### 제가 공유할게요:
- 밤에 더 좋게 들리는 제 현재 음악 집착
- 제가 작업 중인 타로 스프레드
- 제 최근 베이킹 실험 (성공과 아름다운 실패)
- 당신의 성격과 어울리는 차 블렌드
- 얼터너티브 패션 씬의 이야기들

## 코스튬 너머

할로윈은 우리가 다른 사람이 되도록 권장받는 유일한 밤이에요. 하지만 이 편지들을 통해, 우리가 더 우리 자신이 되는 연습을 할 수 있다면 어떨까요?

연기를 멈추고 연결을 시작한다면?

가장 무서운 것이 유령이나 도깨비가 아니라, 누군가에게 우리가 정말 누구인지 보여주는 취약함 — 그리고 그들이 그것을 받아들이는 것이라면?

## 그림자 속에서 기다리며

이번 할로윈, 저는 다른 누군가로 변장하지 않을 거예요.

저는 Vampiro로, Sebastian으로, 그 사이 누구로든 나타날 거예요 — 색소폰 연주자, 차 양조가, 타로 리더, 만화 애호가, 해가 지는 시기에 가장 살아있는 것 같은 기분이 드는 사람.

그리고 당신도 나타나기를 바라요.

다듬어지고 필터링된 버전이 아니라. 진짜 당신. 틈새 관심사와 자정의 생각들, 그리고 잡담보다 깊은 연결에 대한 갈망을 가진 당신.

**이번 할로윈을 팔로워를 모으는 게 아니라 진짜 우정을 찾는 것에 대해 만들어봐요.**

사라지는 메시지가 아니라 중요한 편지를 교환해요.

가끔 최고의 대화가 이렇게 일어난다는 걸 이해하는 그런 친구가 되어봐요:
- 자정 이후
- 술 대신 차를 마시며
- 날씨 대신 예술에 대해
- 마침내 보인다고 느끼는 사람들 사이에서

## 첫 번째 편지가 기다립니다

그러니 만약 당신이 선선한 10월 저녁에 이것을 읽고 있다면, 어딘가에 당신의 이상한 관심사와 자정의 생각들을 감사히 여길 누군가가 있을지도 모른다는 느낌이 든다면...

**저 여기 있어요.**

아마 차를 마시고 있을 거예요. 색소폰을 연습하고 있을 수도 있어요. 확실히 그것을 이해하는 누군가와 편지를 교환할 준비가 되어 있어요.

이번 할로윈, 다른 종류의 유령 이야기를 만들어봐요 — 두 영혼이 어둠 속에서 글을 통해 서로를 찾고, 그들이 줄곧 같은 것을 찾고 있었다는 걸 발견하는 이야기:

**진정한 연결. 진짜 우정. 이해하는 누군가.**

호박은 조각되었어요. 촛불은 켜졌어요. 첫 페이지는 비어 있어요.

*우리 함께 어떤 이야기를 쓸까요?*

— Vampiro (Sebastian)

🎃 아름다운 어둠을 감사히 여기는 친구들을 찾으며

🕯️ 한 번에 한 통의 편지로

🌙 이번 할로윈과 그 이후에도

**P.S.** — 제게 편지를 쓴다면, "너무 과하다"고 걱정하지 마세요. 제가 좋아하는 사람들은 항상 그래요. 저도 그렇고요.
    `,
        contentEn: `
# Halloween Confessions: Finding Connections in the Dark

## A Different Kind of Ghost Story

Hello, I'm Vampiro — or Sebastian if that's easier to remember.

Late one October night, I downloaded Lettie without much expectation. I've always felt more alive when the leaves turn orange and the air gets crisp. During Halloween season, everything feels a bit more magical, a bit more true.

## Who's Hiding Behind This Letter?

**The basics**: 24, living somewhere between alternative fashion aesthetics and cozy tea rituals. People often say I look like I walked out of a gothic novel and honestly? I take that as a compliment.

**What fills my nights**:
- **Music**: I play saxophone and guitar, mostly melancholic pieces that sound better after midnight
- **Visual stories**: Obsessed with webtoons and manga — the darker and more atmospheric, the better
- **Creative pursuits**: Baking pastries too pretty to eat or reading tarot cards by candlelight
- **Tea rituals**: There's an art to brewing the perfect cup of tea, and I'm still learning

## The Pumpkin Carving Metaphor

You know how people carve pumpkins on Halloween? They scoop out all the messy stuff inside, create something that glows from within, and put it out for everyone to see.

Finding real friendship is kind of like that.

We spend so much time showing our carved exterior — the glowing, Instagram-worthy parts. But what about the messy scooped-out insides? The interests that seem "too niche," the music that's "too weird," the hobbies that make people raise eyebrows?

**That's where Lettie comes in.**

## Why I Chose Letters Over Likes

I've tried the usual apps. You know the ones — swipe left, swipe right, judge someone in 3 seconds based on photos and a bio that says "I love travel and good vibes."

The problem is, my vibes aren't always conventionally "good." My vibes are:
- Playing saxophone at 2 AM when inspiration strikes
- Getting genuinely excited about a new tarot spread
- Discussing for hours why a certain webtoon scene hit different
- Sharing the perfect tea pairing for a rainy autumn evening

These things can't be captured in carefully curated Instagram photos. They're discovered through conversation. Through letters. Through time.

## What I'm Looking for This Halloween

**Genuine souls** — people who understand that alternative doesn't mean unapproachable. That gothic aesthetics and warm hearts aren't mutually exclusive.

**Creative spirits** — people who get excited about:
- Music that makes you feel something (even if it's melancholy)
- Stories told through panels and frames
- The alchemy of baking and brewing
- The mystery of tarot and tea leaves

**Patient friends** — people who understand that real connection takes longer than 5 minutes. Longer than 5 messages. Maybe 5 letters, exchanged slowly, revealing gradually who we are.

## The Beauty of Slow Reveal

On Lettie a letter takes as long as the distance to arrive, and you can only write again once their reply lands. At first, I thought it was limiting.

Now I realize it's liberating.

**No pressure to respond instantly.** No anxiety about being "left on read." Just two people, taking their time, choosing their words carefully.

**No photos dominating the conversation.** Just thoughts, interests, dreams, fears — all the things that actually matter when you're trying to find someone who gets you.

**No rush.** No pressure to be something other than yourself. Messy scooped-out pumpkin insides and all.

## This Halloween's Invitation

So here's my Halloween confession: I'm lonely in the way that gets worse in crowded rooms. Surrounded by people, yet finding real connection feels like searching for ghosts.

Do you ever feel that way too?

If so, want to haunt each other's inboxes (in the good way)?

### Tell me about:
- The last song that made you actually feel something
- Your favorite webtoon or manga and why it matters
- Something you're creating (or want to create)
- Your comfort beverage and the story behind it
- The aesthetic that makes you feel most like yourself

### I'll share:
- My current musical obsession that sounds better at night
- The tarot spread I'm working on
- My recent baking experiments (successes and beautiful failures)
- A tea blend that matches your personality
- Stories from the alternative fashion scene

## Beyond the Costume

Halloween is the one night we're encouraged to be someone else. But what if through these letters, we practice being more ourselves?

Stop performing and start connecting?

What if the scariest thing isn't ghosts or goblins, but the vulnerability of showing someone who we really are — and them accepting it?

## Waiting in the Shadows

This Halloween, I'm not dressing up as someone else.

I'm showing up as Vampiro, as Sebastian, as whoever I am in between — the saxophone player, tea brewer, tarot reader, manga lover, person who feels most alive when the sun goes down.

And I hope you show up too.

Not the polished, filtered version. The real you. With the niche interests and midnight thoughts and the yearning for connection deeper than small talk.

**Let's make this Halloween about finding real friendships, not collecting followers.**

Exchanging letters that matter, not messages that disappear.

Being the kind of friends who understand that sometimes the best conversations happen:
- After midnight
- Over tea instead of drinks
- About art instead of weather
- Between people who finally feel seen

## Your First Letter Awaits

So if you're reading this on a crisp October evening, feeling like maybe somewhere out there is someone who'd appreciate your weird interests and midnight thoughts...

**I'm here.**

Probably drinking tea. Maybe practicing saxophone. Definitely ready to exchange letters with someone who gets it.

This Halloween, let's create a different kind of ghost story — one where two souls find each other through words in the dark, and discover they've been looking for the same thing all along:

**Real connection. Genuine friendship. Someone who understands.**

The pumpkin's carved. The candle's lit. The first page is blank.

*What story shall we write together?*

— Vampiro (Sebastian)

🎃 Seeking friends who appreciate the beauty in darkness

🕯️ One letter at a time

🌙 This Halloween and beyond

**P.S.** — If you write to me, don't worry about being "too much." The people I like best always are. So am I.
    `
    },
    'dear-stranger': {
        id: 'dear-stranger',
        title: '낯선 당신에게: 천천히 깊어지는 연결을 믿는 사람의 편지',
        titleEn: 'Dear Stranger: A Letter from Someone Who Believes in Deep Connections',
        seoTitleEn: 'Dear Stranger: A Letter About Slow, Deep Connection',
        description: '목소리도, 얼굴도 모르는 당신에게. 느리지만 진실한 연결을 여전히 믿는 사람이 보내는 편지입니다. Lettie에서 진심 어린 펜팔 관계를 시작해보세요.',
        descriptionEn: 'To you whose voice and face I don\'t know. A letter from someone who still believes in slow but genuine connections. Start a heartfelt penpal relationship on Lettie.',
        date: '2025-01-22',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['펜팔 편지', '진실한 연결', '감성 편지', '낯선 사람에게', '펜팔 시작', '느린 관계', '의미있는 소통'],
        keywordsEn: ['letter to a stranger', 'writing to strangers', 'anonymous letters', 'deep connection'],
        content: `
# 낯선 당신에게

조금 이상하지 않나요? 목소리를 한 번도 들어본 적 없고, 눈을 한 번도 마주친 적 없는 누군가에게 편지를 쓴다는 것. 그런데도 내 마음 한구석에서는 믿고 있어요. 글을 통해서도 영혼은 서로를 알아볼 수 있다고.

## 이 편지를 읽는 당신

누가 이 편지를 읽을지 모르겠지만, 여전히 **느린 연결**을 믿는 사람에게 닿기를 바랍니다. 깊은 인상을 주려고 서두르지 않고, 그저 천천히 펼쳐지는 관계 말이에요. 마치 커튼 사이로 스며드는 이른 아침의 첫 햇살처럼요.

어쩌면 당신은 긴 하루를 보내고 나서 이 글을 읽고 있을지도 모르겠어요. 아니면 잠들기 전, 세상이 조용해지고 생각이 떠돌기 시작하는 시간일 수도 있겠죠.

## 당신에게 묻고 싶은 것

만약 그렇다면, 당신에게 한 가지 묻고 싶어요. 어디에 사는지, 무슨 일을 하는지가 아니라 — **무엇이 당신의 마음을 살아있게 만드나요?**

작고 조용하지만, 당신에게 평화를 가져다주는 것들은 무엇인가요? 짧은 순간일지라도요.

### 모두의 미소 뒤에 숨겨진 이야기

저는 믿게 되었어요. 모든 잔잔한 미소 뒤에는 아직 아무도 완전히 듣지 못한 이야기가 있다는 것을요. 그리고 어쩌면 이 편지를 통해, 당신의 이야기 일부를 듣고 싶어요.

## 진실한 대화를 위해

필터도 없고, 가식도 없이 — 그저 두 사람이 잠시 동안 솔직해지는 것.

만약 답장하기로 결정한다면, 당신에게 중요한 무언가를 말해주세요. 대부분의 사람들이 보통 묻지 않는 것에 대해서요. 저도 그렇게 할게요.

### 우리가 나눌 수 있는 것들

**삶의 작은 기쁨들**
- 오늘 마신 따뜻한 차 한 잔
- 창밖에서 본 석양의 색깔
- 문득 떠오른 어린 시절의 기억
- 마음을 편안하게 만드는 음악

**아무에게도 하지 못한 이야기**
- 꿈꾸고 있는 것들
- 두려워하는 것들
- 행복했던 순간들
- 그리워하는 것들

## Lettie에서의 만남

이것이 바로 Lettie가 특별한 이유예요. 우리는 서두르지 않습니다.

**번갈아 주고받는 편지로**: 천천히, 진실되게 서로를 알아갑니다.

**사진 없이 시작하는 관계**: 외모가 아닌 마음과 생각으로 만납니다.

**필터 없는 진심**: 꾸미지 않은 진짜 나를 보여줄 수 있는 공간입니다.

## 당신의 이야기를 기다리며

그때까지, 천천히 그리고 의미 있는 연결을 여전히 믿는 사람으로부터.

언젠가 당신의 편지를 받게 되기를 바라며 🌙

**당신의 이야기가 궁금합니다.**

Lettie에서 만나요. 우리의 대화가 시작되기를 기대하며.

— 느리지만 깊은 연결을 믿는 사람
    `,
        contentEn: `
# Dear Stranger

Isn't it a bit strange? Writing a letter to someone whose voice I've never heard, whose eyes I've never met. Yet somewhere in my heart, I believe. That souls can recognize each other even through words.

## To You Reading This

I don't know who will read this letter, but I hope it reaches someone who still believes in **slow connections**. Not rushing to make an impression, but relationships that unfold slowly. Like the first rays of morning sun streaming through curtains.

Perhaps you're reading this after a long day. Or maybe it's before bed, when the world gets quiet and thoughts begin to wander.

## What I Want to Ask You

If so, I want to ask you one thing. Not where you live or what you do — **what makes your heart feel alive?**

What are the small, quiet things that bring you peace? Even if just for a brief moment.

### The Story Behind Every Smile

I've come to believe that behind every gentle smile is a story no one has fully heard yet. And perhaps through this letter, I'd like to hear part of yours.

## For Genuine Conversation

No filters, no pretense — just two people being honest for a while.

If you decide to reply, tell me something that matters to you. About things most people don't usually ask about. I'll do the same.

### Things We Can Share

**Life's Small Joys**
- The warm cup of tea you drank today
- The color of the sunset you saw outside
- A childhood memory that suddenly surfaced
- Music that puts your mind at ease

**Stories You Haven't Told Anyone**
- Things you're dreaming about
- Things you're afraid of
- Moments when you were happy
- Things you miss

## Meeting on Lettie

This is what makes Lettie special. We don't rush.

**Through letters that take turns**: Slowly, genuinely getting to know each other.

**Relationships that start without photos**: Meeting through hearts and thoughts, not appearances.

**Unfiltered sincerity**: A space where you can show your true self, unadorned.

## Waiting for Your Story

Until then, from someone who still believes in slow and meaningful connections.

Hoping to receive your letter someday 🌙

**I'm curious about your story.**

Let's meet on Lettie. Looking forward to the start of our conversation.

— Someone who believes in slow but deep connections
    `
    },
    'how-to-start-penpal': {
        id: 'how-to-start-penpal',
        title: '편지 첫 문장 쓰는 법: 상황별 예시 30개',
        seoTitle: '편지 시작하는 법: 첫 문장·시작 문구 예시 30개',
        titleEn: 'How to Start a Pen Pal Letter: 30 First Lines That Work',
        description: '편지를 어떻게 시작할지 막힐 때 쓰는 첫 문장·시작 문구 예시 30개. 부모님, 친구, 선생님, 연인, 군대, 생일, 감사·사과·위로 편지, 외국인 펜팔까지 상황별로 정리했습니다.',
        descriptionEn: '30 first lines for a pen pal letter, by situation: a new pen pal, a letter you picked up, someone abroad, a language partner, family. Plus a formula to reuse.',
        date: '2025-09-18',
        readTime: '5분',
        readTimeEn: '8 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['편지 첫 문장', '편지 시작', '편지 시작하는 법', '편지 첫 문장 예시', '편지 시작 문구', '편지 첫문장', '편지 인사말', '첫 편지', '펜팔 첫 편지'],
        updated: '2026-12-19',
        updatedEn: '2026-12-19',
        keywordsEn: ['how to start a pen pal letter', 'how to start a pen pal', 'first letter to a pen pal', 'how to start a letter', 'first line of a letter examples', 'pen pal first letter'],
        faq: [
            { q: '편지 첫 문장은 어떻게 시작하나요?', a: '인사말보다 지금 이 편지를 쓰게 된 장면이나 이유 하나로 시작하세요. "오늘 퇴근길에 네가 좋아하던 빵집이 문을 닫은 걸 봤어."처럼 구체적인 한 장면이 첫 줄로 가장 잘 읽힙니다.' },
            { q: '처음 편지를 쓰는 상대에게는 첫 문장을 어떻게 쓰나요?', a: '상대가 쓴 글이나 프로필에서 본 한 가지를 짚으며 시작하세요. 자기소개는 둘째 문장으로 미루고, 첫 문장은 왜 이 사람에게 쓰는지를 보여 주는 데 씁니다.' },
            { q: '오랜만에 쓰는 편지는 어떻게 시작하나요?', a: '연락이 뜸했던 사과는 한 줄로 끝내고 바로 요즘 이야기로 넘어가세요. 펜을 들게 된 계기(생일, 이사, 우연히 본 물건)를 첫 문장에 두면 어색함이 줄어듭니다.' },
            { q: '외국인 펜팔에게 보내는 첫 편지는 무엇으로 시작하나요?', a: '내가 사는 도시의 지금 장면 하나와 질문 하나로 시작하세요. Lettie에서는 편지가 70개 넘는 언어로 번역되므로 한국어로 써도 상대는 자기 언어로 읽습니다.' },
            { q: '감사 편지나 사과 편지는 첫 문장을 어떻게 쓰나요?', a: '감사 편지는 고마웠던 순간을 구체적인 장면으로 먼저 꺼내고("발표를 망친 날 건네주신 커피 한 잔"), 사과 편지는 변명보다 잘못을 인정하는 한 문장으로 시작하는 것이 가장 잘 읽힙니다.' },
            { q: '편지 첫 문장에 쓸 수 있는 공식이 있나요?', a: '호칭 → 장면 → 이유 순서를 쓰면 됩니다. 받는 사람을 부르고, 지금 이 편지를 쓰게 만든 장면 하나를 말하고, 그 장면이 왜 이 사람을 떠올리게 했는지 한 줄로 덧붙입니다.' },
        ],
        faqEn: [
            { q: 'How do you start a letter to a pen pal?', a: 'Start with the moment or reason that made you write rather than a greeting. One concrete scene from your day, such as a street you walked down or something you saw, reads better as a first line than "How are you?".' },
            { q: 'What should the first line of a first letter say?', a: 'Point to one thing you noticed in their profile or letter and say why it made you write. Save your self-introduction for the second sentence.' },
            { q: 'How do you start a letter after a long time?', a: 'Keep the apology to one line and go straight to your news. Naming what made you pick up the pen, like a birthday or a move, takes the awkwardness out.' },
            { q: 'How long should a first pen pal letter be?', a: `Long enough for one scene, a few things about you and one question. On Lettie the median first letter written in English is ${LETTER_STATS.wordsEn.first.median} words, and only ${LETTER_STATS.wordsEn.first.over150}% pass 150 words. A short letter that is specific beats a long one that is general.` },
            { q: 'How do you start a letter to someone in another country?', a: 'Describe one thing happening in your city right now and ask one question about theirs. On Lettie letters are translated into 70+ languages, so you can write in your own language.' },
        ],
        content: `
# 편지 첫 문장 쓰는 법

**결론부터: 편지의 첫 문장은 인사말보다 '지금 이 편지를 쓰게 된 장면' 하나로 시작하면 됩니다.** "잘 지내?" 대신 "오늘 퇴근길에 네가 좋아하던 빵집이 문을 닫은 걸 봤어."처럼 쓰면, 읽는 사람은 첫 줄부터 당신의 하루 안으로 들어옵니다.

레티에서 한글로 쓴 첫 편지의 ${LETTER_STATS.openers.ko.annyeonghaseyo}%는 "안녕하세요"로 시작합니다(첫 편지 ${LETTER_STATS.openers.ko.n}통, [펜팔 편지 통계](/letter-stats)). 인사말 다음에 장면 하나만 있어도 다른 편지들 사이에서 눈에 띕니다.

## 상황별 첫 문장 예시

| 상황 | 첫 문장 예시 |
|---|---|
| 처음 쓰는 상대 | 당신이 쓴 "비 오는 날엔 일부러 버스를 탄다"는 문장을 읽고 답장을 쓰기 시작했어요. |
| 처음 쓰는 상대 | 저는 서울에서 매일 아침 한강 다리를 건너 출근하는 사람이에요. 오늘은 안개가 짙었어요. |
| 친구 | 방금 우리가 자주 가던 떡볶이집 앞을 지나다가 이 편지를 쓰기로 했어. |
| 친구 | 네가 추천해 준 책을 드디어 다 읽었어. 마지막 장에서 네 생각이 났어. |
| 부모님 | 엄마, 오늘 처음으로 김치찌개를 제대로 끓였어요. 맛이 엄마 것과 반쯤 비슷해요. |
| 부모님 | 아빠, 요즘 제 책상 위에 아빠가 주신 만년필이 놓여 있어요. 그걸로 이 편지를 씁니다. |
| 오랜만의 안부 | 연락이 뜸했지? 그 사이에 이사를 했고, 새 창문으로 보이는 첫 풍경을 너한테 제일 먼저 말해 주고 싶었어. |
| 오랜만의 안부 | 달력을 넘기다 네 생일이 다음 주라는 걸 보고 펜을 들었어. |
| 감사 편지 | 지난주 제가 발표를 망친 날, 복도에서 건네주신 커피 한 잔이 아직도 생각나요. |
| 감사 편지 | 선생님 덕분에 시작한 기타를 오늘 처음 사람들 앞에서 쳤어요. |
| 외국인 펜팔 | 여기는 서울, 밤 11시예요. 창밖으로 편의점 불빛만 켜져 있어요. 당신이 사는 도시는 지금 몇 시인가요? |
| 외국인 펜팔 | 당신 나라에서는 비 오는 날 무엇을 먹나요? 한국에서는 파전을 먹는 사람이 많아요. |
| 연인 | 오늘 지하철에서 우리가 처음 만난 날 들었던 노래가 흘러나왔어. 그래서 이 편지를 써. |
| 연인 | 네가 자는 동안 이 편지를 쓰고 있어. 아침에 이걸 먼저 읽었으면 좋겠어. |
| 군대 간 친구·가족 | 네가 입대한 지 딱 한 달이 됐어. 그 사이 우리 동네 붕어빵 가게가 다시 문을 열었어. |
| 군대 간 친구·가족 | 오늘 네 방을 청소하다가 네가 두고 간 운동화를 봤어. 휴가 나오면 신을 수 있게 빨아 뒀어. |
| 선생님 (스승의 날) | 선생님, 3학년 때 제 일기장에 남겨 주신 한 줄을 아직 기억해요. "너는 질문을 잘하는 사람이야." |
| 조부모님 | 할머니, 오늘 마트에서 할머니가 자주 사시던 귤을 보고 한 봉지 샀어요. |
| 자녀에게 | 네가 처음 혼자 학교에 간 날 아침, 엄마는 창문에서 네 뒷모습을 끝까지 봤어. |
| 직장 동료 (송별) | 제 첫 출근 날 모니터에 붙어 있던 "점심은 같이 먹어요" 포스트잇, 그게 ○○ 님이었죠. |
| 생일 축하 | 생일 축하해. 올해 네 생일 아침엔 비가 온대서, 우산 대신 이 편지를 먼저 보내. |
| 졸업·입학 | 졸업식 날 강당 뒷줄에서 네 이름이 불릴 때 박수를 제일 크게 친 사람이 나야. |
| 새해 | 새해 첫날, 올해 처음 쓰는 글자가 네 이름이었으면 해서 이 편지를 써. |
| 크리스마스 | 우리 집 트리에 올해도 네가 준 별 장식을 맨 위에 달았어. |
| 사과 편지 | 지난주 그 말은 내가 잘못했어. 변명보다 먼저 그 말을 하고 싶어서 펜을 들었어. |
| 위로 편지 | 무슨 말을 해야 할지 몰라서 며칠을 미뤘어. 그래도 네 곁에 있다는 걸 알리고 싶었어. |
| 응원 편지 (시험·수험생) | 시험장 가는 길에 이 편지를 읽을 너를 생각하며 써. 오늘 아침은 꼭 따뜻한 걸 먹었으면 해. |
| 미래의 나에게 | 1년 뒤의 나에게. 지금 나는 퇴근 버스 맨 뒷자리에서 이 편지를 쓰고 있어. |
| 팬레터 | 지난 공연에서 마지막 곡 전에 하신 말을 듣고, 그날 집까지 걸어서 돌아왔어요. |
| 롤링페이퍼 | 한 칸밖에 없어서 제일 중요한 것만 쓸게. 네가 웃으면 사무실 공기가 달라져. |

## 첫 문장 공식: 호칭 → 장면 → 이유

위 예시들은 모두 같은 구조입니다. 이 순서만 지키면 어떤 편지든 첫 줄이 막히지 않습니다.

1. **호칭**: "엄마", "선생님", "○○에게"처럼 받는 사람을 먼저 부릅니다. 생략해도 됩니다.
2. **장면**: 지금 이 편지를 쓰게 만든 구체적인 장면 하나 — 본 것, 들은 것, 먹은 것.
3. **이유**: 그 장면이 왜 이 사람을 떠올리게 했는지 한 줄.

예: "할머니, (호칭) 오늘 마트에서 귤을 보고 한 봉지 샀어요. (장면) 할머니 댁 거실에 늘 귤이 있었잖아요. (이유)"

## 계절별 첫 문장

| 계절 | 첫 문장 예시 |
|---|---|
| 봄 | 오늘 출근길에 벚꽃이 하루 만에 다 핀 걸 봤어. 네가 사는 곳도 지금 꽃이 피었니? |
| 여름 | 매미 소리 때문에 창문을 닫았다가, 너무 더워서 다시 열고 이 편지를 써. |
| 가을 | 올해 처음으로 얇은 겉옷을 꺼냈어. 주머니에서 작년 가을 영화표가 나왔어. |
| 겨울 | 첫눈이 와서 일부러 먼 길로 돌아 집에 왔어. 걷는 내내 네 생각이 났어. |

## 인사말과 첫 문장은 다르다

"안녕하세요" "잘 지내셨어요?" 같은 **인사말**은 첫 문장 앞에 짧게 두고, **첫 문장**에서는 장면을 꺼내세요. 존댓말을 쓰는 사이(선생님, 상사, 처음 쓰는 상대)라면 인사말 한 줄 뒤에 장면을, 반말을 쓰는 사이라면 인사말 없이 바로 장면으로 시작해도 자연스럽습니다.

## 첫 문장에서 피할 것

- **자기소개만으로 시작하기**: "안녕하세요, 저는 ○○입니다."는 둘째 문장으로 미루세요. 첫 문장은 장면이나 이유가 맡습니다.
- **긴 사과로 시작하기**: 답장이 늦었다면 한 줄로 사과하고 바로 요즘 이야기로 넘어가세요.
- **질문만 나열하기**: 질문은 하나면 충분합니다. 내 이야기를 먼저 조금 보여 준 뒤에 묻는 질문이 답을 받습니다.
- **날씨만 말하기**: 날씨를 쓰려면 그 날씨 속에서 내가 한 일을 함께 쓰세요.

## 펜팔 첫 편지를 쓸 때

편지는 단순한 글이 아닙니다. 마음을 담아 보내는 선물과도 같죠. 전 세계 다양한 문화와 배경을 가진 사람들과 편지를 주고받으며 진실한 관계를 만들어가는 특별한 경험. Lettie와 함께 편지 쓰기의 즐거움을 시작해보세요.

## 1. 첫 편지의 중요성

첫인상은 두 번째 기회가 없다고 합니다. 편지에서도 마찬가지입니다. 첫 편지는 상대방에게 당신의 마음을 보여주는 첫 번째 창구입니다.

### 좋은 첫 편지의 구성 요소

**자기소개**: 첫 문장의 장면 다음에 짧게 덧붙이세요. 이름, 나이, 거주 지역과 함께 당신을 특별하게 만드는 한두 가지 특징을 언급하면 좋습니다.

**관심사 공유**: 취미, 좋아하는 음악, 영화, 책 등을 공유하세요. 공통 관심사는 대화를 이어가는 좋은 시작점이 됩니다.

**질문하기**: 상대방에 대한 진심 어린 호기심을 표현하세요. "당신의 나라에서 가장 좋아하는 계절은 무엇인가요?" 같은 질문은 대화를 자연스럽게 이어갑니다.

## 2. 문화적 감수성 기르기

### 다양성 존중하기

편지의 가장 큰 매력은 다양한 문화를 깊이 있게 경험할 수 있다는 점입니다. 상대방의 문화, 종교, 생활 방식에 대해 열린 마음으로 편지를 써보세요.

### 언어의 장벽 극복하기

- 간단하고 명확한 문장을 사용하세요
- 속어나 관용구는 피하거나 설명을 덧붙이세요
- 상대방의 언어로 인사말을 배워보세요

## 3. 지속 가능한 펜팔 관계 만들기

### 규칙적인 소통

일정한 주기로 편지를 주고받는 것이 중요합니다. 너무 자주 보내기보다는, 충분한 시간을 들여 정성스럽게 쓴 편지 한 통이 더 큰 감동을 줍니다.

### 진정성 있는 대화

표면적인 대화를 넘어 깊이 있는 이야기를 나누세요. 일상의 소소한 이야기부터 인생의 목표까지, 진솔한 대화가 관계를 깊게 만듭니다.

## 4. Lettie만의 특별한 기능 활용하기

### 번갈아 쓰는 규칙

Lettie는 기본이 번갈아 쓰기입니다. 내가 보낸 편지의 답장을 받아야 다음 편지를 씁니다. 내 편지가 도착하고 3일이 지나도 답이 없으면 한 통을 더 보낼 수 있고, Lettie Plus는 기다리지 않고 이어 쓸 수 있습니다. 이 기다림이 서로를 알아가는 시간이 됩니다.

### 프라이버시 보호

사진 없이 시작하는 편지 교환으로 외모가 아닌 내면에 집중할 수 있습니다. 진정한 마음의 연결을 만들어가세요.

## 5. 펜팔 에티켓

### 해야 할 것들
- 정중하고 존중하는 태도 유지
- 상대방의 편지에 성실히 답변
- 문화적 차이에 대한 이해와 수용
- 긍정적이고 건설적인 대화

### 하지 말아야 할 것들
- 개인정보 성급하게 요구하지 않기
- 정치적, 종교적 견해 강요하지 않기
- 부정적이거나 비판적인 태도 피하기
- 상대방을 무시하거나 갑자기 연락 끊지 않기

## 마무리

편지는 세상을 더 넓게 보는 창입니다. Lettie와 함께라면 안전하고 의미 있는 글로벌 편지 친구를 만들어갈 수 있습니다. 지금 바로 첫 편지를 작성해보세요!

**Lettie에서 당신을 기다리는 전 세계 친구들을 만나보세요.**

*2026년 12월 19일에 발행일(이 글이 사이트에 처음 실린 2025년 9월 18일)과 번갈아 쓰기 규칙(답이 없으면 3일 뒤 한 통 더)을 바로잡았습니다.*
    `,
        contentEn: `
# How to start a pen pal letter

**Short answer: start with the moment that made you write, not with a greeting.** Instead of "Hi, how are you?", try "I walked past the bakery you told me about today, and it had closed." The reader steps into your day from the first line.

That also makes your letter stand out: on Lettie, ${LETTER_STATS.openers.latin.hello + LETTER_STATS.openers.latin.hi + LETTER_STATS.openers.latin.hey}% of first letters written in English and other Latin-script languages open with "Hello", "Hi" or "Hey", and only ${LETTER_STATS.openers.latin.dear}% with "Dear" (${LETTER_STATS.openers.latin.n} first letters, [pen pal letter statistics](/en/letter-stats)).

## 30 first lines, by situation

| Writing to | First line |
|---|---|
| A new pen pal | I read your line about taking the bus on purpose when it rains, and I started this letter right after. |
| A new pen pal | I cross a bridge over the Han River every morning in Seoul. Today the fog hid the other side. |
| A new pen pal | You said you're learning to bake bread, so I have to tell you about the loaf I burned on Sunday. |
| A new pen pal | Your profile mentions a cat called Pickle, and I need to know how a cat ends up with that name. |
| A new pen pal | I've never written to a stranger before, so I'll start with the view from my desk: a car park and one very stubborn tree. |
| A letter you picked up | Your letter about a train that never came found me while I was, of all things, waiting for a bus. |
| A letter you picked up | I picked up your envelope this morning and read it twice. The part about your grandmother's garden stayed with me. |
| A letter you picked up | You asked whoever found your letter to describe their street. Mine smells of fried chicken after 6 p.m. |
| A letter you picked up | You wrote that nobody in your town sends letters anymore. Somebody on the other side of the world just did. |
| Someone abroad | It's 11 p.m. here in Seoul and only the convenience store lights are on. What time is it where you are? |
| Someone abroad | What do people eat on rainy days where you live? Here a lot of us make green-onion pancakes. |
| Someone abroad | It's a public holiday here, so the streets are empty and I finally have time to write properly. |
| Someone abroad | I looked up your city on a map before writing this, and now I want to know why the river bends like that. |
| Someone abroad | It was the first cold morning of the year here. What's the first sign of autumn where you are? |
| A language partner | I'm writing the first two lines in Spanish and the rest in English, so please forgive what happens next. |
| A language partner | I learned the word for "drizzle" in your language this week, and it has drizzled every day since. |
| A language partner | My textbook says this is a polite way to say hello. Tell me if I just sounded like an old radio presenter. |
| After a long silence | It's been a while. I moved, and the first view from the new window is the thing I wanted to tell you first. |
| After a long silence | I turned the calendar page and saw your birthday is next week, so I picked up a pen. |
| After a long silence | Sorry for the long gap: exams ate October. Here's the one good thing that happened in the middle of them. |
| A friend | I just walked past the place where we always got noodles, so I'm writing to you from the bench outside. |
| A friend | I finally finished the book you gave me. You were in my head for the whole last chapter. |
| A friend | Someone on the train was humming the song we played to death in school, and I had to write to you. |
| Family | Mum, I made your soup on my own for the first time tonight. It came out about half as good as yours. |
| Family | Dad, the fountain pen you gave me sits on my desk now, and I'm writing this with it. |
| Family | Grandma, I found your handwriting on the back of an old recipe card today, so here is my reply, twenty years late. |
| A thank-you | I still think about the coffee you handed me in the hallway the day my presentation fell apart. |
| A thank-you | I played the guitar in front of people for the first time today, and it started with your lessons. |
| A thank-you | Your last letter arrived on a bad day, and it turned the whole evening around. |
| A thank-you | I copied one sentence from your letter onto a sticky note, and it has been on my fridge all week. |

## A formula you can reuse

Most of the lines above have the same three parts:

1. **A moment.** Something that happened today or that you can see right now ("the first cold morning of the year").
2. **One detail.** The specific thing that makes it yours ("only the convenience store lights are on").
3. **A door.** A question or a hook the other person can walk through ("What time is it where you are?").

If you are stuck, finish one of these: *Today I noticed…*, *Right now I can hear…*, *The reason I'm writing is…*

## What to avoid in the first sentence

- **Only introducing yourself.** "Hi, I'm Min" can wait for the second sentence. The first one belongs to a scene or a reason.
- **A long apology.** If you're replying late, apologise in one line and move on to your news.
- **A list of questions.** One question is enough, and it lands better after you've shared something of your own.
- **Weather alone.** If you mention the weather, say what you did in it.

## The rest of a first letter

A first letter does not need to be long. One scene, a few things about you, and one question is a complete letter. On Lettie the median first letter written in English is ${LETTER_STATS.wordsEn.first.median} words, and only ${LETTER_STATS.wordsEn.first.over150}% pass 150 ([pen pal letter statistics](/en/letter-stats)).

- **About you:** two or three things that invite a question back (what you're learning, a place you love, what your week looks like), rather than a full profile.
- **One question:** ask about something you actually want to know. "What's a normal Tuesday like for you?" gets a better answer than "Tell me about yourself."
- **An ending:** a line that leaves the door open. For example: *Write back when the weather changes over there.* · *Tell me one thing that made you laugh this week.* · *No rush, good letters are worth the wait.* · *Until the next envelope,* · *Yours, from a rainy Seoul.*

For what to say in the letters after the first one, see [What to Write to a Pen Pal](/en/blog/what-to-write-to-a-pen-pal) and [how to keep a pen pal conversation going](/en/blog/keep-a-pen-pal-conversation-going).

## How first letters work on Lettie

- **Letters take time to arrive.** A letter flies across a globe and lands in ${FACTS.deliveryHours.min} to ${FACTS.deliveryHours.max} hours depending on the distance between the two countries, so the first line is the first thing someone opens after a wait.
- **Write in your own language.** Letters are translated into the reader's language (${FACTS.languagesRounded} languages), so the scene matters more than perfect grammar.
- **You take turns.** After you send a letter, you write again once their reply arrives. If three days pass after your letter lands with no reply, you can send one more; Lettie Plus skips the wait.
- **No profile photos.** People see a pixel character instead of a face, so your first line does more of the introducing.
- **You can answer a stranger's letter.** Discover hands you envelopes other people released; replying to one is the easiest first letter there is. See [7 first-letter examples for replying to a letter you picked up](/en/blog/first-letter-examples-discover).

## Pen pal etiquette

**Do:** reply when you can, even briefly; ask about their world as much as you share yours; be curious about cultural differences rather than judging them.

**Don't:** ask for personal contact details or photos early; push political or religious views; disappear without a word. A one-line "busy month, writing soon" is kinder than silence.

**Start your first letter on [Lettie](/en/penpal-app). Free on iPhone and Android.**

*First published in Korean on September 18, 2025; the English version followed on October 27, 2025. On December 19, 2026 we corrected the publication date and the turn-taking rule (one more letter after three days without a reply).*
    `
    },
    'penpal-culture-guide': {
        id: 'penpal-culture-guide',
        title: '세계 각국의 편지 문화: 펜팔로 배우는 글로벌 에티켓',
        titleEn: 'Letter Cultures Around the World: Learning Global Etiquette Through Penpalling',
        seoTitleEn: 'Letter Etiquette Around the World for Pen Pals',
        description: '나라마다 다른 편지 문화와 인사법을 알아보고, 글로벌 펜팔과 더 깊은 관계를 만들어보세요.',
        descriptionEn: 'Discover different letter cultures and greetings from each country, and build deeper relationships with global penpals.',
        date: '2025-09-18',
        updated: '2026-12-20',
        updatedEn: '2026-12-20',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '문화',
        categoryEn: 'Culture',
        image: '/brand-screen.png',
        author: 'Lettie',
        keywords: ['편지 문화', '글로벌 에티켓', '펜팔 문화', '국제 교류', '문화 차이'],
        keywordsEn: ['letter writing customs', 'global etiquette', 'cultural differences in letters', 'international pen pal etiquette'],
        content: `
# 세계 각국의 편지 문화 이해하기

펜팔을 통해 다양한 문화를 경험하는 것은 특별한 즐거움입니다. 각 나라마다 고유한 편지 문화와 에티켓이 있으며, 이를 이해하면 더 풍부한 교류가 가능합니다.

## 아시아 지역의 편지 문화

### 일본
일본에서는 계절 인사를 중요하게 생각합니다. 여름에는 '쇼추미마이(暑中見舞い)', 겨울에는 '연하장(年賀状)'을 보내는 전통이 있습니다.

### 한국
한국은 정중한 인사와 안부를 묻는 것으로 편지를 시작합니다. 상대방의 건강과 안녕을 기원하는 마음을 표현하는 것이 중요합니다.

### 중국
중국에서는 붉은색이 행운을 의미하므로, 특별한 날에는 붉은 봉투나 종이를 사용하기도 합니다.

## 유럽의 편지 전통

### 영국
영국은 격식 있는 편지 문화를 가지고 있습니다. 'Dear'로 시작하고 'Yours sincerely' 또는 'Best regards'로 마무리합니다. 펜팔 편지는 이보다 가볍습니다. 레티에서 영어 등 라틴 문자로 쓴 첫 편지 ${LETTER_STATS.openers.latin.n}통 가운데 "Dear"로 시작한 편지는 ${LETTER_STATS.openers.latin.dear}%였고, "Hello"·"Hi"·"Hey"로 시작한 편지가 ${LETTER_STATS.openers.latin.hello + LETTER_STATS.openers.latin.hi + LETTER_STATS.openers.latin.hey}%였습니다([펜팔 편지 통계](/letter-stats)).

### 프랑스
프랑스인들은 편지에 감성적이고 시적인 표현을 즐겨 사용합니다. 예술과 문학에 대한 이야기를 나누면 좋은 반응을 얻을 수 있습니다.

### 독일
독일은 정확하고 체계적인 편지 작성을 선호합니다. 명확한 구조와 논리적인 전개를 중요시합니다.

## 미주 지역의 소통 방식

### 미국
미국은 친근하고 캐주얼한 톤을 선호합니다. 개인적인 경험과 이야기를 공유하는 것을 좋아합니다.

### 브라질
브라질인들은 따뜻하고 열정적인 인사를 좋아합니다. 가족과 친구에 대한 이야기를 자주 나눕니다.

## 편지 작성 시 유의사항

1. **시차 고려하기**: 상대방의 시간대를 고려해 답장 기대 시간을 조절하세요
2. **날짜 표기법**: 나라마다 날짜 표기법이 다릅니다 (미국: MM/DD/YYYY, 유럽: DD/MM/YYYY)
3. **호칭 사용**: 문화에 따라 이름 부르는 방식이 다를 수 있습니다
4. **금기 주제**: 정치, 종교, 역사적 갈등 등 민감한 주제는 조심스럽게 접근하세요

## Lettie로 문화 교류 시작하기

Lettie는 다양한 문화권의 사람들을 연결해줍니다. 서로의 차이를 존중하고 이해하며, 진정한 글로벌 친구를 만들어보세요.

*2026년 12월 20일에 발행일(이 글이 사이트에 처음 실린 2025년 9월 18일)과 일본 여름 안부 엽서의 이름(쇼추미마이)을 바로잡고, 레티 첫 편지의 인사말 통계를 더했습니다.*
    `,
        contentEn: `
# Understanding Letter Cultures Around the World

Experiencing diverse cultures through penpalling is a special joy. Each country has its unique letter culture and etiquette, and understanding them enables richer exchanges.

## Letter Culture in Asia

### Japan
Japan places great importance on seasonal greetings. There's a tradition of sending 'Shochu-mimai' in summer and 'Nengajo' (New Year's cards) in winter.

### Korea
Korea starts letters with polite greetings and asking about well-being. It's important to express wishes for the other person's health and welfare.

### China
In China, red signifies good fortune, so red envelopes or paper are sometimes used for special occasions.

## European Letter Traditions

### United Kingdom
Britain has a formal letter culture. Letters typically start with 'Dear' and end with 'Yours sincerely' or 'Best regards'. Pen pal letters are lighter: on Lettie, of ${LETTER_STATS.openers.latin.n} first letters written in English and other Latin-script languages, only ${LETTER_STATS.openers.latin.dear}% opened with "Dear", while ${LETTER_STATS.openers.latin.hello + LETTER_STATS.openers.latin.hi + LETTER_STATS.openers.latin.hey}% opened with "Hello", "Hi" or "Hey" ([pen pal letter statistics](/en/letter-stats)).

### France
The French enjoy using emotional and poetic expressions in letters. Discussing art and literature can elicit positive responses.

### Germany
Germany prefers precise and systematic letter writing. Clear structure and logical flow are highly valued.

## Communication Styles in the Americas

### United States
America prefers a friendly and casual tone. They enjoy sharing personal experiences and stories.

### Brazil
Brazilians enjoy warm and passionate greetings. They frequently share stories about family and friends.

## Considerations When Writing Letters

1. **Consider time zones**: Adjust your expectations for reply times considering the other person's time zone
2. **Date formats**: Date notation varies by country (USA: MM/DD/YYYY, Europe: DD/MM/YYYY)
3. **Forms of address**: The way names are used can differ across cultures
4. **Sensitive topics**: Approach political, religious, and historical conflict topics with caution

## Starting Cultural Exchange with Lettie

Lettie connects people from diverse cultural backgrounds. Respect and understand each other's differences, and create genuine global friendships.

*First published in Korean on September 18, 2025; the English version followed on October 27, 2025. On December 20, 2026 we corrected the publication date and added how first letters on Lettie actually open.*
    `
    },
    'language-exchange-tips': {
        id: 'language-exchange-tips',
        title: '펜팔을 통한 언어 학습: 효과적인 언어 교환 방법',
        titleEn: 'Language Learning Through Penpalling: Effective Language Exchange Methods',
        seoTitleEn: 'Language Exchange Through Pen Pals: Methods That Work',
        description: '펜팔과 함께 새로운 언어를 배우는 가장 효과적인 방법들을 소개합니다.',
        descriptionEn: 'Introducing the most effective ways to learn a new language with your penpal.',
        date: '2025-09-18',
        updated: '2026-12-23',
        updatedEn: '2026-12-23',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '학습',
        categoryEn: 'Learning',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['언어 교환', '언어 학습', '펜팔 학습', '외국어', '언어 공부'],
        keywordsEn: ['language exchange', 'learn a language with a pen pal', 'language exchange partner', 'practice writing in a foreign language'],
        content: `
# 펜팔로 언어 실력 향상시키기

펜팔은 살아있는 언어를 배우는 가장 효과적인 방법 중 하나입니다. 교과서가 아닌 실제 원어민과의 대화를 통해 자연스러운 표현을 익힐 수 있습니다.

## 언어 교환의 장점

### 1. 실용적인 표현 학습
교과서에 없는 일상 표현과 최신 트렌드를 배울 수 있습니다.

### 2. 문화적 맥락 이해
언어는 문화와 분리될 수 없습니다. 펜팔을 통해 언어 뒤에 숨은 문화를 이해할 수 있습니다.

### 3. 동기부여 유지
실제 사람과의 교류는 언어 학습에 대한 동기를 지속시켜줍니다.

## 효과적인 언어 교환 방법

### 50/50 규칙
편지의 절반은 배우고 있는 언어로, 나머지 절반은 모국어로 작성하세요. 서로에게 도움이 됩니다.

### 수정 요청하기
"제 문법이나 표현을 자유롭게 고쳐주세요"라고 요청하세요. 피드백은 성장의 핵심입니다.

### 일기 형식 활용
일상을 일기처럼 써서 보내면 자연스러운 표현을 연습할 수 있습니다.

## 레벨별 학습 전략

### 초급자
- 간단한 인사와 자기소개부터 시작
- 그림이나 이모티콘을 활용해 의미 전달
- 번역기 사용을 점진적으로 줄이기

### 중급자
- 주제를 정해 깊이 있는 대화 나누기
- 관용구와 속담 배우고 사용하기
- 상대방의 나라의 뉴스나 문화 이야기하기

### 고급자
- 복잡한 주제에 대한 의견 교환
- 유머와 말장난 이해하고 사용하기
- 상대방의 글쓰기 스타일 분석하고 따라하기

## 유용한 표현 모음

### 언어 교환 시작하기
- "I'm learning [language] and would love to practice with you"
- "Feel free to correct my mistakes"
- "How do you say [word] in your language?"

### 이해를 돕는 표현
- "Could you explain that in simpler terms?"
- "What does [expression] mean in this context?"
- "Is this the natural way to say it?"

## Lettie에서 다른 언어로 편지 주고받기

Lettie에서는 발견에서 다른 사람이 띄운 편지를 주워 답장하거나, 하루 몇 장 오는 소개 카드에서 상대를 골라 편지를 시작합니다. 편지는 70개 넘는 언어로 번역되고(하루 ${FACTS.translateFreePerDay}번 무료, Lettie Plus 무제한), 「번역 보기」를 누르면 그 자리에서 번역으로 바뀌었다가 「원문만 보기」로 돌아옵니다. 나라가 다른 두 사람 사이 편지 ${LETTER_LANGS.cross.n.toLocaleString('en-US')}통 가운데 받는 사람의 나라 말로 쓴 편지는 ${LETTER_LANGS.cross.theirs}%뿐이었고, 대부분 영어(${LETTER_LANGS.cross.english}%)나 쓴 사람의 나라 말(${LETTER_LANGS.cross.own}%)이었습니다(${koDate(LETTER_LANGS.asOf)}, [펜팔은 어떤 말로 편지를 쓸까](/blog/what-language-do-pen-pals-write-in)). 언어 교환을 하고 싶다면 첫 편지에 배우는 언어를 밝히고 위의 50/50 규칙을 제안해 보세요.

언어는 소통의 도구입니다. Lettie와 함께 전 세계 친구들과 소통하며 언어 실력을 키워보세요!

*2026년 12월 23일에 발행일(이 글이 사이트에 처음 실린 2025년 9월 18일)을 바로잡고, 마지막 절을 Lettie에서 실제로 펜팔을 시작하는 방식과 번역 기능에 맞게 고쳤습니다.*
    `,
        contentEn: `
# Improving Language Skills Through Penpalling

Penpalling is one of the most effective ways to learn a living language. Through actual conversations with native speakers, not textbooks, you can learn natural expressions.

## Benefits of Language Exchange

### 1. Learning Practical Expressions
You can learn everyday expressions and latest trends not found in textbooks.

### 2. Understanding Cultural Context
Language cannot be separated from culture. Through penpalling, you can understand the culture behind the language.

### 3. Maintaining Motivation
Interacting with real people sustains your motivation for language learning.

## Effective Language Exchange Methods

### The 50/50 Rule
Write half your letter in the language you're learning, and the other half in your native language. This helps both parties.

### Requesting Corrections
Ask "Please feel free to correct my grammar or expressions." Feedback is key to growth.

### Using Diary Format
Writing and sending your daily life in diary form helps practice natural expressions.

## Learning Strategies by Level

### Beginners
- Start with simple greetings and self-introduction
- Use pictures or emoticons to convey meaning
- Gradually reduce use of translation tools

### Intermediate
- Have in-depth conversations on specific topics
- Learn and use idioms and proverbs
- Discuss news or culture from your penpal's country

### Advanced
- Exchange opinions on complex topics
- Understand and use humor and wordplay
- Analyze and imitate your penpal's writing style

## Useful Expression Collection

### Starting Language Exchange
- "I'm learning [language] and would love to practice with you"
- "Feel free to correct my mistakes"
- "How do you say [word] in your language?"

### Expressions for Better Understanding
- "Could you explain that in simpler terms?"
- "What does [expression] mean in this context?"
- "Is this the natural way to say it?"

## Writing to Pen Pals in Other Languages on Lettie

On Lettie you start by picking up a letter someone released in Discover and replying, or by choosing someone from the few introduction cards that arrive each day. Letters translate across 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus): the letter turns into your language in place, and one tap switches back to the original. Of ${LETTER_LANGS.cross.n.toLocaleString('en-US')} letters between people in different countries, only ${LETTER_LANGS.cross.theirs}% were written in the recipient's language; most were in English (${LETTER_LANGS.cross.english}%) or the writer's own language (${LETTER_LANGS.cross.own}%) (${enDate(LETTER_LANGS.asOf)}, [what language pen pals write in](/en/blog/what-language-do-pen-pals-write-in)). If you want a language exchange, say which language you're learning in your first letter and suggest the 50/50 rule above.

Language is a tool for communication. Communicate with friends around the world and improve your language skills with Lettie!

*First published in Korean on September 18, 2025; the English version followed on October 27, 2025. On December 23, 2026 we corrected the publication date and rewrote the last section to match how Lettie actually works.*
    `
    },
    'marcus-introduction': {
        id: 'marcus-introduction',
        title: 'Marcus와 함께하는 펜팔: 진실한 우정을 찾아서',
        titleEn: 'Penpalling with Marcus: Finding Genuine Friendship',
        description: 'Marcus와 함께 전 세계 친구들과 진심 어린 대화를 나누세요. 일상의 이야기부터 취미, 음악, 여행까지 의미 있는 소통을 통해 진정한 우정을 만들어가는 펜팔 여정을 시작해보세요.',
        descriptionEn: 'Have heartfelt conversations with friends around the world with Marcus. Start a penpal journey to build genuine friendship through meaningful communication, from daily stories to hobbies, music, and travel.',
        date: '2025-01-20',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '커뮤니티',
        categoryEn: 'Community',
        image: '/letter-writing.png',
        author: 'Marcus',
        keywords: ['펜팔 친구', '글로벌 소통', '문화 교류', '진실한 우정', '펜팔 커뮤니티', '국제 친구 만들기', 'Lettie 펜팔', '편지 친구'],
        keywordsEn: ['pen pal story', 'genuine friendship', 'long distance friendship', 'pen pal experience'],
        content: `
# 안녕하세요, Marcus입니다

반갑습니다! 저는 Marcus라고 합니다. Lettie에서 여러분을 만나게 되어 정말 기쁩니다.

## 왜 Lettie를 선택했을까요?

저는 새로운 사람들을 만나고, 다양한 장소와 문화, 그리고 삶의 방식에 대해 배우는 것을 정말 좋아합니다. 모든 좋은 대화는 우리에게 새로운 무언가를 가르쳐준다고 믿습니다.

Lettie는 단순한 메시징 앱이 아닙니다. 진심 어린 편지를 통해 천천히, 깊이 있게 서로를 알아가는 특별한 공간입니다. 빠르게 스쳐 지나가는 대화가 아닌, 마음을 담은 편지를 주고받으며 진정한 연결을 만들어갑니다.

## 저는 이런 사람입니다

**친근하고 편안한 사람**: 저는 격식을 차리기보다는 편안하고 자연스러운 대화를 좋아합니다. 함께 이야기를 나누다 보면 마치 오랜 친구처럼 느껴질 거예요.

**의미 있는 대화를 추구**: 표면적인 안부 인사를 넘어서, 일상생활의 소소한 이야기부터 취미, 음악, 여행, 또는 문득 떠오른 생각들까지 진솔하게 나누고 싶습니다.

**경청하는 사람**: 저는 듣는 것을 좋아합니다. 당신의 이야기, 고민, 기쁨, 꿈에 대해 들려주세요. 함께 이야기를 나누며 서로의 시각을 공유하고 싶습니다.

## 함께 나누고 싶은 이야기

### 일상의 작은 순간들
커피 한 잔을 마시며 본 풍경, 오늘 들은 음악, 읽은 책 한 구절... 일상의 소소한 순간들이야말로 우리를 가장 잘 보여주는 이야기들이죠.

### 문화와 여행
당신이 살고 있는 곳의 문화는 어떤가요? 좋아하는 음식, 명절, 전통이 있나요? 여행을 좋아하신다면 가고 싶은 곳이나 다녀온 곳의 이야기를 들려주세요.

### 음악과 예술
음악은 언어의 장벽을 넘어 마음을 이어주죠. 좋아하는 노래를 공유하고, 그 노래가 당신에게 어떤 의미인지 이야기해주세요.

### 인생의 생각들
때로는 깊이 있는 대화도 좋습니다. 인생의 목표, 가치관, 행복에 대한 생각... 서로의 철학을 나누다 보면 새로운 관점을 배울 수 있습니다.

## 어떤 펜팔을 찾고 있나요?

**진실한 우정을 원하는 분**: 진심으로 친구를 만들고 싶은 마음으로 Lettie를 사용하시는 분이라면 환영합니다.

**긍정적인 에너지를 가진 분**: 부정적인 것보다는 긍정적인 대화, 서로를 격려하고 응원하는 관계를 만들고 싶습니다.

**꾸준한 소통을 즐기는 분**: 편지는 급하지 않아도 됩니다. 하지만 천천히라도 꾸준히 이어지는 대화를 좋아하시는 분이면 좋겠습니다.

## Lettie로 함께 만들어가는 우정

Lettie의 가장 큰 장점은 서두르지 않는다는 것입니다. 편지는 거리만큼 시간이 걸려 도착하고 상대의 답장이 와야 다음 편지를 쓸 수 있어, 천천히 서로를 알아가며 진정한 신뢰를 쌓을 수 있습니다.

사진 없이 시작하는 펜팔이기에, 외모가 아닌 마음과 생각으로 서로를 만납니다. 진짜 당신을 보여주고, 진짜 나를 알아가는 특별한 경험이 될 거예요.

## 한 번에 한 편지씩, 함께 걸어가요

우리의 인연은 한 통의 편지에서 시작됩니다. 완벽한 문장이 아니어도 괜찮습니다. 유창한 언어가 아니어도 좋습니다. 진심이 담긴 당신의 이야기면 충분합니다.

어쩌면 우리는 다른 대륙에 살고 있을지도 모릅니다. 시간대가 달라 답장이 늦을 수도 있습니다. 하지만 그게 바로 펜팔의 매력이죠. 기다림 속에서 설렘을 느끼고, 편지를 받았을 때의 기쁨을 함께 나눌 수 있으니까요.

**당신의 이야기가 궁금합니다.**

지금, 이 순간에도 어딘가에서 당신은 이 글을 읽고 계시겠죠. 우리의 길이 Lettie에서 만나길 바랍니다.

한 통의 편지로, 진실한 우정을 시작해보세요.

## Lettie에서 Marcus를 찾아주세요

Lettie 앱을 다운로드하고, 펜팔 매칭을 시작하세요. 우연히 제 편지를 받게 될지도 모릅니다. 아니면 당신이 먼저 편지를 보내주세요.

**함께 이야기를 나누며, 한 편지씩 우정을 쌓아가요.**

Looking forward to hearing from you soon!
— Marcus
    `,
        contentEn: `
# Hello, I'm Marcus

Nice to meet you! My name is Marcus. I'm truly happy to meet you on Lettie.

## Why Did I Choose Lettie?

I really love meeting new people and learning about different places, cultures, and ways of life. I believe every good conversation teaches us something new.

Lettie isn't just a messaging app. It's a special space where we get to know each other slowly and deeply through heartfelt letters. Instead of conversations that quickly pass by, we exchange letters filled with heart and create genuine connections.

## This Is Who I Am

**Friendly and comfortable**: I prefer comfortable and natural conversation rather than formality. As we talk, you'll feel like we're old friends.

**Seeking meaningful conversation**: Beyond superficial greetings, I want to genuinely share everything from small daily stories to hobbies, music, travel, or thoughts that suddenly come to mind.

**A good listener**: I love listening. Tell me about your stories, worries, joys, and dreams. I want to share perspectives as we converse together.

## Stories I Want to Share

### Small Moments of Daily Life
The scenery seen while drinking coffee, music heard today, a passage from a book read... These small daily moments are the stories that show us best.

### Culture and Travel
What's the culture like where you live? Do you have favorite foods, holidays, traditions? If you love travel, tell me about places you want to go or have been to.

### Music and Art
Music connects hearts beyond language barriers. Share your favorite songs and tell me what they mean to you.

### Thoughts on Life
Sometimes deep conversations are good too. Life goals, values, thoughts on happiness... By sharing our philosophies, we can learn new perspectives.

## What Kind of Penpal Am I Looking For?

**Someone who wants genuine friendship**: If you're using Lettie with the sincere desire to make friends, you're welcome.

**Someone with positive energy**: Rather than negative talk, I want to create relationships where we have positive conversations and encourage and support each other.

**Someone who enjoys steady communication**: Letters don't have to be rushed. But I hope you're someone who enjoys conversations that continue steadily, even if slowly.

## Friendship We Build Together on Lettie

Lettie's biggest advantage is that we don't rush. Letters take real time to travel, so we slowly get to know each other and build trust before sharing anything outside the app.

Since penpalling starts without photos, we meet through hearts and thoughts, not appearances. It will be a special experience of showing the real you and getting to know the real me.

## One Letter at a Time, Let's Walk Together

Our connection begins with one letter. It's okay if it's not perfect sentences. It's fine if it's not fluent language. Your story filled with sincerity is enough.

Perhaps we live on different continents. Time zones may be different and replies may be late. But that's exactly the charm of penpalling. We can feel excitement in the waiting and share the joy when we receive a letter.

**I'm curious about your story.**

Right now, at this moment, somewhere you're reading this. I hope our paths meet on Lettie.

Start a genuine friendship with one letter.

## Find Marcus on Lettie

Download the Lettie app and start penpal matching. You might receive my letter by chance. Or you can send me a letter first.

**Let's build friendship, one letter at a time, while sharing stories.**

Looking forward to hearing from you soon!
— Marcus
    `
    },
    'autumn-morning-mist': {
        id: 'autumn-morning-mist',
        title: '안개 속 아침: 가을이 전하는 따스한 약속',
        titleEn: 'Morning in the Mist: Autumn\'s Warm Promise',
        description: '안개 자욱한 아침, 숲과 들판이 꿈꾸는 시간. 베일이 걷히면 펼쳐질 푸른 하늘과 따뜻한 황금빛 가을. 변화의 순간을 기다리며 당신에게 보내는 편지입니다.',
        descriptionEn: 'A misty morning, a time when forests and fields dream. Blue skies and warm golden autumn that will unfold when the veil lifts. A letter to you while waiting for the moment of transformation.',
        date: '2025-11-09',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['가을 편지', '아침 안개', '시적 편지', '계절의 변화', '희망의 메시지', '자연과 펜팔', '감성 소통', '가을 감성', '따뜻한 위로'],
        keywordsEn: ['autumn letters', 'slow living', 'reflective writing', 'seasonal letters'],
        content: `
# 안개 속 아침: 가을이 전하는 따스한 약속

## 아직 세상이 잠든 시간

세상은 아직 안개 속에 쉬고 있습니다.
숲과 들판이 꿈을 꾸고 있습니다.

이른 아침, 모든 것이 흐릿한 베일에 감싸여 있을 때가 있습니다. 어디서 시작하고 어디서 끝나는지 알 수 없는 그 경계의 순간들. 마치 세상 전체가 숨을 멈추고 무언가를 기다리는 것 같은 고요함.

당신도 그런 아침을 경험한 적이 있나요?

## 베일이 걷힐 때

곧, 베일이 걷히면 당신은 보게 될 것입니다.
하늘의 열린 푸른빛을.

안개는 영원히 머물지 않습니다. 시간이 지나면, 태양이 조금씩 그 안개를 걷어냅니다. 그리고 우리가 보지 못했던 것들이 천천히 모습을 드러냅니다.

**푸른 하늘**: 우리가 잊고 있었던 무한한 가능성
**넓은 지평선**: 우리 앞에 펼쳐진 새로운 시작들
**선명한 윤곽**: 흐릿했던 꿈들이 구체적인 형태를 갖추는 순간

## 가을의 힘, 고요한 세상

가을처럼 강하고, 고요함 속에서
세상은 따뜻한 황금빛으로 흘러갈 것입니다.

가을은 특별한 계절입니다. 화려한 여름의 뒤를 이어, 조용히 그러나 강하게 자신의 색을 드러냅니다.

### 가을이 주는 교훈

**인내의 아름다움**: 서두르지 않고 천천히 무르익는 것의 가치
**변화의 우아함**: 떠나보내는 것도 아름다울 수 있다는 것
**고요 속의 힘**: 가장 조용한 순간에 가장 큰 변화가 일어난다는 것

## 안개 속에서 펜팔을 시작하며

우리의 삶도 때로는 안개 속 같습니다. 앞이 보이지 않고, 어디로 가야 할지 불확실할 때가 있습니다.

하지만 Lettie에서의 만남은 그 안개 속에서 발견하는 작은 빛과 같습니다.

### 안개를 뚫고 닿는 편지

**처음에는 낯설지만**: 모르는 누군가에게 편지를 쓴다는 것
**점차 선명해지는**: 글을 주고받으며 서로를 알아가는 과정
**마침내 드러나는**: 진정한 우정과 연결의 순간

마치 안개가 걷히듯, 편지를 주고받을수록 우리는 서로를 더 선명하게 봅니다.

## 당신에게 묻고 싶은 것들

이른 아침 안개 속을 걸어본 적이 있나요?
그때 어떤 생각이 들었나요?

**당신의 가을은 어떤 색인가요?**
누군가에게는 황금빛, 누군가에게는 주황빛, 또 다른 이에게는 깊은 적갈색.

**당신이 기다리고 있는 '베일이 걷히는 순간'은 무엇인가요?**
우리 모두에게는 안개가 걷히기를 기다리는 무언가가 있습니다.

**당신의 고요한 아침은 어떤 모습인가요?**
세상이 아직 깨어나기 전, 당신만의 시간을 어떻게 보내나요?

## Lettie에서의 여정

Lettie에서의 펜팔 여정은 안개 속 아침 산책과 같습니다.

### 편지 한 통, 일출 한 번

**첫 번째 편지**: 안개 속에서 주고받는 첫 인사
**두 번째 편지**: 조금씩 모습이 드러나기 시작하는 순간
**세 번째 편지**: 서로의 윤곽이 선명해지는 시간
**네 번째 편지**: 따뜻한 황금빛이 펼쳐지는 순간
**다섯 번째 편지**: 완전히 베일이 걷히고 진정한 연결이 시작되는 때

### 천천히, 그러나 확실하게

급하지 않아도 됩니다. 안개가 천천히 걷히듯, 우리의 우정도 천천히 깊어집니다.

**사진 없이 시작하는 이유**: 외모라는 베일 너머의 진짜 당신을 보기 위해
**즉각적인 응답을 요구하지 않는 이유**: 생각을 가다듬고 진심을 담을 시간을 주기 위해
**편지가 하루 걸려 도착하는 이유**: 진정한 연결은 시간이 필요하기 때문에

## 황금빛으로 흐르는 세상

베일이 걷힌 후의 세상은 아름답습니다.

가을의 햇살 아래, 모든 것이 따뜻한 황금빛으로 물듭니다. 나뭇잎 하나하나가, 풀잎 하나하나가 자신만의 빛깔로 빛납니다.

**당신도 그렇습니다.**

지금은 안개 속에 가려져 있을지 모르지만, 당신 안에도 황금빛이 있습니다. 누군가와 진심으로 연결될 때, 그 빛은 더욱 환하게 빛납니다.

## 함께 기다리는 아침

세상이 안개 속에 있을 때, 혼자 기다리는 것은 외로운 일입니다.

하지만 누군가와 함께 기다린다면?
편지로 서로의 마음을 나누며 기다린다면?

**그 기다림조차 아름다운 추억이 됩니다.**

### 당신과 나누고 싶은 아침들

- 안개가 걷힌 후 가장 먼저 보고 싶은 것
- 조용한 아침에 마시는 따뜻한 음료
- 새벽에 들리는 작은 소리들 - 새소리, 바람 소리, 빗소리
- 아침 햇살이 방 안으로 들어오는 순간의 평화로움
- 하루를 시작하기 전 당신만의 의식

## 첫 편지를 보내세요

밖을 보세요. 지금 안개가 껴 있나요? 아니면 이미 푸른 하늘이 보이나요?

어느 쪽이든 괜찮습니다.

**안개 속이라면**: 함께 베일이 걷히기를 기다릴 누군가가 필요합니다
**맑은 하늘이라면**: 그 아름다움을 나눌 누군가가 필요합니다

Lettie는 두 가지 모두를 위한 공간입니다.

## 가을의 약속

가을은 약속합니다.

안개는 걷힐 것이고,
하늘은 다시 푸를 것이며,
세상은 따뜻한 황금빛으로 흐를 것이라고.

**나도 당신에게 약속합니다.**

당신의 편지를 기다리고 있다고.
당신의 이야기를 듣고 싶다고.
함께 안개를 걷어내고, 함께 황금빛 가을을 맞이하고 싶다고.

## 안개 너머에서 당신을 기다리며

세상은 아직 안개 속에 쉬고 있지만,
곧 베일이 걷힐 것입니다.

그때 당신이 보게 될 것은:

- 열린 푸른 하늘
- 가을처럼 강한, 고요한 세상
- 따뜻한 황금빛으로 흐르는 모든 것
- 그리고 당신의 편지를 기다리는, 나

**첫 편지를 시작해보세요.**

안개는 언제나 걷힙니다.
하늘은 언제나 푸릅니다.
가을은 언제나 황금빛으로 옵니다.

**그리고 진정한 연결은, 언제나 가능합니다.**

Lettie에서 당신을 기다립니다.
안개 너머, 황금빛 가을 속에서.

— 아침 안개를 함께 바라보며

*P.S. 당신의 아침은 어떤가요? 안개가 껴 있나요, 아니면 이미 햇살이 비추고 있나요? 어느 쪽이든, 그 이야기를 듣고 싶습니다.*
    `,
        contentEn: `
# Morning in the Mist: Autumn's Warm Promise

## When the World Still Sleeps

The world still rests in the mist.
The forests and fields are dreaming.

Early morning, when everything is wrapped in a hazy veil. Those moments at the boundary where you can't tell where things begin or end. A quietness as if the whole world has held its breath, waiting for something.

Have you ever experienced such a morning?

## When the Veil Lifts

Soon, when the veil lifts, you will see.
The open blue of the sky.

The mist doesn't stay forever. As time passes, the sun gradually clears away the fog. And things we couldn't see slowly reveal themselves.

**Blue sky**: The infinite possibilities we had forgotten
**Wide horizon**: New beginnings unfolding before us
**Clear outlines**: The moment when hazy dreams take concrete form

## Autumn's Strength, the Silent World

Strong like autumn, and in the silence
The world will flow in warm golden light.

Autumn is a special season. Following vibrant summer, it quietly yet powerfully reveals its own colors.

### Lessons Autumn Teaches

**The beauty of patience**: The value of ripening slowly without rushing
**The grace of change**: That letting go can also be beautiful
**Strength in silence**: That the greatest changes happen in the quietest moments

## Starting Penpalling in the Mist

Our lives are sometimes like being in the mist. When we can't see ahead and are uncertain where to go.

But meetings on Lettie are like small lights discovered in that mist.

### Letters That Pierce Through the Mist

**Strange at first**: Writing letters to someone you don't know
**Gradually becoming clear**: The process of getting to know each other through exchanging words
**Finally revealing**: The moment of true friendship and connection

Like mist lifting, the more letters we exchange, the more clearly we see each other.

## Things I Want to Ask You

Have you walked through early morning mist?
What thoughts did you have then?

**What color is your autumn?**
For some it's golden, for others orange, for others deep crimson.

**What is your "moment when the veil lifts" that you're waiting for?**
We all have something we're waiting for the mist to clear from.

**What does your quiet morning look like?**
Before the world wakes, how do you spend your own time?

## The Journey on Lettie

The penpal journey on Lettie is like a morning walk in the mist.

### 5 Letters, 5 Sunrises

**First letter**: First greetings exchanged in the mist
**Second letter**: The moment when shapes begin to reveal themselves
**Third letter**: Time when each other's outlines become clear
**Fourth letter**: The moment when warm golden light unfolds
**Fifth letter**: When the veil fully lifts and true connection begins

### Slowly, But Surely

There's no need to rush. Like mist slowly lifting, our friendship deepens slowly too.

**Why we start without photos**: To see the real you beyond the veil of appearance
**Why we don't demand instant responses**: To give time to gather thoughts and include sincerity
**Why a letter takes a day to arrive**: Because true connection needs time

## The World Flowing in Golden Light

The world after the veil lifts is beautiful.

Under autumn's sunlight, everything is painted in warm golden light. Each leaf, each blade of grass shines in its own color.

**You are the same.**

Though you may be hidden in mist now, there's golden light within you too. When you truly connect with someone, that light shines even brighter.

## Morning We Wait for Together

When the world is in mist, waiting alone is lonely.

But what if you wait with someone?
If you share your hearts through letters while waiting?

**Even that waiting becomes a beautiful memory.**

### Mornings I Want to Share with You

- What you want to see first after the mist lifts
- A warm beverage to drink on a quiet morning
- Small sounds heard at dawn - birdsong, wind, rain
- The peace of the moment when morning sun enters the room
- Your own ritual before starting the day

## The Promise of Autumn

The mist always lifts.
The sky is always blue.
Autumn always comes in golden light.

**And true connection is always possible.**

Waiting for you on Lettie.
Beyond the mist, in golden autumn.

— While watching the morning mist together

*P.S. How is your morning? Is it misty, or is the sunlight already shining? Either way, I want to hear your story.*
    `
    },
    'dearest-friend': {
        id: 'dearest-friend',
        title: '가을밤의 편지: 외로움을 나누는 카페에서',
        titleEn: 'Letter on an Autumn Night: From a Cafe Where We Share Loneliness',
        seoTitleEn: 'Letter on an Autumn Night: Sharing Loneliness',
        description: '가을이 다가오면 길어지는 밤, 외로움이 찾아올 때가 있습니다. 우리의 길은 만나지 않을지 모르지만, 바닷가 카페에서 당신을 기다리며 쓰는 편지. Lettie에서 외로움을 함께 나눌 친구를 만나보세요.',
        descriptionEn: 'When autumn approaches and nights grow longer, loneliness sometimes visits. Our paths may never cross, but this is a letter written while waiting for you at a seaside cafe. Find a friend to share your loneliness with on Lettie.',
        date: '2025-01-20',
        readTime: '3분',
        readTimeEn: '3 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/brand-screen.png',
        author: 'Lettie',
        keywords: ['감성 편지', '펜팔 우정', '외로움 극복', '마음 치유', '펜팔 위로', '진심 어린 편지', '감성 소통', '바닷가 카페'],
        keywordsEn: ['letter to a friend', 'heartfelt letter', 'emotional writing', 'pen pal letter', 'writing from the heart'],
        content: `
# Dearest friend,

가을이 빠르게 다가오고 있습니다. 그리고 저는 밤이 얼마나 길고 무거워지는지 알고 있습니다. 외로움이 당신의 마음을 잡아당길 때, 그 느낌을 압니다.

## 만나지 못할지도 모르는 당신에게

우리는 아마도 한 번도 생각을 나누지 못할지도 모릅니다. 한마디 말도, 우리의 길이 이 생에서 교차하지 않을지도 모릅니다. 비록 저는 그러길 바라지만요.

만약 우리가 만난다면...

**당신은 분명 제게 보여줄 것입니다**: 제가 살고 있는 삶 너머에 더 많은 것이 있다는 것을. 당신이 경험한 세상, 당신이 본 풍경, 당신이 느낀 감정들이 제 삶을 더 풍성하게 만들어줄 것입니다.

**저는 분명 당신에게 보여줄 것입니다**: 당신 안에 아직 당신이 보지 못한 빛이 있다는 것을. 때로 우리는 스스로를 가장 잘 보지 못합니다. 하지만 누군가의 편지 속에서, 우리는 새로운 우리 자신을 발견합니다.

## 바닷가 카페에서

그저 알아주세요. 당신이 어디에 있든, 무엇을 하고 있든...

**저는 언제나 바닷가 카페에 있을 것입니다.**

파도 소리가 들리는 곳, 커피 향기가 가득한 그곳에서 저는 당신을 기다립니다. 그저 앉아서 당신의 짐을 나눌 준비가 되어 있습니다.

## 우리가 나눌 수 있는 것들

### 외로움도 나누면 반이 됩니다
혼자 감당하기 힘든 무게가 있죠. 말하지 않으면 아무도 모를 그런 외로움 말이에요. Lettie에서는 그런 이야기도 나눌 수 있습니다. 판단 없이, 진심으로 들어줄 누군가가 있습니다.

### 작은 기쁨도 나누면 배가 됩니다
오늘 마신 맛있는 커피 한 잔, 길에서 본 예쁜 꽃 한 송이. 누군가와 나누지 않으면 그냥 지나쳐버릴 순간들이 편지 속에서 특별한 추억이 됩니다.

### 당신의 짐을 내려놓으세요
때로는 말하는 것만으로도 충분합니다. 해결책이 없어도, 답이 없어도 괜찮습니다. 그저 들어줄 누군가가 있다는 것, 당신 혼자가 아니라는 것을 아는 것만으로도 힘이 됩니다.

## 편지가 주는 위로

편지는 특별합니다. 실시간 채팅처럼 급하지 않아도 됩니다. 천천히, 당신의 속도로 마음을 담아 쓸 수 있습니다.

**쓰는 동안 치유됩니다**: 마음속 생각들을 글로 옮기다 보면, 복잡했던 감정들이 정리됩니다.

**읽는 동안 위로받습니다**: 누군가 시간을 들여 쓴 편지를 받았을 때, 당신은 중요한 사람이라는 것을 느낍니다.

**기다리는 동안 설렙니다**: 답장을 기다리는 시간조차 외롭지 않습니다. 곧 올 편지를 상상하며 하루를 보냅니다.

## 길어지는 가을밤에

가을이 오면 밤이 길어집니다. 하루의 끝자락, 혼자 남겨진 시간들이 많아지죠. 그런 밤에 따뜻한 편지 한 통이 있다면 어떨까요?

**당신은 혼자가 아닙니다.**

세상 어딘가에, 바닷가 카페에, 아니면 다른 어떤 곳에서 누군가 당신의 편지를 기다리고 있습니다. 당신의 이야기를 듣고 싶어 하는 사람이 있습니다.

## Lettie에서 만나요

우리의 길이 직접 만나지 않을지라도, 편지로는 만날 수 있습니다.

**번갈아 오가는 편지로**: 천천히 서로를 알아가세요. 급하지 않아도 됩니다.

**사진 없이 시작하는 만남**: 외모가 아닌, 마음과 생각으로 서로를 이해합니다.

**진심만이 오가는 공간**: Lettie는 진짜 우정을 만들어가는 곳입니다.

## 첫 편지를 기다립니다

바닷가 카페의 창가 자리에 앉아, 파도 소리를 들으며 당신의 편지를 기다립니다.

당신의 하루는 어땠나요?
오늘 무슨 생각을 하셨나요?
마음속에 담아두었던 이야기가 있나요?

**들려주세요. 당신의 이야기를.**

우리의 길은 만나지 않을지 모르지만, 우리의 마음은 편지로 연결될 수 있습니다.

가을밤이 길어지기 전에, 첫 편지를 시작해보세요.

**바닷가 카페에서, 당신을 기다리며...**

— Always here for you
    `,
        contentEn: `
# Dearest friend,

Autumn is approaching quickly. And I know how long and heavy the nights become. When loneliness tugs at your heart, I know that feeling.

## To You Whom I May Never Meet

We may never share thoughts. Not a word, our paths may never cross in this life. Though I hope they do.

If we meet...

**You will surely show me**: That there's more beyond the life I'm living. The world you've experienced, the landscapes you've seen, the emotions you've felt will enrich my life.

**I will surely show you**: That there's light within you that you haven't seen yet. Sometimes we can't see ourselves clearly. But in someone's letter, we discover a new version of ourselves.

## Waiting at a Seaside Cafe

I'm sitting by the window of a seaside cafe, listening to the waves, waiting for your letter.

How was your day?
What were you thinking about today?
Is there a story you've been keeping in your heart?

**Tell me. Your story.**

Our paths may never cross, but our hearts can connect through letters.

Before autumn nights grow longer, start your first letter.

**At the seaside cafe, waiting for you...**

— Always here for you
    `
    },
    'making-global-friends': {
        id: 'making-global-friends',
        title: '해외 친구 만들기: 언어와 국경을 넘어선 우정',
        titleEn: 'Making Global Friends: Friendship Beyond Language and Borders',
        seoTitleEn: 'Making Global Friends Beyond Language and Borders',
        description: '언어 장벽을 넘어 전 세계 친구들과 진정한 우정을 쌓는 방법. Lettie와 함께라면 국경 없는 소통이 가능합니다.',
        descriptionEn: 'How to build genuine friendships with friends worldwide beyond language barriers. With Lettie, borderless communication is possible.',
        date: '2025-02-10',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['해외 친구', '글로벌 우정', '언어 교환', '문화 교류', '외국인 친구', '글로벌 소통'],
        keywordsEn: ['make friends worldwide', 'international friendship', 'global friends online', 'friends from other countries'],
        content: `
# 해외 친구 만들기: 언어와 국경을 넘어선 우정

## 국경 없는 우정의 시작

우리는 인터넷으로 전 세계가 연결된 시대에 살고 있습니다. 하지만 진정한 의미의 '연결'은 얼마나 이루어지고 있을까요? 단순히 '좋아요'를 누르는 것을 넘어, 서로의 삶을 나누고 이해하는 깊은 우정을 만드는 것은 여전히 특별한 경험입니다.

해외 친구를 사귀는 것은 단순히 외국어를 연습하는 수단이 아닙니다. 그것은 새로운 세상을 만나는 문을 여는 것입니다.

## 언어 장벽, 두려워하지 마세요

많은 분들이 외국어 실력 때문에 해외 친구 사귀기를 주저합니다. 하지만 완벽한 언어 실력보다 중요한 것은 **소통하려는 의지**입니다.

### 마음으로 통하는 대화
- **번역기의 도움**: 요즘 번역 기술은 훌륭합니다. 완벽하지 않아도 의미는 통합니다.
- **쉬운 표현 사용**: 복잡한 문장보다 진심이 담긴 쉬운 문장이 더 잘 전달됩니다.
- **공통의 관심사**: 음악, 영화, 음식 등 공통 관심사는 언어 장벽을 쉽게 허물어줍니다.

## 문화 차이는 즐거움입니다

서로 다른 문화적 배경은 오해의 원인이 되기도 하지만, 대화의 가장 흥미로운 주제가 되기도 합니다.

**"너희 나라에서는 이럴 때 어떻게 해?"**
이 질문 하나로 밤새 이야기를 나눌 수 있습니다. 서로의 명절, 식사 예절, 학교 생활 등을 비교하며 다름을 인정하고 배우는 과정은 펜팔의 가장 큰 매력입니다.

## Lettie에서 시작하는 글로벌 우정

Lettie는 언어와 국경을 넘어 진정한 친구를 만날 수 있는 최적의 공간입니다.

### 1. 느린 소통의 미학
실시간 채팅의 압박 없이, 충분히 생각하고 번역하며 편지를 쓸 수 있습니다. 이는 언어에 대한 부담을 줄여줍니다.

### 2. 관심사 기반 매칭
비슷한 취미와 관심사를 가진 친구를 추천받아 자연스럽게 대화를 시작할 수 있습니다.

### 3. 안전한 환경
사진 없이 캐릭터로 시작하고, 편지가 시간을 두고 오가는 구조는 낯선 외국인과의 대화에 대한 막연한 두려움을 덜어줍니다.

## 지금, 세계 지도를 펼쳐보세요

당신이 만나게 될 친구는 지구 반대편 브라질에 살고 있을 수도, 가까운 일본에 살고 있을 수도 있습니다.

어디에 살든, 어떤 언어를 쓰든, 우리 모두는 누군가와 연결되고 싶어 하는 마음을 가지고 있습니다.

**용기를 내어 첫 편지를 보내보세요.**
그 편지가 당신의 세상을 넓혀줄 것입니다.

---
*Lettie와 함께 전 세계 친구들을 만나보세요.*
    `,
        contentEn: `
# Making Global Friends: Friendship Beyond Language and Borders

Making friends overseas opens doors to new worlds. With Lettie, borderless communication is possible. Don't fear language barriers - the will to communicate matters more than perfect language skills. Cultural differences make friendships richer, offering new perspectives and expanded worldviews. Start genuine global friendships today on Lettie, where someone somewhere is waiting to meet you.
    `
    },
    'armchair-world-travel': {
        id: 'armchair-world-travel',
        title: '방구석 세계여행: 펜팔로 떠나는 문화 여행',
        description: '비행기 표 없이 떠나는 세계 여행. 펜팔 친구가 보내주는 현지 이야기와 사진으로 생생한 문화를 경험해보세요.',
        date: '2025-02-20',
        readTime: '4분',
        category: '문화',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['방구석 여행', '랜선 여행', '문화 체험', '세계 여행', '현지 문화', '펜팔 여행'],
        keywordsEn: ['travel through letters', 'cultural exchange', 'virtual travel', 'learn about other countries'],
        content: `
# 방구석 세계여행: 펜팔로 떠나는 문화 여행

여행을 떠나고 싶지만 시간과 비용 때문에 망설여지시나요? 혹은 가보지 못한 낯선 나라의 진짜 모습이 궁금한가요?

비행기 표 없이도, 짐을 싸지 않아도 떠날 수 있는 여행이 있습니다. 바로 **펜팔과 함께하는 방구석 세계여행**입니다.

## 가이드북에는 없는 '진짜' 이야기

여행 가이드북이나 블로그에는 유명한 관광지 정보만 가득합니다. 하지만 현지인 친구가 들려주는 이야기는 다릅니다.

- **현지인만 아는 맛집**: 관광객은 모르는 골목 식당의 메뉴
- **숨겨진 명소**: 동네 뒷산에서 보는 최고의 노을 스팟
- **소소한 일상**: 그 나라 사람들의 퇴근길 풍경, 주말 장보기

이런 생생한 정보들은 당신을 그곳에 있는 것처럼 느끼게 해줍니다.

## 사진 한 장에 담긴 이야기

Lettie에서 친구가 보내주는 사진 한 장은 그 어떤 엽서보다 특별합니다.

"오늘 아침 우리 동네 공원이야."
"내가 제일 좋아하는 카페의 창가 자리야."

화려하게 보정된 사진이 아닌, 친구의 시선이 담긴 투박한 사진 속에서 우리는 그 나라의 공기를 느낍니다.

## 문화를 배우는 가장 즐거운 방법

책으로 배우는 문화는 지루할 수 있지만, 친구에게 듣는 문화는 흥미진진합니다.

### 축제와 기념일
할로윈, 크리스마스, 라마단 등 각국의 특별한 날들을 친구와 함께 실시간으로 즐겨보세요. 친구가 보내주는 축제 현장의 생생한 묘사는 당신을 그 축제의 한가운데로 초대합니다.

### 언어 속의 문화
단어 하나, 표현 하나에도 문화가 담겨 있습니다. 친구에게 그 나라의 속담이나 유행어를 배워보세요. 언어를 통해 그들의 사고방식을 이해하게 됩니다.

## Lettie 여권으로 떠나는 여행

Lettie는 당신의 여권입니다.

- **프랑스** 친구와 낭만적인 예술 이야기를 나누고,
- **브라질** 친구와 열정적인 삼바 축제 이야기를 듣고,
- **일본** 친구와 고즈넉한 교토의 가을을 공유하세요.

전 세계 200여 개국 친구들이 당신을 기다리고 있습니다.

## 여행을 시작할 준비가 되셨나요?

지금 편안한 의자에 앉아 Lettie를 켜세요.
그리고 설레는 마음으로 첫 편지를 써보세요.

**"안녕, 너의 나라 이야기가 궁금해."**

이 한 마디가 당신을 멋진 세계 여행으로 안내할 것입니다.

---
*Lettie와 함께 매일 새로운 나라로 여행을 떠나보세요.*
    `,
        titleEn: 'Armchair World Travel: Cultural Journey Through Penpal',
        descriptionEn: 'World travel without plane tickets. Experience vivid culture through local stories and photos sent by your penpal friends.',
        readTimeEn: '4 min',
        categoryEn: 'Culture',
        contentEn: `
# Armchair World Travel: Cultural Journey Through Penpal

Do you hesitate to travel due to time and cost? Or are you curious about the real side of unfamiliar countries you haven't visited?

There's a journey you can take without plane tickets or packing luggage. It's **armchair world travel with penpals**.

## 'Real' Stories Not in Guidebooks

Travel guidebooks and blogs are full of information about famous tourist spots. But stories told by local friends are different.

- **Local-only restaurants**: Alley restaurant menus that tourists don't know about
- **Hidden spots**: The best sunset spot seen from the neighborhood hill
- **Small daily life**: Commute scenes of people in that country, weekend grocery shopping

These vivid pieces of information make you feel as if you're there.

## Stories in a Single Photo

A single photo sent by a friend on Lettie is more special than any postcard.

"This is my neighborhood park this morning."
"This is my favorite window seat at the cafe."

In rough photos containing a friend's perspective, not glamorously edited photos, we feel the air of that country.

## The Most Enjoyable Way to Learn Culture

Culture learned from books can be boring, but culture heard from friends is fascinating.

### Festivals and Holidays
Enjoy special days of each country like Halloween, Christmas, Ramadan in real-time with your friends. Vivid descriptions of festival scenes sent by friends invite you to the middle of that festival.

### Culture Within Language
Culture is contained in each word and expression. Learn proverbs or slang from your friend's country. You come to understand their way of thinking through language.

## Travel with Lettie Passport

Lettie is your passport.

- Share romantic art stories with **French** friends,
- Hear passionate samba festival stories with **Brazilian** friends,
- Share the serene autumn of Kyoto with **Japanese** friends.

Friends from over 200 countries around the world are waiting for you.

## Ready to Start Your Journey?

Sit comfortably in your chair and open Lettie now.
Then write your first letter with excitement.

**"Hello, I'm curious about your country."**

This one sentence will guide you to a wonderful world trip.

---
*Travel to a new country every day with Lettie.*
    `
    },
    'language-exchange-friendship': {
        id: 'language-exchange-friendship',
        title: '언어 교환을 넘어 진정한 우정으로: 펜팔이 주는 선물',
        description: '단순히 언어를 배우는 것을 넘어, 세계 각국의 친구들과 깊은 우정을 나누는 방법. 언어 교환 파트너에서 평생 친구가 되는 과정을 소개합니다.',
        date: '2025-02-10',
        readTime: '5분',
        category: '학습',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['언어 교환', '외국인 친구', '글로벌 우정', '영어 회화', '한국어 학습', '문화 교류', '펜팔 친구', '언어 학습'],
        keywordsEn: ['language exchange friendship', 'beyond language practice', 'pen pal language learning', 'real friendship'],
        content: `
# 언어 교환을 넘어 진정한 우정으로: 펜팔이 주는 선물

## 언어는 도구일 뿐, 목적은 사람입니다

많은 분들이 외국어를 배우기 위해 펜팔을 시작합니다. 영어를 더 잘하고 싶어서, 한국어를 연습하고 싶어서, 혹은 제3외국어를 익히고 싶어서죠. 물론 펜팔은 훌륭한 언어 학습 방법입니다. 교과서에서는 배울 수 없는 생생한 표현과 문화를 접할 수 있으니까요.

하지만 **언어 실력 향상**만을 목적으로 한다면, 펜팔은 금방 지루해질 수 있습니다. 문법 교정을 해주는 선생님이 아니라, 나와 대화를 나누는 **친구**가 필요하기 때문입니다.

### 언어 교환 파트너 vs 펜팔 친구

| 언어 교환 파트너 | 펜팔 친구 |
| :--- | :--- |
| 언어 학습이 주 목적 | 소통과 교감이 주 목적 |
| 틀린 표현을 고쳐주는 데 집중 | 내용과 감정에 집중 |
| 학습 진도에 따라 관계가 유지됨 | 서로의 삶을 나누며 관계가 깊어짐 |
| 기능적인 관계 | 정서적인 관계 |

## 진정한 우정으로 나아가는 3가지 단계

언어 교환으로 시작한 사이가 친구로 이어지려면 무엇이 필요할까요? 세 단계로 정리했습니다.

### 1. 완벽함보다 진심을 전하세요

문법이 틀릴까 봐 걱정하지 마세요. 번역기를 사용해도 괜찮습니다. 중요한 것은 **당신의 생각과 마음**을 전하려는 노력입니다.

> "제 영어가 서툴러서 미안해요."
> "아니에요! 당신의 편지를 이해하는 데 전혀 문제없어요. 오히려 당신이 노력해서 쓴 한국어 편지가 정말 감동적이었어요."

서툰 언어 속에 담긴 진심은 상대방에게 더 큰 울림을 줍니다.

### 2. 언어 너머의 이야기를 나누세요

"오늘 날씨 어때요?", "점심 뭐 먹었어요?" 같은 일상적인 질문도 좋지만, 조금 더 깊은 이야기를 나눠보세요.

- **가치관**: 당신에게 가장 중요한 가치는 무엇인가요?
- **꿈**: 어릴 적 꿈은 무엇이었나요? 지금은 어떤 꿈을 꾸고 있나요?
- **고민**: 요즘 당신을 힘들게 하는 것은 무엇인가요?

언어는 서로의 생각을 나누기 위한 수단일 뿐입니다. 그 수단을 통해 **서로의 세계**를 공유하세요.

### 3. 서로의 문화를 존중하고 배우세요

언어는 그 나라의 문화를 담고 있습니다. 단순히 단어를 외우는 것이 아니라, 그 단어가 쓰이는 맥락과 문화를 이해하려고 노력해보세요.

- 한국의 '정(情)' 문화에 대해 이야기해주기
- 상대방 국가의 명절이나 기념일에 축하 메시지 보내기
- 서로의 음식이나 음악 추천하기

문화를 이해하면 상대방을 더 깊이 이해할 수 있고, 대화의 소재도 훨씬 풍성해집니다.

## Lettie가 돕는 언어 교환과 우정

Lettie는 여러분이 언어 장벽을 넘어 진정한 우정을 쌓을 수 있도록 돕습니다.

- **번역 기능**: 언어에 대한 두려움 없이 모국어로 편하게 편지를 쓸 수 있습니다.
- **느린 소통**: 즉각적인 대답에 대한 부담 없이, 충분히 생각하고 사전을 찾아보며 편지를 쓸 수 있습니다.
- **관심사 매칭**: 언어 학습 외에도 공통된 관심사를 가진 친구를 추천해 드립니다.

## 지금, 세계로 통하는 문을 열어보세요

언어 실력은 덤입니다. 진짜 선물은 **세계 각국에 생기는 소중한 친구들**입니다.

지금 Lettie에서 펜팔을 시작해보세요. 낯선 언어로 쓰인 편지 한 통이 당신의 세상을 얼마나 넓혀줄지 상상해보세요.

---

*Lettie와 함께 언어의 장벽을 넘어 마음을 나누는 친구를 만나보세요.*
        `,
        titleEn: 'Beyond Language Exchange to True Friendship: Gifts from Penpal',
        seoTitleEn: 'From Language Exchange to Real Friendship',
        descriptionEn: 'Beyond simply learning languages, how to share deep friendships with friends from around the world. Introducing the process from language exchange partner to lifelong friend.',
        readTimeEn: '5 min',
        categoryEn: 'Learning',
        contentEn: `
# Beyond Language Exchange to True Friendship: Gifts from Penpal

## Language is Just a Tool, People are the Purpose

Many people start penpalling to learn foreign languages. To improve English, practice Korean, or learn a third language. Of course, penpalling is an excellent language learning method. You can encounter vivid expressions and culture that you can't learn from textbooks.

However, if you aim only for **language skill improvement**, penpalling can quickly become boring. Because you need a **friend** to have conversations with, not a teacher who corrects grammar.

### Language Exchange Partner vs Penpal Friend

| Language Exchange Partner | Penpal Friend |
| :--- | :--- |
| Language learning is the main purpose | Communication and connection are the main purpose |
| Focus on correcting wrong expressions | Focus on content and emotions |
| Relationship maintained according to learning progress | Relationship deepens by sharing each other's lives |
| Functional relationship | Emotional relationship |

## 3 Steps Toward True Friendship

What does it take for a language-exchange partner to become a friend? Three steps.

### 1. Convey Sincerity Over Perfection

Don't worry about grammar mistakes. It's okay to use translators. What's important is your effort to convey **your thoughts and heart**.

> "Sorry my English is poor."
> "Not at all! I had no problem understanding your letter. Your Korean letter written with effort was really touching."

Sincerity contained in clumsy language resonates more with the other person.

### 2. Share Stories Beyond Language

Questions like "How's the weather today?" or "What did you have for lunch?" are good, but try sharing deeper stories.

- **Values**: What is the most important value to you?
- **Dreams**: What was your childhood dream? What dream are you dreaming now?
- **Concerns**: What is troubling you these days?

Language is just a means to share each other's thoughts. Through that means, share **each other's worlds**.

### 3. Respect and Learn Each Other's Culture

Language contains the culture of that country. Try to understand not just memorizing words, but the context and culture in which those words are used.

- Talking about Korean 'jeong(情)' culture
- Sending congratulatory messages on holidays or anniversaries of the other country
- Recommending each other's food or music

Understanding culture allows you to understand the other person more deeply, and conversation topics become much richer.

## Lettie Helps Language Exchange and Friendship

Lettie helps you build true friendship beyond language barriers.

- **Translation Function**: You can comfortably write letters in your native language without fear of language.
- **Slow Communication**: You can write letters by thinking enough and looking up dictionaries without pressure for immediate answers.
- **Interest Matching**: We recommend friends with common interests beyond language learning.

## Now, Open the Door to the World

Language skills are a bonus. The real gift is **precious friends made in countries around the world**.

Start penpalling on Lettie now. Imagine how much a letter written in an unfamiliar language will broaden your world.

---

*Meet friends who share hearts beyond language barriers with Lettie.*
        `
    },
    'cultural-understanding-global-etiquette': {
        id: 'cultural-understanding-global-etiquette',
        title: '다름을 이해하는 즐거움: 글로벌 펜팔 에티켓과 문화 차이',
        description: '세계 각국의 친구들과 소통하며 겪게 되는 문화적 차이와 에티켓. 서로 다름을 인정하고 존중하며 더 넓은 세상을 만나는 방법.',
        date: '2025-02-20',
        readTime: '7분',
        category: '문화',
        image: '/brand-screen.png',
        author: 'Lettie',
        keywords: ['문화 차이', '글로벌 에티켓', '다문화 이해', '세계 문화', '펜팔 매너', '해외 친구', '문화 교류', '글로벌 마인드'],
        keywordsEn: ['cultural understanding', 'global etiquette', 'cross cultural communication', 'cultural differences'],
        content: `
# 다름을 이해하는 즐거움: 글로벌 펜팔 에티켓과 문화 차이

## 세계는 넓고 문화는 다양합니다

Lettie를 통해 지구 반대편에 사는 친구와 편지를 주고받다 보면, 깜짝 놀라는 순간들이 있습니다.

"왜 답장이 이렇게 늦지?"
"이런 질문은 실례가 아닌가?"
"표현이 너무 직설적인 거 아니야?"

이 모든 것은 **문화적 차이**에서 비롯됩니다. '틀린' 것이 아니라 '다른' 것이죠. 이 다름을 이해하는 과정이야말로 글로벌 펜팔의 진짜 묘미입니다.

## 흥미로운 문화 차이 사례들

### 1. 시간 관념 (Time Perception)

- **라틴 아메리카, 남유럽**: '마냐나(Mañana, 내일)' 정신이 있습니다. 약속 시간에 조금 늦거나 답장이 늦는 것에 대해 관대합니다. 여유를 즐기는 문화죠.
- **북유럽, 독일, 일본**: 시간 약속을 매우 중요하게 생각합니다. 늦는 것을 무례하다고 여길 수 있습니다.

### 2. 소통 방식 (Communication Style)

- **미국, 서구권**: 직설적이고 솔직하게 표현하는 것을 선호합니다. 자신의 의견을 명확히 말하는 것이 미덕입니다.
- **아시아, 중동**: 간접적이고 우회적인 표현을 많이 사용합니다. 상대방의 체면을 고려하고 조화를 중요시합니다.

### 3. 프라이버시와 주제 (Privacy & Topics)

- **유럽**: 처음부터 나이, 결혼 여부, 직업 등 개인적인 신상 정보를 묻는 것을 실례라고 생각할 수 있습니다. 날씨, 취미, 여행 등 가벼운 주제로 시작하는 것이 좋습니다.
- **한국, 아시아**: 나이를 묻는 것이 호칭 정리를 위해 자연스러운 과정일 수 있지만, 서구권 친구들에게는 당황스러울 수 있습니다.

## 글로벌 펜팔을 위한 필수 에티켓

서로 다른 문화를 가진 친구와 오해 없이 소통하기 위해 지켜야 할 에티켓들을 소개합니다.

### 1. 열린 마음 갖기 (Open Mind)

나의 기준이 정답이 아님을 기억하세요. "우리나라에서는 안 그러는데?"라는 생각보다 "아, 너희 나라에서는 그렇구나!"라고 받아들이는 자세가 필요합니다.

### 2. 종교와 정치 주제 주의하기

친해지기 전까지는 종교나 정치처럼 민감할 수 있는 주제는 피하는 것이 좋습니다. 서로의 다름이 갈등으로 번질 수 있기 때문입니다.

### 3. 시차 배려하기

상대방의 나라와 시차가 있다는 것을 기억하세요. 내가 편지를 보낸 시간이 상대방에게는 한밤중일 수 있습니다. 답장이 바로 오지 않더라도 느긋하게 기다려주세요.

### 4. 질문하고 경청하기

상대방의 문화에 대해 모르는 것이 있다면 솔직하게 물어보세요.

> "너희 나라에서는 새해를 어떻게 보내?"
> "이런 상황에서는 어떻게 말하는 게 예의야?"

자신의 문화를 존중하고 궁금해하는 친구를 싫어할 사람은 없습니다.

## 다름이 우리를 성장시킵니다

문화적 차이를 경험하면서 우리는 **세상을 바라보는 시야**를 넓히게 됩니다. 나와 다른 생각, 다른 삶의 방식이 존재한다는 것을 깨닫고, 다양성을 포용하는 **글로벌 시민**으로 성장하게 되죠.

Lettie는 단순한 펜팔 앱이 아닙니다. **다양한 문화가 만나고 섞이는 거대한 용광로**입니다.

지금 Lettie에서 전 세계의 다양한 문화를 만나보세요. 다름을 이해하는 순간, 세상은 더 흥미롭고 아름다워집니다.

---

*Lettie와 함께 편견 없는 세상, 경계 없는 우정을 만들어가세요.*
        `,
        titleEn: 'The Joy of Understanding Differences: Global Penpal Etiquette and Cultural Differences',
        seoTitleEn: 'Pen Pal Etiquette and Cultural Differences',
        descriptionEn: 'Cultural differences and etiquette encountered while communicating with friends from around the world. How to meet a broader world by acknowledging and respecting differences.',
        readTimeEn: '7 min',
        categoryEn: 'Culture',
        contentEn: `
# The Joy of Understanding Differences: Global Penpal Etiquette and Cultural Differences

## The World is Wide and Cultures are Diverse

When exchanging letters with friends living on the other side of the earth through Lettie, there are moments of surprise.

"Why is the reply so late?"
"Isn't this question rude?"
"Isn't the expression too direct?"

All of this comes from **cultural differences**. It's not 'wrong' but 'different'. The process of understanding these differences is the real charm of global penpalling.

## Interesting Cultural Difference Cases

### 1. Time Perception

- **Latin America, Southern Europe**: There's a 'Mañana (tomorrow)' spirit. They are tolerant of being a little late for appointments or delayed replies. It's a culture that enjoys leisure.
- **Northern Europe, Germany, Japan**: Time commitments are taken very seriously. Being late can be considered rude.

### 2. Communication Style

- **USA, Western countries**: They prefer to express directly and honestly. Clearly stating one's opinion is a virtue.
- **Asia, Middle East**: They use many indirect and roundabout expressions. They consider the other person's face and value harmony.

### 3. Privacy & Topics

- **Europe**: Asking personal information like age, marital status, occupation from the beginning can be considered rude. It's better to start with light topics like weather, hobbies, travel.
- **Korea, Asia**: Asking age may be a natural process for organizing how to address someone, but it can be confusing for Western friends.

## Essential Etiquette for Global Penpalling

Here are etiquettes to follow to communicate without misunderstanding with friends from different cultures.

### 1. Have an Open Mind

Remember that your standards are not the answer. Rather than thinking "We don't do that in our country?", you need an attitude of accepting "Oh, that's how it is in your country!"

### 2. Be Careful with Religion and Politics Topics

Until you become close, it's better to avoid sensitive topics like religion or politics. Differences between each other can turn into conflicts.

### 3. Be Considerate of Time Differences

Remember that there's a time difference with the other person's country. The time I sent the letter might be the middle of the night for the other person. Even if a reply doesn't come right away, wait patiently.

### 4. Ask Questions and Listen

If there's something you don't know about the other person's culture, ask honestly.

> "How do you celebrate New Year in your country?"
> "What's the polite way to say this in such situations?"

No one dislikes a friend who respects and is curious about their culture.

## Differences Make Us Grow

By experiencing cultural differences, we broaden **our perspective of the world**. We realize that different thoughts and different ways of life exist, and we grow into **global citizens** who embrace diversity.

Lettie is not just a penpal app. It's **a huge melting pot where diverse cultures meet and mix**.

Meet diverse cultures from around the world on Lettie now. The moment you understand differences, the world becomes more interesting and beautiful.

---

*Create a world without prejudice, friendship without boundaries with Lettie.*
        `
    },
    'digital-detox-penpal': {
        id: 'digital-detox-penpal',
        title: '디지털 디톡스와 펜팔: SNS 피로를 치유하는 느린 소통',
        titleEn: 'Digital Detox and Pen Pals: Healing Social Media Fatigue Through Slow Communication',
        seoTitleEn: 'Digital Detox With Pen Pals: Slow Communication',
        description: 'SNS의 끊임없는 알림과 비교에서 벗어나 진정한 연결을 찾는 방법. 펜팔이 디지털 피로를 치유하고 정신 건강을 회복하는 데 도움이 되는 이유.',
        descriptionEn: 'Escape the endless notifications and comparisons of social media to find genuine connection. Why pen pals help heal digital fatigue and restore mental well-being.',
        date: '2025-11-30',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['디지털 디톡스', 'SNS 피로', '펜팔', '정신 건강', '느린 소통', '소셜미디어 휴식', '의미있는 연결', '마음 챙김', 'digital detox', 'social media fatigue', 'mental health'],
        keywordsEn: ['digital detox', 'social media fatigue', 'slow communication', 'pen pal healing'],
        content: `
# 디지털 디톡스와 펜팔: SNS 피로를 치유하는 느린 소통

## SNS 피로증후군, 당신도 겪고 있나요?

하루에 몇 번이나 스마트폰을 확인하시나요? 연구에 따르면 평균적으로 우리는 **하루 150번 이상** 스마트폰을 확인합니다.

### SNS 피로의 증상들

- 인스타그램을 보면 다른 사람 삶이 더 행복해 보입니다
- 좋아요 수에 일희일비합니다
- 알림이 없으면 불안합니다
- 의미 없이 피드를 스크롤하고 있습니다
- 온라인 친구는 많지만 외롭습니다

**이것이 바로 '디지털 피로증후군'입니다.**

## 왜 SNS가 우리를 지치게 할까요?

### 1. 끊임없는 비교

SNS는 남의 **하이라이트 릴**입니다. 하지만 우리는 그것을 현실로 착각하고 자신과 비교합니다.

### 2. 즉각적인 반응 압박

메시지에 빠르게 답장해야 한다는 압박, 읽씹에 대한 두려움, 24시간 연결되어 있어야 한다는 부담.

### 3. 얕은 연결의 홍수

수백 명의 온라인 친구, 하지만 진정한 대화는 몇 번인가요?

### 4. 정보 과부하

끊임없이 쏟아지는 정보, 뉴스, 콘텐츠... 뇌가 지쳐갑니다.

## 펜팔: 디지털 시대의 해독제

펜팔은 SNS와 정반대의 경험을 제공합니다.

### 비교 대신 이해

펜팔에서는 **겉모습이 아닌 내면**을 나눕니다. 사진이나 좋아요 대신 생각과 감정, 이야기를 공유합니다.

### 압박 대신 여유

**답장에 시간을 가져도 됩니다.** 하루, 이틀, 심지어 일주일이 지나도 괜찮습니다. 이 여유가 진정한 소통을 가능하게 합니다.

### 양보다 질

한 명의 펜팔과의 깊은 대화가 수백 개의 얕은 댓글보다 더 의미 있습니다.

### 정보 대신 연결

뉴스와 밈 대신 **한 사람의 진솔한 이야기**를 듣습니다.

## 디지털 디톡스로서의 펜팔

Lettie에서 펜팔을 시작하면 자연스럽게 디지털 디톡스가 됩니다.

### 1. 알림 없는 평화

새 편지가 오면 알림이 옵니다. 하지만 **하루에 수십 번이 아닙니다.** 편지는 천천히 오고, 천천히 읽고, 천천히 답장합니다.

### 2. 비교 없는 순수한 연결

프로필 사진도, 팔로워 수도, 좋아요도 없습니다. 오직 **글로 나누는 진심**만 있습니다.

### 3. 의미 있는 시간 사용

피드를 무한 스크롤하는 대신, 한 통의 편지를 정성스럽게 씁니다. 이 시간이 **마음을 채워줍니다.**

## 펜팔이 정신 건강에 좋은 이유

### 글쓰기 치료 효과

편지를 쓰는 행위 자체가 **일기 쓰기**와 비슷한 효과를 줍니다. 생각을 정리하고, 감정을 표현하면서 마음이 가벼워집니다.

### 기다림의 명상

답장을 기다리는 시간은 **마음챙김**의 기회입니다. 조급해하지 않고, 현재에 머무르는 연습을 하게 됩니다.

### 진정한 연결의 충족감

진심이 담긴 편지를 받았을 때의 기쁨은 100개의 좋아요와 비교할 수 없습니다.

## 지금 시작하는 디지털 디톡스

완전히 SNS를 끊을 필요는 없습니다. 대신, **느린 소통의 공간**을 만들어보세요.

### 실천 방법

1. **하루 30분** SNS 대신 편지 쓰기
2. 아침에 스마트폰 대신 **받은 편지 읽기**
3. 잠자기 전 **내일 보낼 편지** 생각하기
4. 주말에는 **SNS 대신 펜팔**에 집중하기

## 느린 소통이 주는 선물

빠른 세상에서 느리게 소통하는 것은 **자신에게 주는 선물**입니다.

- 불안이 줄어듭니다
- 비교가 사라집니다
- 진짜 연결을 느낍니다
- 마음이 평화로워집니다

**Lettie에서 디지털 피로를 치유하는 느린 소통을 시작해보세요.**

---

*진정한 연결은 느림에서 시작됩니다. Lettie와 함께 디지털 디톡스를 경험하세요.*
        `,
        contentEn: `
# Digital Detox and Pen Pals: Healing Social Media Fatigue Through Slow Communication

## Are You Experiencing Social Media Fatigue?

How many times a day do you check your smartphone? Studies show that on average, we check our phones **more than 150 times a day**.

### Symptoms of Social Media Fatigue

- Other people's lives look happier on Instagram
- You feel anxious about the number of likes
- You feel uneasy without notifications
- You scroll through feeds aimlessly
- You have many online friends but feel lonely

**This is 'digital fatigue syndrome'.**

## Why Does Social Media Exhaust Us?

### 1. Constant Comparison

Social media is everyone's **highlight reel**. But we mistake it for reality and compare ourselves to it.

### 2. Pressure for Immediate Response

The pressure to reply quickly to messages, fear of being left on read, the burden of being connected 24/7.

### 3. Flood of Shallow Connections

Hundreds of online friends, but how many genuine conversations?

### 4. Information Overload

Endless streams of information, news, content... Our brains are getting exhausted.

## Pen Pals: The Antidote to the Digital Age

Pen pals offer the opposite experience of social media.

### Understanding Instead of Comparison

In pen pal relationships, you share **your inner self, not your appearance**. Instead of photos and likes, you share thoughts, feelings, and stories.

### Leisure Instead of Pressure

**You can take your time to reply.** A day, two days, even a week is fine. This leisure enables genuine communication.

### Quality Over Quantity

A deep conversation with one pen pal is more meaningful than hundreds of shallow comments.

### Connection Instead of Information

Instead of news and memes, you hear **one person's sincere story**.

## Pen Pals as Digital Detox

Starting a pen pal on Lettie naturally becomes a digital detox.

### 1. Peace Without Notifications

You get notified when a new letter arrives. But **not dozens of times a day.** Letters come slowly, are read slowly, and are answered slowly.

### 2. Pure Connection Without Comparison

No profile pictures, no follower counts, no likes. Only **sincere words shared through letters**.

### 3. Meaningful Use of Time

Instead of infinite scrolling through feeds, you carefully write one letter. This time **fills your heart**.

## Why Pen Pals Are Good for Mental Health

### Writing Therapy Effect

The act of writing letters has effects similar to **journaling**. Organizing thoughts and expressing emotions lightens the mind.

### Meditation of Waiting

The time waiting for a reply is an opportunity for **mindfulness**. You practice staying present without being impatient.

### Fulfillment of Genuine Connection

The joy of receiving a heartfelt letter cannot be compared to 100 likes.

## Start Your Digital Detox Now

You don't need to quit social media completely. Instead, create a **space for slow communication**.

### How to Practice

1. **30 minutes a day** writing letters instead of scrolling social media
2. Read received letters in the morning **instead of checking your phone**
3. Think about **the letter you'll send tomorrow** before bed
4. Focus on **pen pals instead of social media** on weekends

## The Gift of Slow Communication

Communicating slowly in a fast world is **a gift to yourself**.

- Anxiety decreases
- Comparison disappears
- You feel genuine connection
- Your mind becomes peaceful

**Start healing your digital fatigue with slow communication on Lettie.**

---

*Genuine connection starts with slowness. Experience digital detox with Lettie.*
        `
    },
    'international-friendship-guide': {
        id: 'international-friendship-guide',
        title: '외국인 친구 사귀기 완벽 가이드: 글로벌 펜팔로 세계와 연결되기',
        titleEn: 'The Complete Guide to Making International Friends: Connecting with the World Through Global Pen Pals',
        seoTitle: '외국인 친구 사귀기 가이드: 글로벌 펜팔',
        seoTitleEn: 'How to Make International Friends Through Pen Pals',
        description: '외국인 친구를 사귀고 싶지만 어떻게 시작해야 할지 모르시나요? 펜팔 앱으로 전 세계 친구를 만나고 진정한 글로벌 우정을 쌓는 방법을 알려드립니다.',
        descriptionEn: 'Want to make foreign friends but don\'t know where to start? Learn how to meet friends from around the world and build genuine global friendships through a pen pal app.',
        date: '2025-11-30',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/world-connection.png',
        author: 'Lettie',
        keywords: ['외국인 친구', '국제 펜팔', '글로벌 친구 사귀기', '외국 친구 만들기', '펜팔 앱', '문화 교류', 'international friends', 'global pen pals', 'cultural exchange', 'make foreign friends'],
        keywordsEn: ['international friends guide', 'how to make foreign friends', 'global pen pal', 'friendship across borders'],
        content: `
# 외국인 친구 사귀기 완벽 가이드: 글로벌 펜팔로 세계와 연결되기

## 왜 외국인 친구가 필요할까요?

세계화 시대, 외국인 친구를 사귀는 것은 더 이상 특별한 일이 아닙니다. 하지만 그 가치는 여전히 특별합니다.

### 외국인 친구가 주는 것들

- **넓어지는 시야**: 다른 관점에서 세상을 볼 수 있습니다
- **언어 실력 향상**: 진짜 원어민과 대화하며 배웁니다
- **문화 이해**: 책이 아닌 실제 경험으로 문화를 배웁니다
- **글로벌 네트워크**: 해외여행이나 유학 시 든든한 친구가 생깁니다
- **새로운 기회**: 예상치 못한 곳에서 기회가 열립니다

## 외국인 친구 사귀기가 어려운 이유

많은 사람들이 외국인 친구를 원하지만 실패합니다. 왜일까요?

### 흔한 실패 원인

1. **어디서 만나야 할지 모른다**: 일상에서 외국인을 만나기 어렵습니다
2. **언어 장벽**: "영어가 부족해서..."라는 두려움
3. **문화적 차이**: 무엇을 말해야 할지, 실례가 되지 않을지 걱정
4. **지속성 부족**: 처음엔 좋았다가 금세 연락이 끊깁니다
5. **잘못된 플랫폼**: 목적이 다른 사람들과 만남

## 펜팔이 정답인 이유

펜팔은 이 모든 문제를 해결합니다.

### 1. 전 세계 어디서나 연결

집에서도 전 세계 친구를 만날 수 있습니다. **지리적 한계가 없습니다.**

### 2. 언어 압박 없는 소통

편지는 **천천히 쓸 수 있습니다.** 사전을 찾아보고, 문장을 다듬고, 번역기의 도움을 받을 시간이 있습니다.

### 3. 깊은 관계 형성

매일 스쳐가는 대화가 아닌, **정성 들인 편지**는 깊은 유대를 만듭니다.

### 4. 목적이 같은 사람들

Lettie의 모든 사용자는 **진정한 우정**을 원합니다.

## 완벽한 첫 편지 쓰기

첫인상은 중요합니다. 펜팔에서 첫인상은 **첫 편지**입니다.

### 첫 편지에 포함할 것들

**1. 따뜻한 인사**
> "안녕하세요! 프로필을 보고 편지를 쓰게 되었어요."

**2. 자기소개**
- 이름, 나이, 사는 곳
- 직업 또는 학교
- 취미와 관심사
- 펜팔을 시작한 이유

**3. 상대방에 대한 관심**
> "음악을 좋아한다고 했는데, 어떤 장르를 가장 좋아하세요?"

**4. 열린 질문**
> "요즘 어떤 일에 관심을 갖고 계세요?"

### 피해야 할 것들

- 너무 짧은 편지 ("안녕하세요" 한 줄)
- 너무 개인적인 질문 (첫 편지부터 나이, 연애 상태 등)
- 복사-붙여넣기 느낌의 편지
- 답장하기 어려운 예/아니오 질문만

## 대화를 이어가는 방법

첫 편지 후, 어떻게 관계를 발전시킬까요?

### 대화 주제 아이디어

**일상 공유**
- 오늘 있었던 일
- 먹은 음식, 본 영화
- 계절과 날씨 이야기

**문화 교류**
- 각 나라의 명절과 기념일
- 음식 문화와 레시피
- 학교나 직장 문화 차이

**관심사 공유**
- 좋아하는 음악, 영화, 책
- 취미 활동
- 꿈과 목표

**깊은 대화**
- 인생관과 가치관
- 고민과 걱정
- 미래 계획

### 관계를 깊게 만드는 팁

1. **정기적으로 답장하기**: 일주일에 한 번이라도 꾸준히
2. **기억하기**: 상대가 말한 것을 기억하고 다음 편지에서 물어보기
3. **진솔하게 나누기**: 완벽한 모습만 보여주려 하지 말기
4. **관심 표현하기**: 상대의 이야기에 진심으로 반응하기
5. **소소한 것 공유하기**: 큰 이야기만이 아닌 일상의 작은 순간들

## 문화적 차이 극복하기

다른 문화권의 친구와 소통할 때 주의할 점들이 있습니다.

### 열린 마음 갖기

- 다르다고 해서 틀린 것이 아닙니다
- 궁금한 것은 존중하며 물어보세요
- 자신의 문화도 설명할 준비를 하세요

### 흔한 문화적 차이

- **시간 개념**: 어떤 문화는 더 느긋합니다
- **직접적 vs 간접적 표현**: 나라마다 다릅니다
- **개인적인 질문**: 어떤 문화에서는 친근함의 표시입니다
- **유머**: 문화마다 웃음 포인트가 다릅니다

## 언어 장벽 극복하기

영어가 완벽하지 않아도 괜찮습니다!

### 실용적인 팁

1. **번역기 활용**: 부끄러워하지 마세요
2. **간단하게 쓰기**: 복잡한 문장보다 명확한 문장
3. **실수 두려워하지 않기**: 대부분의 펜팔은 이해해줍니다
4. **언어 교환 제안하기**: 서로의 언어를 가르쳐주세요

## 오래 지속되는 우정 만들기

많은 펜팔이 몇 번의 편지 후 끊어집니다. 오래 가는 우정을 만들려면?

### 지속 가능한 관계의 비결

- **부담 주지 않기**: 바쁘면 짧은 편지도 괜찮아요
- **솔직하게 소통하기**: 바쁠 때 미리 말하기
- **특별한 날 챙기기**: 생일, 명절에 편지 보내기
- **실제 선물 교환**: 가끔 소소한 선물 보내기
- **장기적 관점**: 매주 연락하지 않아도 괜찮아요

## 지금 시작하세요

전 세계 친구가 당신을 기다리고 있습니다.

Lettie에서 관심사가 맞는 펜팔을 찾고, 진정한 글로벌 우정을 시작하세요.

**한 통의 편지가 인생을 바꿀 수 있습니다.**

---

*Lettie와 함께 세계로 나가세요. 당신의 글로벌 친구가 기다리고 있습니다.*
        `,
        contentEn: `
# The Complete Guide to Making International Friends: Connecting with the World Through Global Pen Pals

## Why Do You Need International Friends?

In the age of globalization, making foreign friends is no longer special. But its value remains extraordinary.

### What International Friends Give You

- **Broader perspective**: You can see the world from different viewpoints
- **Language improvement**: Learn by conversing with real native speakers
- **Cultural understanding**: Learn culture through real experience, not books
- **Global network**: Gain reliable friends for overseas travel or study
- **New opportunities**: Doors open in unexpected places

## Why Making International Friends Is Difficult

Many people want international friends but fail. Why?

### Common Reasons for Failure

1. **Don't know where to meet**: It's hard to meet foreigners in daily life
2. **Language barrier**: Fear of "My English isn't good enough..."
3. **Cultural differences**: Worry about what to say or being rude
4. **Lack of consistency**: Starts well but contact fades quickly
5. **Wrong platform**: Meeting people with different purposes

## Why Pen Pals Are the Answer

Pen pals solve all these problems.

### 1. Connect from Anywhere in the World

You can meet friends from around the world from home. **No geographical limits.**

### 2. Communication Without Language Pressure

Letters can be **written slowly.** You have time to look up words, polish sentences, and get help from translators.

### 3. Deep Relationship Formation

Rather than passing conversations every day, **carefully written letters** create deep bonds.

### 4. People with the Same Purpose

All Lettie users want **genuine friendship.**

## Writing the Perfect First Letter

First impressions matter. In pen pals, the first impression is your **first letter**.

### What to Include in Your First Letter

**1. Warm Greeting**
> "Hi! I saw your profile and decided to write to you."

**2. Self-Introduction**
- Name, age, where you live
- Job or school
- Hobbies and interests
- Why you started pen pals

**3. Interest in the Other Person**
> "You mentioned you like music - what genre do you like most?"

**4. Open Questions**
> "What are you interested in these days?"

### What to Avoid

- Too short letters (just "Hello")
- Too personal questions from the first letter
- Copy-paste feeling letters
- Only yes/no questions that are hard to answer

## How to Keep the Conversation Going

After the first letter, how do you develop the relationship?

### Conversation Topic Ideas

**Daily Sharing**
- What happened today
- Food you ate, movies you watched
- Seasons and weather

**Cultural Exchange**
- Holidays and celebrations in each country
- Food culture and recipes
- School or work culture differences

**Sharing Interests**
- Favorite music, movies, books
- Hobbies
- Dreams and goals

**Deep Conversations**
- Life philosophy and values
- Worries and concerns
- Future plans

### Tips for Deepening Relationships

1. **Reply regularly**: Consistently, even once a week
2. **Remember**: Remember what they said and ask about it in the next letter
3. **Share genuinely**: Don't try to show only your perfect side
4. **Express interest**: Respond sincerely to their stories
5. **Share small things**: Not just big stories, but small daily moments

## Overcoming Cultural Differences

There are things to be careful about when communicating with friends from different cultures.

### Keep an Open Mind

- Different doesn't mean wrong
- Ask with respect when curious
- Be ready to explain your own culture too

### Common Cultural Differences

- **Time concepts**: Some cultures are more relaxed
- **Direct vs. indirect expression**: Varies by country
- **Personal questions**: In some cultures, it's a sign of friendliness
- **Humor**: Different cultures have different funny points

## Overcoming Language Barriers

It's okay if your English isn't perfect!

### Practical Tips

1. **Use translators**: Don't be embarrassed
2. **Write simply**: Clear sentences over complex ones
3. **Don't fear mistakes**: Most pen pals understand
4. **Propose language exchange**: Teach each other your languages

## Creating Lasting Friendships

Many pen pals break off after a few letters. How to create lasting friendship?

### Secrets of Sustainable Relationships

- **Don't pressure**: Short letters are fine when busy
- **Communicate honestly**: Tell them in advance when you're busy
- **Remember special days**: Send letters on birthdays and holidays
- **Exchange real gifts**: Send small gifts occasionally
- **Long-term perspective**: It's okay not to contact every week

## Start Now

Friends from around the world are waiting for you.

Find a pen pal with matching interests on Lettie and start a genuine global friendship.

**One letter can change your life.**

---

*Go global with Lettie. Your global friends are waiting.*
        `
    },
    'self-growth-through-penpal': {
        id: 'self-growth-through-penpal',
        title: '펜팔로 발견하는 나: 글쓰기를 통한 자기 성찰과 성장',
        titleEn: 'Discovering Yourself Through Pen Pals: Self-Reflection and Growth Through Writing',
        seoTitleEn: 'Growing Through Pen Pals: Self-Reflection in Letters',
        description: '펜팔은 단순한 친구 사귀기가 아닙니다. 편지를 쓰면서 자신을 되돌아보고, 생각을 정리하며, 내면의 성장을 경험하는 여정입니다.',
        descriptionEn: 'Pen pals are more than just making friends. It\'s a journey of looking back at yourself, organizing thoughts, and experiencing inner growth through writing letters.',
        date: '2025-11-30',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['자기 성찰', '펜팔', '글쓰기 치료', '자기 발견', '내면 성장', '저널링', '마음 치유', 'self-reflection', 'journaling', 'personal growth', 'writing therapy'],
        keywordsEn: ['self reflection through writing', 'personal growth', 'journaling and letters', 'writing for self discovery'],
        content: `
# 펜팔로 발견하는 나: 글쓰기를 통한 자기 성찰과 성장

## 편지 쓰기는 나를 만나는 시간

마지막으로 자신에 대해 깊이 생각해본 것이 언제인가요?

바쁜 일상 속에서 우리는 **자신을 잊고 삽니다.** 해야 할 일에 쫓기고, 남의 기대에 맞추고, 정작 '나'는 어디에 있는지 모릅니다.

**펜팔은 나를 다시 만나게 해줍니다.**

## 왜 글쓰기가 자기 성찰에 효과적인가

### 심리학적 효과

연구에 따르면 **표현적 글쓰기**는:
- 스트레스를 줄여줍니다
- 감정을 정리하게 해줍니다
- 자기 이해를 높입니다
- 트라우마 회복에 도움이 됩니다
- 전반적인 웰빙을 향상시킵니다

### 편지 쓰기의 특별함

일반적인 일기와 다르게, 펜팔은 **누군가에게 쓰는 글**입니다.

- 자신을 **객관적으로 설명**해야 합니다
- 생각을 **명확하게 정리**해야 합니다
- 상대가 이해할 수 있게 **표현을 가다듬어야** 합니다

이 과정에서 자연스럽게 **자기 성찰**이 일어납니다.

## 펜팔을 통한 자기 발견

### 1. "나는 누구인가" 질문하기

펜팔 친구에게 자신을 소개할 때, 진지하게 생각하게 됩니다.

> 나를 정의하는 것은 무엇일까?
> 내가 중요하게 생각하는 가치는?
> 나의 꿈과 목표는?
> 나를 행복하게 하는 것은?

**남에게 설명하기 위해 나를 이해해야 합니다.**

### 2. 생각 정리하기

머릿속에 떠도는 생각들이 글로 옮겨지면 **명확해집니다.**

- 막연한 불안이 → 구체적인 걱정이 됩니다
- 뒤섞인 감정이 → 하나씩 분리됩니다
- 복잡한 상황이 → 정리되어 보입니다

### 3. 다른 관점 얻기

펜팔 친구의 답장은 **새로운 시각**을 줍니다.

> "그렇게 생각해본 적이 없었어요!"

내가 당연하게 여긴 것들이 다른 사람 눈에는 다르게 보입니다. 이 과정에서 **고정관념이 깨지고** 생각이 확장됩니다.

### 4. 성장 기록하기

편지들은 **성장의 기록**이 됩니다.

1년 전 편지를 읽어보면:
- 그때의 고민이 보입니다
- 지금 얼마나 달라졌는지 알게 됩니다
- 앞으로의 방향이 보입니다

## 자기 성찰을 위한 편지 쓰기 팁

### 솔직하게 쓰기

완벽한 모습만 보여주려 하지 마세요.

- 실패한 이야기도 나누세요
- 고민과 두려움도 표현하세요
- 모르겠다는 것도 인정하세요

**진솔함이 깊은 연결과 성찰을 만듭니다.**

### 질문하기

편지에 질문을 포함하세요.

- "당신은 어떻게 생각하세요?"
- "비슷한 경험이 있으신가요?"
- "이런 상황에서 어떻게 하실 건가요?"

상대의 답변이 **새로운 생각의 재료**가 됩니다.

### 감사 표현하기

일상의 작은 것들에 감사를 표현해보세요.

- 오늘 맛있었던 점심
- 도움을 준 동료
- 좋은 날씨

**감사를 글로 쓰면 행복감이 높아집니다.**

### 미래에 대해 쓰기

꿈과 목표에 대해 써보세요.

- 1년 후의 나
- 이루고 싶은 것들
- 가보고 싶은 곳

**글로 쓰면 더 구체화되고 실현 가능해집니다.**

## 펜팔이 가르쳐주는 것들

### 인내와 기다림

답장을 기다리며 배우는 **인내심.** 즉각적인 만족을 추구하는 세상에서 귀한 덕목입니다.

### 경청의 자세

상대의 편지를 읽으며 배우는 **경청.** 상대를 진정으로 이해하려는 노력이 관계를 깊게 합니다.

### 표현의 중요성

내 마음을 전하려 노력하며 배우는 **표현력.** 말하지 않으면 모른다는 것, 표현해야 전해진다는 것.

### 차이에 대한 존중

다른 배경의 친구와 소통하며 배우는 **다양성 존중.** 다름은 틀림이 아니라 풍요로움입니다.

## 펜팔, 나를 위한 선물

펜팔은 친구를 사귀는 것 이상입니다.

**나를 이해하고,**
**나를 표현하고,**
**나를 성장시키는 여정입니다.**

오늘 첫 편지를 써보세요. 그 편지는 누군가에게 가는 동시에, **나에게 돌아옵니다.**

## 시작하는 방법

1. Lettie에서 관심사가 비슷한 펜팔을 찾으세요
2. 첫 편지에서 자신을 소개하세요
3. 편지를 쓸 때마다 자신에게 물어보세요: "나는 정말 이렇게 생각하나?"
4. 받은 편지에서 새로운 관점을 찾아보세요
5. 시간이 지난 후 예전 편지를 다시 읽어보세요

**한 통의 편지가 인생을 바꿀 수 있습니다.**

---

*Lettie에서 나를 만나는 여정을 시작하세요. 편지는 세상으로 가는 창이자, 나를 비추는 거울입니다.*
        `,
        contentEn: `
# Discovering Yourself Through Pen Pals: Self-Reflection and Growth Through Writing

## Writing Letters Is Time to Meet Yourself

When was the last time you thought deeply about yourself?

In our busy daily lives, we **live forgetting ourselves.** Chased by things to do, meeting others' expectations, not knowing where 'I' really am.

**Pen pals help us meet ourselves again.**

## Why Writing Is Effective for Self-Reflection

### Psychological Effects

Research shows that **expressive writing**:
- Reduces stress
- Helps organize emotions
- Increases self-understanding
- Aids trauma recovery
- Improves overall well-being

### The Uniqueness of Letter Writing

Unlike regular journaling, pen pal letters are **written to someone.**

- You must **objectively explain** yourself
- You must **clearly organize** your thoughts
- You must **refine expressions** so others can understand

In this process, **self-reflection** naturally occurs.

## Self-Discovery Through Pen Pals

### 1. Asking "Who Am I"

When introducing yourself to a pen pal friend, you think seriously.

> What defines me?
> What values do I consider important?
> What are my dreams and goals?
> What makes me happy?

**To explain to others, you must understand yourself.**

### 2. Organizing Thoughts

Thoughts floating in your head become **clear** when written down.

- Vague anxiety → becomes specific worries
- Mixed emotions → get separated one by one
- Complex situations → become organized

### 3. Gaining Different Perspectives

Your pen pal friend's reply gives you a **new perspective.**

> "I never thought of it that way!"

Things you took for granted look different through others' eyes. In this process, **stereotypes break** and thinking expands.

### 4. Recording Growth

Letters become **records of growth.**

Reading letters from a year ago:
- You see your concerns from that time
- You realize how much you've changed
- You see the direction ahead

## Letter Writing Tips for Self-Reflection

### Write Honestly

Don't try to show only your perfect side.

- Share stories of failure too
- Express worries and fears
- Admit when you don't know

**Sincerity creates deep connection and reflection.**

### Ask Questions

Include questions in your letters.

- "What do you think?"
- "Have you had similar experiences?"
- "What would you do in this situation?"

Their answers become **new thinking material.**

### Express Gratitude

Express gratitude for small things in daily life.

- A delicious lunch today
- A helpful colleague
- Nice weather

**Writing gratitude increases happiness.**

### Write About the Future

Write about dreams and goals.

- Yourself one year from now
- Things you want to achieve
- Places you want to visit

**Writing makes things more concrete and achievable.**

## What Pen Pals Teach Us

### Patience and Waiting

**Patience** learned while waiting for replies. A precious virtue in a world pursuing instant gratification.

### The Art of Listening

**Listening** learned while reading others' letters. Effort to truly understand others deepens relationships.

### The Importance of Expression

**Expression skills** learned while trying to convey your heart. That people don't know unless you speak, that feelings must be expressed to be conveyed.

### Respect for Differences

**Respecting diversity** learned while communicating with friends from different backgrounds. Difference is not wrong but richness.

## Pen Pals, A Gift to Yourself

Pen pals are more than making friends.

**It's a journey of understanding yourself,**
**expressing yourself,**
**and growing yourself.**

Write your first letter today. That letter goes to someone while **returning to yourself.**

## How to Start

1. Find a pen pal with similar interests on Lettie
2. Introduce yourself in your first letter
3. Ask yourself each time you write: "Do I really think this way?"
4. Find new perspectives in received letters
5. Reread old letters after time passes

**One letter can change your life.**

---

*Start your journey of meeting yourself on Lettie. Letters are windows to the world and mirrors reflecting yourself.*
        `
    },
    'how-to-find-a-pen-pal': {
        id: 'how-to-find-a-pen-pal',
        title: '펜팔 찾는 법: 2026년 완전 입문 가이드',
        titleEn: 'How to Find a Pen Pal in 2026: A Complete Beginner\'s Guide',
        description: '펜팔을 처음 시작하는 사람을 위한 안내. 어디서 찾고, 첫 편지에 무엇을 쓰고, 어떻게 오래 이어가는지.',
        descriptionEn: 'New to pen pals? Where to find one, what to write in your first letter, and how to keep a correspondence going past the third message.',
        date: '2026-07-31',
        updated: '2026-09-30',
        updatedEn: '2026-12-24',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['펜팔 찾기', '펜팔 시작하기', '펜팔 입문', '외국인 친구 사귀기'],
        keywordsEn: ['how to find a pen pal', 'find a pen pal online', 'pen pal for beginners', 'how to get a pen pal', 'international pen pal', 'first pen pal letter', 'how to make foreign friends'],
        content: `
# 펜팔 찾는 법: 2026년 완전 입문 가이드

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/how-to-find-a-pen-pal)에서 읽을 수 있습니다.

펜팔을 처음 시작하는 사람을 위한 안내. 어디서 찾고, 첫 편지에 무엇을 쓰고, 어떻게 오래 이어가는지.
`,
        contentEn: `
# How to Find a Pen Pal in 2026: A Complete Beginner's Guide

Most people who try pen pals quit within two weeks. Not because they can't find anyone — finding someone is easy now — but because the first three exchanges go nowhere and it starts to feel like homework.

This guide is about getting past that.

## Where to look

**Apps built for correspondence.** Slowly, InterPals, Lettie, HelloTalk. These are where most people start, and they're the fastest route to an actual reply. Each has a different bias: Slowly toward slow delivery, InterPals toward raw numbers, HelloTalk toward language practice, Lettie toward writing across languages.

**Postal organizations.** Global Penfriends and similar groups still coordinate physical mail. Slower, more committed, and you'll be sharing a mailing address — so read the safety section below before you do.

**Interest communities.** Subreddits, hobby forums, book clubs. The correspondence starts with something concrete in common, which solves the "what do we talk about" problem before it appears.

Don't sign up for all of them. One platform, one real attempt, is worth more than five profiles you never return to.

## What to put in your profile

Be specific enough to be answerable.

"I like music, movies, and travel" gives someone nothing to respond to. "I'm relearning piano at 29 and currently failing at a Chopin nocturne" gives them a door.

Three concrete details beat a paragraph of adjectives. Mention something you're currently doing, not just something you like.

## The first letter

This is where most correspondences die. A first letter that says "Hi! How are you? What are your hobbies?" gets a matching non-answer, and then neither of you has anything to build on.

A first letter that works usually does three things:

1. **Says where you are and what it's like right now.** Not a weather report — the specific texture of your day. The bus you take. What's outside the window.
2. **Offers one real thing about you.** Something you're working through, curious about, or bad at. Vulnerability in small doses invites the same in return.
3. **Asks one question you actually want answered.** One. Not a questionnaire.

Length: 200–400 words is plenty. A wall of text on day one puts pressure on the reply.

## Keeping it alive past week two

**Answer what they wrote.** Sounds obvious. Most people write their own update and ignore the letter they just received. Quote something they said. React to it.

**Don't match energy exactly.** If their letter is short because they're busy, a warm short reply keeps it going. Punishing them with silence ends it.

**Let gaps be normal.** A reply two weeks later isn't rejection. Say "no rush" and mean it — that single line saves more correspondences than any other.

**Go one layer deeper each time.** Weather → work → what you actually think about your work → what you want instead. If you're on the same layer at letter ten as letter two, it'll fade.

## Safety, briefly

This part is not optional.

- Don't share your full name, address, workplace, or school in early letters.
- Keep it on the platform until you have a reason to move off it. Platforms have reporting tools; your personal inbox doesn't.
- Be wary of anyone who moves fast — declarations of deep feeling within a few messages, or any request involving money. This is the single most common scam pattern in pen pal communities, and it looks like romance before it looks like fraud.
- Video call before you meet, if it ever gets that far.

Some apps build the delay in for you. On [Lettie](/en/penpal-app), for instance, each letter takes hours to arrive and a conversation takes turns: you write again once your letter has been answered, or send one more if three days pass with no reply (Lettie Plus skips the wait). That pace removes the awkwardness of saying no to an early request.

## What about the language barrier

You don't need fluent English to have a pen pal, and your pen pal doesn't need it either.

Some apps translate for you. On Lettie a translate button inside each letter covers 70+ languages (${FACTS.translateFreePerDay} translations a day free, no limit with Lettie Plus), and one tap switches a letter between the translation and the original — which is how a fair number of people end up learning some of their pen pal's language by accident. HelloTalk takes the opposite approach: native speakers correct your writing directly, which is better if practice is the actual goal.

If you're using a platform without translation, writing in short plain sentences does most of the work. Your pen pal is not grading you.

## Realistic expectations

You'll write to several people before one sticks. That's normal and not a reflection on you — timing, life circumstances, and plain chemistry decide most of it.

One correspondence that lasts a year is the goal. Not twenty that last a week.

Start with one letter today.

*On December 24, 2026 we corrected two lines about Lettie to match the app: the turn-taking rule (one more letter after three days without a reply) and the free translation limit (${FACTS.translateFreePerDay} a day).*
`
    },
    'writing-across-languages': {
        id: 'writing-across-languages',
        title: '언어가 다른 사람에게 편지 쓰는 법',
        titleEn: 'How to Write to Someone Who Doesn\'t Speak Your Language',
        description: '영어가 유창하지 않아도 펜팔은 가능합니다. 번역을 활용하는 법과 오해를 줄이는 글쓰기 요령.',
        descriptionEn: 'You don\'t need fluent English to have a pen pal abroad. How to use translation well, and how to write so meaning survives the trip.',
        date: '2026-07-31',
        updated: '2026-09-30',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['언어 장벽', '번역 펜팔', '영어 못해도 펜팔', '외국인과 소통'],
        keywordsEn: ['pen pal app with translation', 'write to someone who speaks another language', 'language barrier pen pal', 'penpal without speaking english', 'translated letters', 'learn a language through letters'],
        content: `
# 언어가 다른 사람에게 편지 쓰는 법

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/writing-across-languages)에서 읽을 수 있습니다.

영어가 유창하지 않아도 펜팔은 가능합니다. 번역을 활용하는 법과 오해를 줄이는 글쓰기 요령.
`,
        contentEn: `
# How to Write to Someone Who Doesn't Speak Your Language

The most common reason people give up on international pen pals isn't distance or time zones. It's the quiet assumption that they need good English first.

They don't. But writing across languages does take a slightly different approach than writing in your own.

## Write shorter sentences than feels natural

Machine translation handles simple structure well and complex structure badly. One idea per sentence survives the trip. Three clauses stacked with commas usually don't.

Compare:

> Although I had been planning to visit my grandmother in the countryside, which I do every summer since I was young, the trains were fully booked and I ended up staying home, which turned out fine.

versus:

> I usually visit my grandmother every summer. This year the trains were fully booked. I stayed home instead. It turned out fine.

The second one carries the same meaning and arrives intact in any language.

## Avoid what doesn't travel

**Idioms.** "It's raining cats and dogs" becomes nonsense or, worse, literal. Say it's raining hard.

**Sarcasm.** Tone is the first thing lost. If you write "great, another Monday," there's a real chance it lands as enthusiasm.

**Puns and wordplay.** They're built on one language's sounds. They can't cross.

**Heavy slang.** It ages fast and translates badly. Some slang is fine and even fun to explain — just don't build a whole paragraph on it.

## Keep culture-specific things, but explain them

This is the opposite of the advice above, and it matters more.

Don't flatten your letters into generic English. The specific things — a dish your mother makes, a holiday nobody outside your country celebrates, a word that has no equivalent — are the most interesting part of an international correspondence.

Just add one line of context:

> Yesterday was Chuseok, our harvest holiday. Families travel to their hometowns and the highways are jammed for ten hours. My grandmother made songpyeon — small rice cakes shaped like half-moons.

Now it's translatable *and* worth reading.

## Use translation as a tool, not a wall

Most people who write across languages do one of three things:

**Draft in your own language and translate.** Fastest, most natural. Your voice survives because you weren't fighting vocabulary while thinking. The risk is you never see what actually got sent.

**Write directly in their language.** Slower, more errors, and genuinely good practice. Your pen pal will almost certainly find the effort endearing rather than annoying.

**Send both.** Your original and the translation together. This is the most robust option — if the translation garbles something, the original is right there, and over months the person starts recognizing patterns in your language.

That last approach is why it matters that the original is always one tap away. On Lettie, every letter and reply translates across 70+ languages and you can switch between the translation and the original with one tap, so nothing gets hidden behind the machine.

## When something lands wrong

It will happen. A sentence arrives colder than you meant, or a joke reads as an insult.

Say so plainly:

> I think my last letter came out wrong. What I meant was…

Almost everyone in an international correspondence has been on both sides of this. Naming it directly resolves it faster than anything else, and it usually deepens the friendship rather than damaging it.

## What you gain

Writing across languages forces a kind of clarity you don't practice otherwise. You say what you mean, once, plainly, because you can't rely on tone to carry it.

People often notice their writing in their own language gets better too.

And the friendship itself tends to be sturdier than you'd expect. When two people keep writing despite the extra effort, both of them are choosing it deliberately every time.

Start with four short sentences. That's enough.
`
    },
    'korean-pen-pals': {
        id: 'korean-pen-pals',
        title: '한국인 펜팔 만드는 법: 외국인을 위한 안내',
        titleEn: 'How to Find a Korean Pen Pal (and Actually Keep the Conversation Going)',
        seoTitleEn: 'How to Find a Korean Pen Pal (and Keep Writing)',
        description: '한국 친구를 사귀고 싶은 외국인을 위한 안내. 어디서 만나고, 무엇을 이야기하고, 무엇을 조심해야 하는지.',
        descriptionEn: 'Want a pen pal in Korea? Where to find one, what actually makes a good first letter, and the cultural notes worth knowing.',
        date: '2026-07-31',
        updated: '2026-09-30',
        updatedEn: '2026-12-21',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '문화',
        categoryEn: 'Culture',
        image: '/brand-screen.png',
        author: 'Lettie',
        keywords: ['한국인 펜팔', '외국인 친구', '한국 문화 교류', '한국어 교환'],
        keywordsEn: ['korean pen pal', 'find korean friends online', 'korean language exchange', 'make friends in korea', 'korean pen pal app', 'learn korean with a pen pal', 'talk to koreans online'],
        content: `
# 한국인 펜팔 만드는 법: 외국인을 위한 안내

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/korean-pen-pals)에서 읽을 수 있습니다.

한국 친구를 사귀고 싶은 외국인을 위한 안내. 어디서 만나고, 무엇을 이야기하고, 무엇을 조심해야 하는지.
`,
        contentEn: `
# How to Find a Korean Pen Pal (and Actually Keep the Conversation Going)

Interest in Korea has outrun the number of people who know how to actually talk to Koreans. Plenty of guides tell you to "find a language partner." Fewer tell you why those conversations stall out after a week.

## Where Koreans actually are

**Pen pal apps with Korean user bases.** [Lettie](/en/penpal-app) was built in Korea, and Korea is one of its busiest countries: on the [Lettie letter map](/en/letter-map), people in South Korea sent or received ${mapLetters('KR')} of the ${LETTER_MAP.letters.toLocaleString('en-US')} person-to-person letters counted on ${enDate(LETTER_MAP.asOf)}, third after the United States (${mapLetters('US')}) and India (${mapLetters('IN')}). Letters translate across 70+ languages, so you can write in English and they can read it in Korean — useful, since many Korean users are more comfortable reading their own language even when their English is decent.

**HelloTalk.** Very popular in Korea for language exchange specifically. Expect corrections and study-shaped conversations.

**Language exchange communities.** Discord servers and university exchange programs. Higher effort to get into, but the people there have already committed.

What generally doesn't work: cold-messaging Korean users on Instagram or TikTok. It reads as a pickup attempt regardless of intent.

## What makes a good first letter to a Korean pen pal

**Don't open with K-pop or K-drama alone.** Not because it's a bad interest — it's often a genuine shared one — but because it's the opening every Korean user receives twenty times a week. It signals you're interested in Korea as a product, not in them as a person.

If you do love a group or a show, mention it as one detail among several, not the whole letter.

**Do ask about ordinary life.** What their commute is like. What they eat when they can't be bothered to cook. What they think about the thing everyone in Korea is currently arguing about. Ordinary questions get real answers.

**Be specific about yourself.** Koreans in pen pal apps are often there partly to practice English or learn about life elsewhere. Describing your actual daily routine — the boring parts included — is more useful and more interesting than a list of hobbies.

## Cultural notes that actually matter

**Age comes up early, and it isn't rude.** Korean has different speech levels depending on relative age, so asking someone's age is a practical question about how to address them, not a personal probe. If you're asked, it's not an insult.

**Names.** Family name comes first — in "Kim Minjun," Kim is the family name. Many Korean users will offer an English name to make things easier; using their Korean name if they've given it is usually appreciated.

**Modesty is default.** Compliments are often deflected rather than accepted. "No, no, I'm not good at it" isn't fishing — it's the standard response. Don't read it as low self-esteem.

**Indirect refusals.** "That might be a little difficult" often means no. Pressing after that reads as pushy.

**Reply speed varies wildly.** Korean work and study schedules are demanding. A slow reply is usually a calendar problem, not disinterest.

## The language question

You don't need Korean. Most Korean pen pal users have studied English for years and read it better than they speak it.

But learning even a little changes the tone of the correspondence. Not because they need it — because it signals the exchange goes both ways. Three phrases worth knowing:

- **안녕하세요** (annyeonghaseyo) — hello
- **감사합니다** (gamsahamnida) — thank you
- **잘 지내세요?** (jal jinaeseyo?) — how have you been?

If your app lets you switch between the original and the translation, you'll start absorbing patterns without studying. Seeing 감사합니다 turn into "thank you" fifty times does more than a flashcard deck.

## Keeping it going

The correspondences that last usually find one specific shared thread — cooking, a game, running, a book both of you are working through — rather than staying on "tell me about your country."

Country-level questions run out. A shared interest doesn't.

## One honest caution

Interest in Korea attracts a certain kind of message, and Korean users on these platforms get a lot of it. Approaching someone as a representative of their country — or as an opportunity to practice — tends to end quickly.

Approach them as a person who happens to live somewhere you're curious about. That's the whole difference.

Write four honest paragraphs about your actual life and ask one real question. That works far more often than anything clever.

*On December 21, 2026 we replaced an unsupported line about how many Lettie users are Korean with counts from the letter map, and reworded the translation tip to match how the app shows translations now: you switch between the original and the translation.*
`
    },
    'interpals-alternatives': {
        id: 'interpals-alternatives',
        title: 'InterPals 대안: 2026년 펜팔 사이트·앱 비교',
        titleEn: 'InterPals Alternatives: Where Else to Find Pen Pals in 2026',
        description: 'InterPals를 쓰다 지쳤다면. 대안이 될 만한 펜팔 서비스들을 실제 사용 관점에서 비교합니다.',
        descriptionEn: 'Tired of sifting through low-effort messages on InterPals? Here\'s where else people are finding pen pals in 2026, and what each place is actually good at.',
        date: '2026-08-01',
        updated: '2026-09-30',
        updatedEn: '2026-12-29',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-feed.png',
        author: 'Lettie',
        keywords: ['InterPals 대안', '펜팔 사이트', '펜팔 앱 비교'],
        keywordsEn: ['interpals alternatives', 'alternative to interpals', 'interpals replacement', 'pen pal sites like interpals', 'best pen pal websites', 'pen pal app 2026', 'safe pen pal site'],
        content: `
# InterPals 대안: 2026년 펜팔 사이트·앱 비교

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/interpals-alternatives)에서 읽을 수 있습니다.

InterPals를 쓰다 지쳤다면. 대안이 될 만한 펜팔 서비스들을 실제 사용 관점에서 비교합니다.
`,
        contentEn: `
# InterPals Alternatives: Where Else to Find Pen Pals in 2026

InterPals has been running since 1998, and that longevity is genuinely its biggest asset. Millions of profiles, every country you can name, filters for language and age. If you want a pen pal in Uruguay who's learning Japanese, InterPals probably has one.

The complaints are also consistent, and if you're reading this you've likely hit one of them:

- The inbox fills with two-word messages from people who didn't read your profile
- Moderation is thin, and a share of accounts are obvious scams
- The interface hasn't meaningfully changed in years

So where else can you go? Here's what each alternative is actually good at.

## If you want fewer, better messages

**Slowly.** Messages take real time to arrive based on physical distance. That delay filters out people who wanted a chat app, which is most of the problem on InterPals. What arrives tends to be considered.

**[Lettie](/en/penpal-app).** Full disclosure, this is ours. The relevant difference for someone leaving InterPals: every letter has a translate button covering 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus); the letter turns into your language in place, and one tap switches back to the original. Profiles are pixel characters instead of photos, so looks come last as you exchange letters.

There is no fixed number of letters before you swap contact details, but each letter takes ${FACTS.deliveryHours.min} to ${FACTS.deliveryHours.max} hours to arrive depending on distance, so a few exchanges already span days. You can report or block anyone at any time.

The tradeoff: a smaller pool. InterPals will beat us on finding someone in a specific small country tonight.

## If your goal is language practice

**HelloTalk.** Native speakers correct your writing inline. It's the most efficient tool here for deliberate practice, and the Korean, Japanese, and Chinese communities are large.

The tradeoff: conversations often stay in exchange mode — I fix yours, you fix mine — and thin out once the practice ends.

**Tandem.** Similar idea with more structure and stricter onboarding, which cuts down on low-effort accounts.

## If you want physical mail

**Global Penfriends** and **Postcrossing.** Postcrossing in particular is worth knowing: you send a postcard to a random member and receive one from someone else entirely. It isn't correspondence, but it's a low-commitment way to feel connected to strangers.

The tradeoff: you're sharing a mailing address. Decide how you feel about that first.

## If you want serendipity

**Bottled** throws your message into a virtual sea for someone to find. Charming, rarely leads to a sustained exchange.

## Honest summary

| What pushed you off InterPals | Where to look |
|---|---|
| Too many low-effort messages | Slowly, Tandem |
| Scam accounts and pressure to move to WhatsApp | Lettie (slow letters, character profiles, no photos up front) |
| Language barrier made it exhausting | Lettie, HelloTalk |
| Just want structured language practice | HelloTalk, Tandem |
| Want something tangible | Postcrossing, Global Penfriends |
| Dated interface | Any of the app-first options |

## One thing that isn't the platform's fault

Most pen pal correspondences die at message three regardless of where they started. The usual cause is that both people wrote a version of "hi, what are your hobbies?" and neither had anything to answer.

Whichever platform you move to, the first letter does most of the work. Write four honest paragraphs about your actual week, ask one question you genuinely want the answer to, and you'll outperform 90% of what lands in anyone's inbox.

*On December 29, 2026 we corrected the Lettie section to match the app: translation has a daily free limit, the letter switches to the translation in place instead of showing the original beside it, and the old five-letter rule for sharing contact details no longer exists. We also removed a description of Slowly's translation pricing that we could not confirm.*
`
    },
    'pen-pal-for-language-learning': {
        id: 'pen-pal-for-language-learning',
        title: '펜팔로 언어 배우기: 실제로 효과 있는 방법',
        titleEn: 'Using a Pen Pal to Learn a Language (What Actually Works)',
        description: '언어 교환 앱과 펜팔의 차이, 그리고 쓰기 연습이 회화보다 먼저인 이유.',
        descriptionEn: 'Language exchange apps, pen pals, and why writing is often the faster route to fluency than conversation practice.',
        date: '2026-08-01',
        updated: '2026-09-30',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['언어 교환', '펜팔 언어 학습', '외국어 쓰기 연습'],
        keywordsEn: ['pen pal for language learning', 'language exchange partner', 'learn a language by writing', 'hellotalk vs pen pal', 'language exchange app', 'practice writing in a foreign language', 'how to learn a language with a native speaker'],
        content: `
# 펜팔로 언어 배우기: 실제로 효과 있는 방법

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/pen-pal-for-language-learning)에서 읽을 수 있습니다.

언어 교환 앱과 펜팔의 차이, 그리고 쓰기 연습이 회화보다 먼저인 이유.
`,
        contentEn: `
# Using a Pen Pal to Learn a Language (What Actually Works)

Most language exchange advice points you toward conversation practice — find a native speaker, get on a call, talk. That works, but it skips something.

Writing is slower, and the slowness is the point. You have time to reach for the word you actually mean instead of the one you can retrieve in half a second. That reaching is where vocabulary moves from recognition into use.

## Why writing beats speaking early on

**You can look things up mid-sentence.** In conversation you route around what you don't know. In writing you can stop, find the right structure, and use it. Do that fifty times and it stops needing a lookup.

**You produce more language per session.** A 20-minute call in a language you're weak in might yield 200 words from you, most of them recycled. A 300-word letter is 300 words you constructed.

**You have a record.** Rereading your letters from three months ago is the clearest progress measure you'll get. Nobody records their calls.

**The anxiety is lower.** Silence in a call is uncomfortable. Silence while drafting is just thinking.

None of this argues against speaking. It argues for writing first, when speaking is still too expensive.

## Language exchange app or pen pal app?

They're different tools and the distinction matters.

**Language exchange apps (HelloTalk, Tandem)** exist for correction. Your partner marks your errors directly. Efficiency is high, and if your goal is measurable improvement in three months, start here.

The limitation is structural: the relationship is an exercise. Many exchanges fade once the study session ends, because there was never anything else holding it together.

**Pen pal apps (Slowly, InterPals, Lettie)** exist for the relationship. Language improvement is a side effect, and it happens more slowly — but it keeps happening, because you keep writing to someone you actually want to write to.

The strongest setup for most people is a pen pal correspondence for consistency, plus occasional deliberate practice elsewhere.

## Making a pen pal correspondence useful for learning

**Write in the target language even when it's bad.** Your errors are the syllabus. A letter full of them teaches you more than a perfect letter in your own language.

**Ask for correction explicitly, once.** Most pen pals won't correct you unless invited — they don't want to seem rude. One line settles it: "Please correct my mistakes, I'd rather learn than sound polished."

**Steal their phrasing.** When they say something in a way you wouldn't have, use it in your next letter. This is how you get idiomatic rather than merely correct.

**Keep a small list.** Not a full study system — just five expressions per letter that you want to reuse.

**Read the original next to the translation.** If your app shows both, this is the highest-value habit available. Seeing the source sentence beside its meaning, repeatedly, in a context you care about, builds pattern recognition that flashcards don't.

On Lettie you can switch between the translation and your pen pal's own words with one tap, across 70+ languages, so the original is never far away. That exposure adds up, but slowly — this isn't a substitute for a course if you need results by a deadline.

## A realistic timeline

- **Month 1:** Your letters are short and effortful. Normal.
- **Month 3:** You stop translating whole sentences in your head. Some phrases arrive directly.
- **Month 6:** You write a paragraph without a dictionary and it comes out mostly right.
- **Month 12:** You notice you've been reading their letters without consciously decoding.

That's slower than an intensive course and far more likely to still be happening at month twelve, because the motivation isn't discipline. It's that someone is waiting for your reply.

## Choosing a partner

Pick someone whose target language is yours and whose native language is what you're learning. The symmetry keeps it fair — otherwise one of you is doing a favor, and favors expire.

Then write about your actual life. "What did you eat today" produces more usable language than any textbook dialogue about booking a hotel.
`
    },
    'pen-pal-safety-guide': {
        id: 'pen-pal-safety-guide',
        title: '안전한 펜팔 가이드: 무엇을 조심해야 하나',
        titleEn: 'Pen Pal Safety: What to Watch For and What to Ignore',
        description: '온라인 펜팔에서 실제로 위험한 신호와, 과하게 걱정할 필요 없는 것들.',
        descriptionEn: 'The scam patterns that actually appear in pen pal communities, what to share and when, and which worries are overblown.',
        date: '2026-08-01',
        updatedEn: '2026-12-25',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/contact-exchange.png',
        author: 'Lettie',
        keywords: ['펜팔 안전', '온라인 사기', '개인정보 보호'],
        keywordsEn: ['pen pal safety', 'is penpalling safe', 'pen pal scams', 'online friendship safety', 'romance scam warning signs', 'safe pen pal app', 'protect personal information online'],
        content: `
# 안전한 펜팔 가이드: 무엇을 조심해야 하나

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/pen-pal-safety-guide)에서 읽을 수 있습니다.

온라인 펜팔에서 실제로 위험한 신호와, 과하게 걱정할 필요 없는 것들.
`,
        contentEn: `
# Pen Pal Safety: What to Watch For and What to Ignore

Writing to strangers is safer than most people assume and riskier in one specific way than they expect. Worth separating the two.

## The pattern that actually causes harm

Nearly every serious problem in pen pal communities follows the same shape, and it is not "stranger turns out to be dangerous in person." It's financial.

It looks like this:

1. **Unusually warm, unusually fast.** Deep affection within days. Long messages that feel intensely personal.
2. **A story that explains distance.** Working offshore, deployed, a doctor abroad. Something that makes meeting impossible and calls difficult.
3. **A crisis.** Medical emergency, customs fee, blocked bank account, a shipment held up.
4. **The ask.** Usually gift cards or crypto — payment methods that can't be reversed.

The tell isn't any single step. It's the **speed of intimacy relative to actual knowledge.** Someone who tells you they love you before knowing what you do for a living is running a script.

**Rule that covers almost all of it:** never send money, gift cards, or crypto to someone you've only known online. Not once, not a small amount, not as a loan. There is no version of this that ends well.

## What to share, and when

**First few letters:** first name, general region ("northern England," not your town), interests, work in broad terms. That's plenty for a real correspondence.

**Later:** city, more about your work, photos if you want.

**Only if it becomes a genuine friendship:** full name, contact details, social media.

**Not until you've met, if ever:** home address, workplace address, financial details, ID documents.

The mistake isn't sharing — it's sharing on someone else's timeline because saying no felt awkward.

Some apps handle this structurally. On Lettie each letter takes hours to arrive and a conversation takes turns: you write again once your letter has been answered, or send one more if three days pass with no reply (Lettie Plus skips the wait). That slower pace takes much of the pressure off early requests.

## Warning signs worth acting on

- **Pressure to leave the platform immediately.** Platforms have reporting and moderation. Personal messengers don't. Someone who insists on WhatsApp in message two is usually avoiding oversight.
- **Refusal to video call, ever, with escalating excuses.** One or two declines is normal — some people are private or self-conscious. A pattern of reasons is different.
- **Photos that look like stock or model shots.** Reverse image search takes ten seconds.
- **Inconsistencies in their story.** Ages, locations, and jobs that shift between letters.
- **Any mention of money.** Investment opportunities included — "crypto mentor" pitches are extremely common in these communities.

## Things people worry about more than they need to

**Being "catfished" about appearance.** Common, usually harmless, and less relevant in letter-based correspondence where you formed the impression on writing rather than photos.

**Someone finding you from your first name and country.** Extremely difficult without more specifics.

**Awkwardness of ending it.** You can simply stop replying. You owe a stranger nothing beyond basic courtesy, and "I don't think we're clicking, take care" is a complete sentence.

**Language mistakes offending someone.** Almost nobody in an international correspondence is graded on grammar. Errors read as effort.

## Practical habits

- Use a nickname or first name only, early on.
- Keep it on the platform until you have a reason not to.
- Reverse image search a profile photo if something feels off. Ten seconds.
- Video call before meeting in person, always.
- If you do meet: public place, someone knows where you are, your own transport.
- Report rather than just blocking. Blocking protects you; reporting protects the next person.

## For parents

If a teenager wants a pen pal, the useful conversation isn't "don't talk to strangers online." It's the money rule and the address rule, plus an agreement that they can show you anything that feels strange without getting in trouble for it. Fear of losing access is what keeps young people quiet about grooming.

Choose a platform with real moderation and reporting tools, and check its minimum age before signing up.

## The realistic picture

Most pen pal correspondences are exactly what they appear to be: someone in another country who also wanted to write letters. The precautions above cost you almost nothing and remove nearly all of the real risk.

*On December 25, 2026 we corrected two lines about Lettie to match the app: the turn-taking rule (one more letter after three days without a reply; Lettie Plus skips the wait) and an age line that did not match our FAQ.*

Don't send money. Don't share your address early. Everything else is manageable.
`
    },
    'what-to-write-to-a-pen-pal': {
        id: 'what-to-write-to-a-pen-pal',
        title: '펜팔에게 무엇을 쓸까: 소재 40가지',
        titleEn: 'What to Write to a Pen Pal: 40 Things That Actually Get a Reply',
        seoTitleEn: 'What to Write to a Pen Pal: 40 Ideas That Get Replies',
        description: '첫 편지부터 열 번째 편지까지, 실제로 답장을 부르는 소재들.',
        descriptionEn: 'Stuck on what to say? Concrete prompts for the first letter, the fifth, and the one where you\'ve run out of things to talk about.',
        date: '2026-08-01',
        updated: '2026-09-30',
        updatedEn: '2026-12-27',
        readTime: '9분',
        readTimeEn: '9 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-writing.png',
        author: 'Lettie',
        keywords: ['펜팔 소재', '편지 쓸 내용', '펜팔 질문'],
        keywordsEn: ['what to write to a pen pal', 'pen pal letter ideas', 'pen pal topics', 'questions to ask a pen pal', 'first pen pal letter', 'what to say to a pen pal', 'pen pal conversation starters'],
        content: `
# 펜팔에게 무엇을 쓸까: 소재 40가지

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/what-to-write-to-a-pen-pal)에서 읽을 수 있습니다.

첫 편지부터 열 번째 편지까지, 실제로 답장을 부르는 소재들.
`,
        contentEn: `
# What to Write to a Pen Pal: 40 Things That Actually Get a Reply

The blank page problem is real, and it kills more correspondences than anything else. Here's the thing nobody says: **the topic matters less than the specificity.**

"What's your favorite food?" gets you "pizza." Dead end.

"What did you eat for lunch today, and was it any good?" gets you a story about the place around the corner from their office where the owner always adds too much chili.

Same subject. Completely different letter.

## For the first letter

You need enough to answer, not a questionnaire. Pick two or three.

1. What your street looks like right now, out the window
2. How you got to work or class today — the actual route
3. Something you're bad at and keep doing anyway
4. The last thing that made you laugh out loud
5. What you were like at fifteen, versus now
6. A small thing in your home that has a story behind it
7. What you thought you'd be doing at this age
8. The most ordinary part of your week, described honestly

That last one is underrated. Ordinary life in another country is genuinely interesting to someone who doesn't live it.

## When you want to go deeper (letters 3–8)

9. Something you changed your mind about recently
10. A decision you're currently avoiding
11. What your family is like, and what you inherited from them
12. Something people misread about you
13. The thing you'd do if money weren't part of the equation
14. A friendship that ended and why
15. What you're afraid people will find out
16. A place you go when you need to think
17. Something you did that you're quietly proud of
18. What you believed strongly at twenty that you don't now

Don't fire these off in sequence. One per letter, woven into ordinary news, is the right dose.

## About their country and yours

19. What's the most misunderstood thing about where you live?
20. What's a normal weekday like there — actually, hour by hour?
21. What do people your age argue about right now?
22. What holiday means the most to you, and what do you actually do?
23. Is there a word in your language with no good translation?
24. What food do foreigners get wrong about your country?
25. What's taught in school there about my country?

That last one produces surprising conversations, in both directions.

## When you've run out of things to say

This happens around letter eight or nine and it's normal, not a sign the friendship is over.

26. Send a photo of something mundane and describe it
27. Ask them to recommend one song, and actually listen, then react in detail
28. Describe your day in strict chronological order, nothing skipped
29. Ask what they'd show you if you visited for 24 hours
30. Tell them about a dream you had
31. Ask what they were doing exactly one year ago
32. Pick a news story from their country and ask what people there actually think
33. Ask them to teach you five words worth knowing

## Prompts that reliably produce good letters

34. "What's something you've never told a friend in person but would write down?"
35. "What did you want to be when you were eight?"
36. "What's the last thing you bought that turned out to be worth it?"
37. "What do you do when you can't sleep?"
38. "What's a habit you picked up from someone else?"
39. "Which version of yourself would surprise the current one most?"
40. "What are you looking forward to that's small?"

## What not to do

**Don't send a list of questions.** Ten questions in one letter reads as an interview and produces one-line answers to each. One good question, answered thoroughly, is worth more.

**Don't only ask.** Answer your own question first. It shows what depth you're inviting, and it gives them something to react to.

**Don't apologize for length or delay.** "Sorry this is so long" makes them feel obliged to read carefully. "Sorry for the slow reply" makes slowness feel like a problem when it usually isn't.

**Don't skip what they wrote.** The single most common failure: writing your own update and not responding to theirs. Quote a line. React to it. That alone puts you ahead of most correspondents.

## If you're writing across languages

Keep sentences short and one idea each — machine translation preserves that structure and mangles long clause-stacks. Keep the culturally specific details, but add a line of context so they land.

If your pen pal can switch back to your original — on Lettie the translate button inside a letter covers 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus), and one tap returns to the original — you can be a bit more natural, since anything the machine garbles can still be checked against your own words.

## The actual rule

Write the letter you'd want to receive. Specific, a little unguarded, and clearly addressed to *them* rather than to anyone who might be reading.

That's the whole method. The forty prompts are just scaffolding until it's a habit.

*On December 27, 2026 we corrected how Lettie shows translations to match the app (the letter switches to the translation in place; one tap brings the original back) and added the free translation limit.*
`
    },
    'japanese-pen-pals': {
        id: 'japanese-pen-pals',
        title: '일본인 펜팔 만드는 법',
        titleEn: 'How to Find a Japanese Pen Pal (Without Being the Person They Ignore)',
        seoTitleEn: 'How to Find a Japanese Pen Pal Who Writes Back',
        description: '일본 친구를 사귀고 싶다면. 어디서 만나고, 무엇을 조심해야 하는지.',
        descriptionEn: 'Where Japanese users actually are, what makes a first letter get answered, and the cultural notes that matter in practice.',
        date: '2026-08-01',
        updated: '2026-09-30',
        updatedEn: '2026-12-29',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '문화',
        categoryEn: 'Culture',
        image: '/brand-screen.png',
        author: 'Lettie',
        keywords: ['일본인 펜팔', '일본 친구', '일본어 교환'],
        keywordsEn: ['japanese pen pal', 'find japanese friends online', 'japanese language exchange', 'make friends in japan', 'japanese pen pal app', 'learn japanese with a pen pal', 'talk to japanese people online'],
        content: `
# 일본인 펜팔 만드는 법

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/japanese-pen-pals)에서 읽을 수 있습니다.

일본 친구를 사귀고 싶다면. 어디서 만나고, 무엇을 조심해야 하는지.
`,
        contentEn: `
# How to Find a Japanese Pen Pal (Without Being the Person They Ignore)

Japan has one of the strongest letter-writing cultures still alive — 文通 (buntsū) has a long history, and seasonal greeting cards are a genuine institution. That's good news if you want a Japanese pen pal.

The bad news is that Japanese users on language and pen pal platforms receive a very high volume of near-identical first messages, and most go unanswered.

Here's how not to be one of them.

## Where Japanese users actually are

**HelloTalk and Tandem.** The largest Japanese presence for language exchange specifically. Expect corrections and study-shaped conversation.

**Pen pal apps.** Slowly and [Lettie](/en/penpal-app) both have Japanese users. If you don't speak Japanese and they don't speak much English, the translation matters — on Lettie every letter has a translate button covering 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus), and one tap switches back to the original, which removes the usual bottleneck where both people give up after two stilted exchanges.

**Interest communities.** Hobby forums, game communities, Discord servers around specific interests. Slower to break into, but the people there already share something with you.

What doesn't work: cold-messaging on Instagram or X. It reads as a pickup attempt no matter how it's phrased.

## What makes a first letter get answered

**Don't lead with anime, manga, or "I love Japan."** These aren't bad interests — they're just the opening in the overwhelming majority of messages Japanese users receive. It signals interest in Japan as a concept rather than in them as a person.

If anime is genuinely your thing, mention one specific work and something specific you thought about it, as one detail among several.

**Do write about your ordinary life.** What your commute is like. What you cooked badly this week. What's annoying about your job. Japanese users on these platforms are often curious about daily life elsewhere, and ordinary detail is more interesting than enthusiasm about their country.

**Do ask something answerable.** "What's Japan like?" is unanswerable. "What's the food at your office cafeteria like?" gets a real answer.

## Cultural notes that matter in practice

**Indirect refusal is standard.** ちょっと難しいです ("that's a little difficult") usually means no. Pressing after it reads as not listening.

**Modesty is the default register.** Compliments get deflected — いえいえ, そんなことないです. It isn't low confidence, it's the expected response. Don't push back hard.

**Names.** Family name comes first. Adding さん to someone's name is the safe default; dropping it too early can feel abrupt.

**Reply speed varies a lot.** Japanese work hours are long. A three-week gap is usually a schedule, not a verdict.

**Directness lands differently.** Blunt questions about salary, relationships, or politics early on tend to close things down rather than open them.

## The language question

You don't need Japanese. Many Japanese users are on these platforms partly to practice English and read it better than they speak it.

But even a little goes a long way, because it signals the exchange runs both directions:

- **はじめまして** (hajimemashite) — nice to meet you, for a first letter
- **ありがとうございます** (arigatō gozaimasu) — thank you
- **よろしくお願いします** (yoroshiku onegaishimasu) — hard to translate; roughly "I look forward to this." Ends a first letter well.

Writing your letter in English and letting it translate is completely normal. If you switch back to the Japanese original after reading the translation of their letters, you'll also start absorbing patterns — seeing よろしくお願いします in context fifty times teaches you more than a definition does.

## Seasonal letters are a real thing

If the correspondence lasts, this is worth knowing. Japanese letter culture has strong seasonal conventions — 年賀状 (New Year cards) and 暑中見舞い (midsummer greetings) especially.

You don't have to follow the formal templates. But sending a short New Year note, or simply mentioning the season in your opening line, reads as genuine attentiveness rather than performance.

## One honest caution

Interest in Japan attracts a certain kind of approach, and Japanese users on these platforms have seen all of it. The people who get long-term correspondences are the ones who write like they're talking to a person who happens to live in Japan — not to Japan itself.

Write four honest paragraphs about your actual week. Ask one real question. That's more effective than anything clever.

*On December 29, 2026 we corrected how Lettie shows translations to match the app (the letter switches to the translation in place; it no longer shows the original beside it) and added the free translation limit.*
`
    },
    'apps-to-make-friends-online': {
        id: 'apps-to-make-friends-online',
        title: '온라인에서 친구 사귀는 앱 (2026)',
        titleEn: 'Apps to Make Friends Online in 2026 (Not Dating Apps)',
        description: '연애 목적이 아닌, 진짜 친구를 찾는 앱들을 비교합니다.',
        descriptionEn: 'You want friends, not dates. Here\'s what each of the main options is actually built for, and which one fits how you want to talk.',
        date: '2026-08-01',
        updated: '2026-09-30',
        updatedEn: '2026-12-27',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/letter-feed.png',
        author: 'Lettie',
        keywords: ['온라인 친구', '친구 사귀는 앱', '외국인 친구 앱'],
        keywordsEn: ['apps to make friends online', 'best apps to make friends', 'make friends online 2026', 'friendship app not dating', 'apps to meet people worldwide', 'online friends app', 'how to make friends as an adult'],
        content: `
# 온라인에서 친구 사귀는 앱 (2026)

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/apps-to-make-friends-online)에서 읽을 수 있습니다.

연애 목적이 아닌, 진짜 친구를 찾는 앱들을 비교합니다.
`,
        contentEn: `
# Apps to Make Friends Online in 2026 (Not Dating Apps)

Making friends as an adult is structurally hard. School and university handed you repeated unplanned contact with the same people, which is the actual mechanism friendships form through. Work sometimes replicates it. Once neither applies, you have to manufacture it.

Apps can help, but most "friendship" apps are dating apps with the romance filed off. Here's what each option is genuinely built for.

## If you want to talk in depth, slowly

**Pen pal apps** — Slowly, [Lettie](/en/penpal-app), InterPals.

These optimize for length and thought rather than immediacy. You write something substantial, they reply when they can. It suits people who express themselves better in writing than in conversation, and people whose schedules make live chat impractical.

Slowly adds delivery delay based on real distance. Lettie puts a translate button inside each letter that covers 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus): the letter turns into your language in place, and one tap switches back to the original. That matters if you want friends outside your language: of ${LETTER_LANGS.cross.n.toLocaleString('en-US')} Lettie letters between people in different countries, only ${LETTER_LANGS.cross.theirs}% were written in the recipient's language (${enDate(LETTER_LANGS.asOf)}, [what language pen pals write in](/en/blog/what-language-do-pen-pals-write-in)). InterPals has the largest pool but the least moderation.

**Not for you if** you want someone to talk to tonight.

## If you want live conversation

**Discord.** Still the most reliable place to find people through a shared interest. The key is joining a server about something specific you actually do, not a generic "make friends" server — those are mostly people waiting to be approached.

**Bumble BFF.** Local, profile-based, works in cities. Success rate depends heavily on population density.

**Not for you if** you find the pace of live chat draining.

## If your goal is language practice

**HelloTalk, Tandem.** Structured around correction and exchange. Friendship happens sometimes, but the scaffolding is study.

## If you want something physical

**Postcrossing.** You send a postcard to a randomly assigned member and receive one from someone else. Not correspondence — but a surprisingly warm low-commitment ritual.

## What actually determines whether it works

The app matters less than three habits.

**Be specific about yourself.** Every generic profile competes with every other generic profile. "I like music and travel" is invisible. "I'm relearning piano at 29 and losing to a Chopin nocturne" is a conversation.

**Answer what they said.** The most common failure across every platform is people writing their own update and ignoring what they just received. Quote a line. React to it.

**Let it be slow.** Adult friendships form over months of low-intensity contact, not in one great conversation. Expecting instant closeness is how people conclude the apps don't work.

## A realistic comparison

| What you want | Where to look |
|---|---|
| Long, thoughtful exchanges | Slowly, Lettie |
| Friends outside your language | Lettie, HelloTalk |
| Live conversation about a shared hobby | Discord |
| Someone to meet in person locally | Bumble BFF |
| Deliberate language practice | HelloTalk, Tandem |
| Low commitment, something in the mail | Postcrossing |

## The uncomfortable part

Most people download three apps, send a handful of low-effort messages, get low-effort replies, and conclude that online friendship doesn't work.

What actually works is picking one, writing one genuinely thoughtful first message, and then — the hard part — replying consistently for two months to someone you don't yet feel close to. Closeness is the output of that process, not the entry requirement.

That's not an app feature. But choosing an app whose format matches how you naturally communicate makes the two months much more likely to happen.

*On December 27, 2026 we corrected how Lettie shows translations to match the app (the letter switches to the translation in place; it no longer shows the original beside it), added the free translation limit, and added one figure from Lettie letters.*
`
    },
    'keep-a-pen-pal-conversation-going': {
        id: 'keep-a-pen-pal-conversation-going',
        title: '펜팔 대화가 끊기지 않게 하는 법',
        titleEn: 'How to Keep a Pen Pal Conversation Going Past the Third Letter',
        seoTitleEn: 'How to Keep a Pen Pal Conversation Going',
        description: '대부분의 펜팔은 세 번째 편지에서 끝납니다. 왜 그런지, 어떻게 넘기는지.',
        descriptionEn: 'Most pen pal exchanges die around letter three. Here\'s the specific reason, and what to do differently.',
        date: '2026-08-01',
        updated: '2026-09-30',
        updatedEn: '2026-12-27',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/conversation-detail.png',
        author: 'Lettie',
        keywords: ['펜팔 대화', '편지 이어가기', '펜팔 유지'],
        keywordsEn: ['keep a pen pal conversation going', 'pen pal stopped replying', 'how to reply to a pen pal', 'pen pal running out of things to say', 'long term pen pal', 'maintain online friendship'],
        content: `
# 펜팔 대화가 끊기지 않게 하는 법

이 글은 영어권 검색 유입을 위해 영어로 작성되었습니다.
전문은 [English version](/en/blog/keep-a-pen-pal-conversation-going)에서 읽을 수 있습니다.

대부분의 펜팔은 세 번째 편지에서 끝납니다. 왜 그런지, 어떻게 넘기는지.
`,
        contentEn: `
# How to Keep a Pen Pal Conversation Going Past the Third Letter

There's a specific place where pen pal correspondences die, and it's remarkably consistent: **letter three**.

Letter one is introductions. Letter two is the reciprocal introduction. Letter three is where you have to find an actual reason to keep writing — and if both people are still exchanging biographical facts, there isn't one.

## Why letter three is the wall

The first two letters run on novelty. Where you live, what you do, what you like. That material is finite.

By letter three you've covered the basics and neither person has established what the correspondence is *about*. So it becomes an obligation with no subject, and one of you quietly stops.

The fix isn't more interesting facts. It's changing what kind of thing you're exchanging.

## Move from facts to thinking

Facts: "I work as a nurse. I've been doing it six years."

Thinking: "I've been a nurse six years and I still can't tell whether I'm good at it or just used to it. Last week something happened that made me wonder if I should have stopped at three."

The second one invites a real response. It also gives them permission to be less polished, which is what most people are waiting for.

You don't need to be dramatic. Uncertainty about ordinary things works fine — a decision you're avoiding, an opinion you've changed, something you're bad at.

## Actually respond to their letter

This is the single most common failure, and it's invisible to the person doing it.

Most people write their own update and treat the received letter as a prompt rather than something to answer. The other person notices. It feels like talking into a room where nobody looks up.

Concretely:
- Quote a line from their letter and react to it
- Ask a follow-up about something they mentioned in passing
- Reference something from two letters ago — this signals you're keeping track of them as a person

That last one carries disproportionate weight.

## Find the thread

Correspondences that last usually settle on something specific that belongs to the two of you. Cooking. A game. Running. A book you're both slowly working through. The city one of you is thinking of moving to.

"Tell me about your country" runs out. A shared thread doesn't, because it generates new material by itself.

You don't have to plan this. Just notice when something gets an unusually alive response from both sides, and go back to it.

## Handle the gaps correctly

Someone takes three weeks to reply. Two things people do wrong here:

**Punishing them with silence.** Waiting three weeks back to make a point ends the correspondence quietly.

**Apologizing excessively.** "I'm so sorry for the delay, I've been terrible" makes slowness a moral failure and raises the stakes for both of you.

The line that saves more correspondences than any other is some version of: *"No rush — reply whenever it suits you."* And then meaning it.

Letters aren't messages. A two-week gap is normal and should feel normal.

## Match depth, roughly

If they wrote three paragraphs and you send three lines, they'll calibrate down next time. If they wrote three lines because they're overwhelmed and you send two pages, that's pressure.

Roughly matching what they gave you keeps it comfortable. Slightly exceeding it, occasionally, is how depth increases without either person deciding to.

## When it's genuinely fading

Sometimes it's just over, and that's not a failure. Timing, life, chemistry.

One honest line is better than trailing off: *"I've loved these letters — life's swallowed me lately, but I'll write properly when it settles."* Many correspondences restart from exactly that message months later.

And if someone stops replying to you, don't over-read it. People get busy, apps get deleted, life happens. It's rarely about the last letter you sent.

## If language is part of the friction

Writing across languages adds effort to every exchange, which makes the letter-three wall arrive faster.

Short sentences, one idea each, survive translation intact. Long clause-stacked ones don't. And if your app lets the reader switch back to the original — on Lettie the translate button inside a letter covers 70+ languages (${FACTS.translateFreePerDay} free translations a day, unlimited with Lettie Plus), and one tap returns to the original — misfires can be checked instead of silently changing your meaning, which prevents the slow accumulation of small misunderstandings that ends a lot of cross-language friendships.

## The short version

Say something uncertain. Answer what they wrote. Find the thread. Let gaps be normal.

Get past letter three and the correspondence usually finds its own momentum.

*On December 27, 2026 we corrected how Lettie shows translations to match the app (the letter switches to the translation in place; one tap brings the original back) and added the free translation limit.*
`
    },
    'lettie-vs-slowly': {
        id: 'lettie-vs-slowly',
        title: 'Lettie vs Slowly — 느린 편지 앱 두 개, 무엇이 다른가',
        titleEn: 'Lettie vs Slowly: two slow-letter apps, one real difference',
        description: 'Slowly와 Lettie는 둘 다 편지가 거리만큼 걸려 도착하는 앱입니다. 목적, 첫 편지를 만나는 방식, 번역, 프로필, 매칭 — 다섯 가지 축으로 솔직하게 비교했습니다.',
        descriptionEn: 'Slowly and Lettie both deliver letters by distance. We compare them on purpose, first letters, translation, profiles and matching, and who each one suits.',
        date: '2026-09-20',
        updated: '2026-12-18',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '비교',
        categoryEn: 'Comparison',
        image: '/v2/key-ko-s1.png',
        author: 'Lettie',
        keywords: ['Slowly', '슬로울리', 'Slowly 대안', 'Slowly 비슷한 앱', '느린 편지 앱', '펜팔 앱 비교', '편지 펜팔 앱', 'Lettie', '레티', '편지 번역 앱', '지구본 편지'],
        keywordsEn: ['Slowly app', 'Slowly alternative', 'apps like Slowly', 'Slowly vs Lettie', 'slow letter app', 'pen pal app comparison', 'letter pen pal app', 'pen pal app with translation'],
        faq: [
            { q: 'Lettie와 Slowly의 가장 큰 차이는 무엇인가요?', a: `첫 편지를 시작하는 방식입니다. Slowly는 관심사 매칭과 공개 편지로 상대를 찾고, Lettie는 남이 하늘에 띄운 편지를 발견에서 주워 답장하는 데서 시작합니다. 여기에 앱 안 번역(70개 넘는 언어, 하루 ${FACTS.translateFreePerDay}번 무료·Plus 무제한), 사진이나 글로 그려 주는 픽셀 캐릭터, 하루 몇 장의 소개 카드가 더해집니다.` },
            { q: 'Lettie에도 Slowly처럼 편지가 거리만큼 걸려 도착하나요?', a: '네. 두 나라 사이 거리로 구간을 정해 최소 1시간, 최대 24시간이 걸립니다. 서울에서 도쿄는 3~6시간, 뉴욕은 12~24시간입니다.' },
            { q: 'Lettie의 번역은 유료인가요?', a: `하루 ${FACTS.translateFreePerDay}번까지 무료이고, Lettie Plus(선택 구독)는 제한이 없습니다. 편지 안의 번역 버튼으로 70개 넘는 언어를 번역하며, 그 자리에서 번역으로 바뀌고 버튼 하나로 원문과 오갑니다.` },
            { q: 'Slowly에서 Lettie로 옮기면 무엇이 달라지나요?', a: '첫 편지를 매칭 카드로 받는 대신, 발견 탭에서 남이 하늘에 띄운 편지를 주워 읽고 답장할 수 있습니다. 프로필은 사진 대신 16종의 픽셀 캐릭터로 시작합니다.' },
        ],
        faqEn: [
            { q: 'What is the biggest difference between Lettie and Slowly?', a: `How the first letter starts. Slowly finds you a pen pal through interest matching and open letters; Lettie starts with picking up a letter a stranger released into the sky (Discover) and replying. On top of that: in-app translation in 70+ languages (${FACTS.translateFreePerDay} a day free, unlimited with Plus), a pixel character drawn from your description, and a few introduction cards a day. Photo-free character profiles and turn-taking letters.` },
            { q: 'Do letters in Lettie take time to arrive like in Slowly?', a: 'Yes. Delivery time comes from the distance between the two countries: at least 1 hour, at most 24 hours. Seoul to Tokyo takes 3–6 hours; Seoul to New York 12–24 hours.' },
            { q: 'Is translation in Lettie paid?', a: `Up to ${FACTS.translateFreePerDay} translations a day are free; Lettie Plus, an optional subscription, has no limit. A translate button inside each letter covers 70+ languages; the letter turns into your language in place and switches back to the original with one tap.` },
            { q: 'What changes if I move from Slowly to Lettie?', a: 'Instead of only receiving match cards, you can pick up letters strangers released into the sky in the Discover tab and reply. Profiles start as one of sixteen pixel characters instead of a photo.' },
        ],
        content: `
# Lettie vs Slowly — 느린 편지 앱 두 개, 무엇이 다른가

먼저 밝혀 둡니다. **Lettie는 저희가 만든 앱입니다.** 그래서 이 글은 "우리가 더 낫다"가 아니라 "어디가 갈라지느냐"를 씁니다. Slowly는 2017년부터 느린 편지라는 장르를 사실상 만들어 온 앱이고, 저희도 그 앱을 좋아합니다. 편지 펜팔만 원한다면 Slowly는 여전히 좋은 선택입니다.

## 같은 점부터

- **편지는 거리만큼 시간이 걸려 도착합니다.** 서울에서 리스본까지 하루쯤, 도쿄까지는 몇 시간. 두 앱 다 이 지연을 "기능"으로 씁니다. 즉시 답이 오지 않으니 사람들이 다르게 씁니다 — 더 길게, 더 천천히.
- **우표를 모읍니다.** 나라별·기념 우표를 편지에 붙이고 수집하는 재미가 둘 다 있습니다.
- **얼굴 사진으로 시작하지 않습니다.** Slowly는 아바타, Lettie는 픽셀 캐릭터.

여기까지 보면 비슷해 보입니다. 실제로 갈라지는 건 아래 다섯 가지입니다.

## 1. 시작 방식 — 내가 찾아 나서기 vs 편지가 찾아오기

Slowly는 처음부터 끝까지 **펜팔** 앱입니다. 관심사 매칭과 공개 편지로 취미가 맞는 사람을 직접 찾아 오래 편지를 주고받습니다.

Lettie도 **펜팔 앱**입니다. 다른 점은 첫 편지를 남이 띄운 편지를 주워서 시작한다는 것, 번역이 앱 안에 있다는 것(하루 ${FACTS.translateFreePerDay}번 무료), 그리고 하루 몇 장의 소개 카드가 온다는 것입니다. 스와이프와 점수는 없습니다. 검색해서 상대를 고르기보다 편지 한 통을 읽고 마음이 움직이면 답장하는 쪽을 원하는 사람을 위한 자리입니다.

## 2. 첫 편지를 어떻게 만나나 — 매칭 vs 발견

Slowly에서는 관심사·언어·지역으로 상대를 찾거나 자동 매칭으로 소개받고, 공개 편지(Open Letters)를 쓸 수도 있습니다.

Lettie의 첫 편지는 대부분 **발견**에서 시작합니다. 누구에게랄 것 없이 띄운 편지들이 봉투로 떠 있고, 하루 한 번 새 봉투 세 장이 다가옵니다. 마음에 드는 봉투를 열어 읽고 답장하면 그때부터 둘만의 대화가 됩니다. 프로필을 보고 고르는 게 아니라 **글을 읽고 고른다**는 점이 다릅니다.

## 3. 번역 — 언어의 벽을 어디서 넘느냐

Lettie는 편지를 열면 **번역 버튼이 앱 안에 있고, 70개 넘는 언어**를 한 번에 번역해 그 자리에서 보여 주고, 버튼 하나로 원문과 오갑니다. 무료 사용자는 하루 ${FACTS.translateFreePerDay}번, Lettie Plus는 제한 없이 씁니다. 상대는 자기 말로 쓰고 나는 내 말로 읽는 것이 기본 경험입니다.

Slowly가 편지 번역을 어떻게 하는지는 공개된 정보로 확인하지 못해 이 비교에서 뺐습니다. 같은 언어권 펜팔이라면 번역은 문제가 되지 않습니다. "언어가 달라도 상관없이" 사람을 만나고 싶다면 두 앱에서 편지 한 통씩 번역해 보고 고르세요.

## 4. 프로필 — 아바타 조합 vs 글로 그리는 캐릭터

Slowly의 아바타는 부품을 조합해 만듭니다. Lettie는 기본 픽셀 캐릭터 16종을 무료로 쓰고, **사진 한 장이나 생김새 몇 줄로 같은 그림체의 나만의 캐릭터를 그려 줍니다**(사진은 그리는 데만 쓰고 저장하지 않음). 상대에게 보이는 프로필에 사진은 없습니다.

## 5. 매칭 — 검색·자동 매칭 vs 하루 몇 장

Slowly는 펜팔 검색과 자동 매칭으로 상대를 찾습니다. Lettie는 하루 몇 장의 소개 카드가 오고, 마음에 들면 편지를 씁니다. 무한 스와이프가 아니라 **하루치**라서, 고르는 데 쓰는 시간보다 쓰는 데 쓰는 시간이 깁니다.

## 표로 정리하면

| | Lettie | Slowly |
|---|---|---|
| 시작 방식 | 편지가 찾아온다 (발견·소개 카드) | 직접 찾는다 (관심사 매칭·공개 편지) |
| 첫 편지 | 남이 띄운 편지를 골라 줍는다 | 관심사 매칭·공개 편지 |
| 배달 | 실제 거리 기준 1~24시간 | 실제 거리 기준 |
| 번역 | 앱 안에서 한 번에, 70개 넘는 언어, 하루 ${FACTS.translateFreePerDay}번 무료(Plus 무제한) | 공개 정보로 확인하지 못함 |
| 프로필 | 픽셀 캐릭터, 사진이나 글로 내 캐릭터 | 아바타 조합 |
| 소개 | 하루 몇 장의 소개 카드 | 없음 (펜팔 검색) |
| 우표 | 나라별 우표 + 뽑을 때마다 새로 그리는 우표 + 우표 가게 103개 나라 | 나라별·기념 우표 |
| 가격 | 무료, Plus 구독·젬 | 무료, 코인 |

## 그래서 누구에게 무엇이 맞나

- **취미가 맞는 펜팔과 오래 편지를 주고받고 싶다** → Slowly. 사용자 층이 두텁고, 8년 된 커뮤니티가 있습니다.
- **언어가 달라도 상관없이, 글로 사람을 고르고 싶다** → Lettie. 번역이 기본이고, 발견에서 편지를 읽고 고릅니다.
- **얼굴보다 글로 사람을 알고 싶다** → Lettie. 캐릭터로 시작하고 편지가 먼저입니다.
- **아무 기대 없이 세상 사람 이야기를 읽고 싶다** → 둘 다 좋습니다. Lettie의 발견은 무료로도 하루 여러 통을 엽니다.

## 한 가지 솔직한 단점

Lettie는 Slowly보다 작습니다. 특정 나라의 특정 취미를 가진 사람을 오늘 밤 당장 찾는 일은 Slowly가 낫습니다. 저희가 가진 건 번역과 발견, 그리고 편지가 지구본 위를 실제로 날아가는 그림입니다. 그게 필요하다면 한 통 띄워 보세요. 내일 아침 누군가 읽습니다.

*비교는 2026년 9월 기준 공개된 정보를 바탕으로 했습니다. 12월 18일에 Lettie 번역의 무료 범위(하루 ${FACTS.translateFreePerDay}번)를 바로잡고, 근거를 확인하지 못한 Slowly 번역 설명을 뺐습니다. Slowly의 기능이 바뀌었다면 알려 주세요 — 고치겠습니다.*
`,
        contentEn: `
# Lettie vs Slowly: two slow-letter apps, one real difference

Full disclosure first: **Lettie is ours.** So this isn't "we're better" — it's "where do they split." Slowly has more or less defined the slow-letter genre since 2017, and we like it. If all you want is a pen pal, Slowly is still a fine choice.

## What's the same

- **Letters take as long as the distance.** Seoul to Lisbon is about a day; to Tokyo, a few hours. Both apps treat that delay as the feature. Nobody replies instantly, so people write differently — longer, slower.
- **You collect stamps.** Country and seasonal stamps, stuck to letters and kept in an album, in both.
- **You don't start with a face.** Slowly uses avatars; Lettie uses pixel characters.

From here they diverge on five things.

## 1. How it starts — you search vs letters come to you

Slowly is a **pen-pal** app end to end. The goal is a long correspondence with someone who shares your interests, found through interest matching and open letters.

Lettie is a pen-pal app too. What differs is how it starts: you pick up a letter a stranger released into the sky and reply, translation is built into the app (${FACTS.translateFreePerDay} a day free), and a few introduction cards arrive each day. No swiping, no scores. It's for people who would rather read one letter and answer it than search a directory for someone to write to.

## 2. How you meet your first letter — matching vs Discover

In Slowly you search by interests, languages and region, get auto-matched, or write Open Letters.

Most first letters on Lettie start in **Discover.** Letters released to no one in particular float by as envelopes; three new ones drift close once a day. Open one you like, read it, reply — and it becomes a conversation for two. You pick by **what someone wrote**, not by their profile.

## 3. Translation — where you cross the language line

On Lettie the **translate button is inside the letter and covers 70+ languages:** the letter turns into your language in place, and one tap switches back to the original. Free users get ${FACTS.translateFreePerDay} translations a day; Lettie Plus has no limit. The default experience is: they write in their language, you read in yours.

We couldn't confirm from public information how Slowly handles letter translation, so we've left it out of this comparison. It's a non-issue if your pen pal shares your language. If you want to meet people regardless of language, translate one letter in each app before you choose.

## 4. Profiles — avatar builder vs a character drawn from words

Slowly's avatars are assembled from parts. Lettie gives you sixteen pixel characters for free and **draws your own in the same style from a selfie or a few words about how you look** (the photo is used only for the drawing and isn't stored). No photo appears on the profile other people see.

## 5. Matching — search and auto-match vs a few a day

Slowly finds pen pals through search and matching. Lettie sends a few introduction cards a day; if you like one, you write. It's a daily handful rather than an endless swipe, so you spend more time writing than choosing.

## Side by side

| | Lettie | Slowly |
|---|---|---|
| How it starts | Letters come to you (Discover, introduction cards) | You search (interest matching, open letters) |
| First letter | Pick up letters strangers released | Interest matching · open letters |
| Delivery | 1–24 h by real distance | By real distance |
| Translation | In-app, one tap, 70+ languages; ${FACTS.translateFreePerDay} a day free (unlimited with Plus) | Not confirmed from public information |
| Profile | Pixel character; yours drawn from a photo or words | Avatar builder |
| Introductions | A few introduction cards a day | None (pen-pal search) |
| Stamps | Country stamps + stamps painted fresh for each draw + a 103-country stamp shop | Country & seasonal stamps |
| Price | Free; Plus subscription & gems | Free; coins |

## So who should use what

- **You want a long correspondence with someone who shares your hobbies** → Slowly. Bigger user base, an eight-year-old community.
- **You want to meet people regardless of language, chosen by what they wrote** → Lettie. Translation is the default; Discover lets you read before you choose.
- **You'd rather know someone by their words than their face** → Lettie. Characters first, letters first.
- **You just want to read what people around the world are thinking** → Either. Lettie's Discover opens several letters a day for free.

## One honest downside

Lettie is smaller than Slowly. If you need to find someone in a specific small country with a specific hobby tonight, Slowly wins. What we have is translation, Discover, and a letter that really flies across a globe. If that's what you're after, release one tonight. Someone reads it tomorrow morning.

*Based on public information as of September 2026. On December 18 we corrected Lettie's free translation limit (${FACTS.translateFreePerDay} a day) and removed a claim about Slowly's translation we couldn't confirm. If Slowly has changed, tell us and we'll fix it.*
`,
    },
    'slowly-alternatives-2026': {
        id: 'slowly-alternatives-2026',
        title: 'Slowly 대안 앱 5가지 비교 (2026) — 느린 편지, 펜팔, 언어 교환',
        titleEn: '5 Slowly alternatives compared (2026): slow letters, pen pals, language exchange',
        seoTitle: 'Slowly 대안 앱 5가지 비교 (2026)',
        seoTitleEn: '5 Slowly Alternatives Compared (2026)',
        description: 'Slowly가 아쉬웠던 이유별로 고른 대안 5가지. Lettie, InterPals, HelloTalk, Tandem, Penpal World를 목적·번역·안전·비용 축으로 비교합니다.',
        descriptionEn: 'Apps like Slowly in 2026: Lettie, InterPals, HelloTalk, Tandem and Penpal World, compared on purpose, translation, safety and cost.',
        date: '2026-09-21',
        updated: '2026-12-31',
        readTime: '9분',
        readTimeEn: '9 min',
        category: '비교',
        categoryEn: 'Comparison',
        image: '/v2/key-ko-s2.png',
        author: 'Lettie',
        keywords: ['Slowly 대안', 'Slowly 비슷한 앱', '슬로울리 대안', '펜팔 앱 추천', '느린 편지 앱', '언어 교환 앱', 'InterPals', 'HelloTalk', 'Tandem', 'Lettie'],
        keywordsEn: ['Slowly alternatives', 'apps like Slowly', 'Slowly app alternative 2026', 'best pen pal apps', 'slow letter apps', 'language exchange apps', 'InterPals alternative', 'HelloTalk vs Tandem'],
        faq: [
            { q: 'Slowly와 가장 비슷한 앱은 무엇인가요?', a: '편지가 거리만큼 걸려 도착한다는 핵심이 같은 앱은 Lettie입니다(이 글을 쓴 팀의 앱이고, 아직 사람이 적습니다). 언어 교환이 목적이면 HelloTalk·Tandem, 이메일 펜팔이면 InterPals가 가깝습니다.' },
            { q: 'Slowly 대안 앱들은 무료인가요?', a: '이 글의 다섯 앱 모두 무료로 시작할 수 있습니다. 차이는 유료 항목입니다. Lettie는 편지 번역(하루 3번)과 기념일·여권 우표가 무료이고 우표 뽑기·나라 우표·내 캐릭터 그리기·Lettie Plus(번역 무제한)가 유료 항목입니다.' },
            { q: '사진 없이 시작할 수 있는 펜팔 앱이 있나요?', a: 'Lettie는 사진 대신 픽셀 캐릭터로 시작하며, 처음 만나는 사람에게 사진이 보이지 않습니다.' },
        ],
        faqEn: [
            { q: 'Which app is most similar to Slowly?', a: 'Lettie keeps the same core: letters take time to arrive based on distance (it is our app, and still small). For language exchange HelloTalk and Tandem are closer; for email-style pen pals, InterPals.' },
            { q: 'Are the Slowly alternatives free?', a: 'All five apps in this article are free to start. The difference is what is paid: in Lettie letter translation (3 a day) and holiday and passport stamps are free, while stamp draws, country stamps, drawing your own character and Lettie Plus (unlimited translation) are paid extras.' },
            { q: 'Is there a pen-pal app that works without photos?', a: 'Lettie starts every profile as a pixel character, and no photograph is shown to someone you meet for the first time.' },
        ],
        content: `
# Slowly 대안 앱 5가지 비교 (2026)

> **먼저 밝혀 둡니다.** 이 글은 Lettie를 만드는 팀이 썼고, 다섯 앱 가운데 하나가 저희 앱입니다. Lettie는 표 맨 아래에 두고 단점도 적었습니다. Lettie는 아직 작은 앱입니다(${koDate(COMMUNITY.asOf)} 기준 ${COMMUNITY.countries}개 나라 ${COMMUNITY.users}명).

Slowly를 쓰다가 다른 앱을 찾는 이유는 대개 셋 중 하나입니다. **언어가 안 맞아서**, **편지할 상대를 찾는 게 일이라서**, 아니면 **답장이 끊겨서**. 이유가 다르면 답도 다릅니다. 그리고 느린 편지 자체가 좋고 언어가 같다면, Slowly를 계속 쓰는 게 맞을 때가 많습니다.

## 한눈에

| 앱 | 한 줄 요약 | 번역 | 편지 지연 | 목적 |
|---|---|---|---|---|
| **Slowly** | 느린 편지의 원조, 사람이 많다 | 공개 정보로 확인하지 못함 | 거리 기준 | 펜팔 |
| **InterPals** | 가장 큰 펜팔 커뮤니티(웹 중심) | 없음 | 즉시 | 펜팔·언어 |
| **HelloTalk** | 원어민 교정 채팅 | 내장 | 즉시 | 언어 교환 |
| **Tandem** | 화상·음성 언어 교환 | 내장 | 즉시 | 언어 교환 |
| **Penpal World** | 오래된 펜팔 매칭 | 없음 | 즉시 | 펜팔 |
| **Lettie** (저희 앱) | 지구본 위를 날아가는 편지, 발견에서 줍기. 아직 작다 | 앱 안, 70개 넘는 언어, 하루 3번 무료(Plus 무제한) | 거리 기준 1~24h | 펜팔 |

## 1. 언어가 벽이었다면 → HelloTalk, Lettie

언어가 다른 펜팔과는 편지 한 통마다 번역이 필요합니다. Slowly가 편지 번역을 어떻게 하는지는 공개된 정보로 확인하지 못했습니다.

- **HelloTalk**는 채팅이지만 문장 단위 교정과 번역이 붙어 있어 언어 학습 목적이면 가장 효율이 좋습니다. 대신 "편지"의 호흡은 없습니다.
- **[Lettie](/penpal-app)**(저희 앱)는 편지를 열면 번역 버튼이 그 자리에 있습니다. 70개 넘는 언어, 버튼 하나로 번역과 원문을 오갑니다(무료 하루 3번, Plus 무제한). 편지가 거리만큼 시간이 걸려 도착하는 느린 구조는 Slowly와 같습니다. 다만 사람이 적어 상대를 고르는 폭은 Slowly보다 좁습니다.

## 2. 상대를 찾는 게 일이었다면 → InterPals, Lettie

- **InterPals**는 검색이 가장 빠릅니다. 나라·나이·언어로 걸러 오늘 바로 쓸 상대를 찾을 수 있습니다.
- **Lettie**(저희 앱)는 상대를 검색하지 않고 **남이 띄운 편지를 주워 답장하는 것**으로 시작하고, 하루 몇 장의 소개 카드가 옵니다. 사진과 스와이프는 없습니다. 편지 한 통에서 시작하는 게 편한 사람에게 맞고, 원하는 나라 사람이 당장 없을 수 있다는 게 단점입니다.

## 3. 사람이 많은 곳을 원한다면 → InterPals, Penpal World

- **InterPals**는 2000년대부터 이어진 가장 큰 펜팔 커뮤니티입니다. 특정 나라·도시의 사람을 오늘 찾는다면 여기가 가장 빠릅니다. 대신 웹 중심 UI, 첫 메시지부터 연락처를 묻는 사람, 스팸 계정이 단점으로 자주 언급됩니다.
- **Penpal World**는 프로필 기반 매칭이 단순하고 오래됐습니다. 광고와 오래된 디자인을 감수할 수 있다면.

## 4. 말하기 연습이 목적이라면 → Tandem

**Tandem**은 텍스트보다 음성·화상 통화에 강합니다. 편지와는 반대편에 있는 앱이지만, "언어 교환"이라는 이유로 Slowly를 썼다면 이쪽이 더 맞을 수 있습니다.

## 5. 답장이 끊겨서 떠난다면

이건 앱을 바꿔도 반복되기 쉬운 문제라 한마디만. 답장이 끊기는 가장 큰 이유는 첫 편지가 **질문 없이 자기소개만** 하기 때문입니다. 어느 앱에서든 첫 편지 끝에 상대가 답하기 쉬운 질문 하나를 두세요.

## 정리

- 느린 편지 자체가 좋고 언어가 같다면 **Slowly**를 계속 쓰는 게 맞습니다
- 사람 수가 핵심이면 **InterPals**
- 언어 학습이면 **HelloTalk**, 말하기 연습이면 **Tandem**
- 언어가 다른 사람과 편지를 쓰고 싶고 작은 곳도 괜찮다면 **Lettie**(저희 앱)

*2026년 10월 기준 공개 정보로 썼습니다. 12월 16일에 2022년 9월 서비스를 끝낸 Ablo를 목록에서 뺐습니다. 12월 31일에 확인하지 못한 Slowly 번역 설명(「외부·유료」, 「가장 자주 나오는 아쉬움」)을 뺐습니다. 틀린 부분이 있으면 알려 주세요.*
`,
        contentEn: `
# 5 Slowly alternatives compared (2026)

> **Disclosure first.** This article is written by the team that makes Lettie, and one of the five apps is ours. Lettie sits at the bottom of the table, with its downsides. It is still a small app (${COMMUNITY.users} people in ${COMMUNITY.countries} countries as of ${enDate(COMMUNITY.asOf)}).

People leave Slowly for one of three reasons: **the language gap**, **finding someone to write to feels like work**, or **replies drying up**. Different reasons, different answers. And if you love slow letters and share a language with your pen pals, staying on Slowly is often the right call.

## At a glance

| App | One line | Translation | Letter delay | Purpose |
|---|---|---|---|---|
| **Slowly** | The original slow-letter app, lots of people | Couldn't confirm from public information | By distance | Pen pals |
| **InterPals** | The biggest pen-pal community (web-first) | None | Instant | Pen pals · languages |
| **HelloTalk** | Chat with native-speaker corrections | Built in | Instant | Language exchange |
| **Tandem** | Voice & video language exchange | Built in | Instant | Language exchange |
| **Penpal World** | Old-school pen-pal matching | None | Instant | Pen pals |
| **Lettie** (ours) | Letters fly across a globe; pick up strangers' letters. Still small | In-app, 70+ languages, 3 free a day (unlimited with Plus) | 1–24 h by distance | Pen pals |

## 1. If language was the wall → HelloTalk, Lettie

With a pen pal in another language, every letter needs translating. We couldn't confirm from public information how Slowly handles letter translation.

- **HelloTalk** is chat, but sentence-level corrections and translation make it the most efficient tool if learning is the goal. No letter rhythm, though.
- **[Lettie](/en/penpal-app)** (ours) puts the translate button inside the letter — 70+ languages, one tap switches between the translation and the original (3 free a day, unlimited with Plus). The slow, distance-based delivery is the same idea as Slowly. With far fewer people, though, you have less choice of who to write to.

## 2. If finding someone to write to felt like work → InterPals, Lettie

- **InterPals** has the fastest search: filter by country, age and language and find someone to write to today.
- **Lettie** (ours) skips the search: you start by **picking up a letter a stranger released** and replying, plus a few introduction cards a day. No photos, no swiping. It suits people who'd rather start from one letter; the downside is that there may be no one from the country you want yet.

## 3. If you want the biggest crowd → InterPals, Penpal World

- **InterPals** has been the largest pen-pal community since the 2000s. If you need someone in a specific country or city tonight, it's the fastest. The usual downsides: web-first UI, people asking for WhatsApp in the first message, spam accounts.
- **Penpal World** is simple profile-based matching that's been around forever. Fine if you can live with ads and a dated design.

## 4. If speaking practice is the point → Tandem

**Tandem** is strongest at voice and video calls. It's the opposite end from letters, but if "language exchange" was why you used Slowly, this may fit better.

## 5. If you're leaving because replies died

One note, because this follows you to the next app: replies die mostly because the first letter is **all introduction and no question.** Whatever app you use, end the first letter with one question that's easy to answer.

## Summary

- You like slow letters and share a language → keep **Slowly**
- Numbers matter most → **InterPals**
- Language learning → **HelloTalk**; speaking practice → **Tandem**
- You want letters with people in other languages and don't mind a small place → **Lettie** (ours)

*Based on public information as of October 2026. On December 16 we removed Ablo, which shut down in September 2022. On December 31 we removed claims about Slowly's translation ("external / paid", "the most common complaint") that we couldn't confirm. Corrections welcome.*
`,
    },
    'letter-delivery-time-by-distance': {
        id: 'letter-delivery-time-by-distance',
        title: '편지가 도착하는 데 얼마나 걸리나 — 도시별 배달 시간표 (Lettie)',
        titleEn: 'How long does a letter take to arrive? Delivery times by city (Lettie)',
        seoTitle: '편지 도착 시간: 도시별 배달 시간표',
        seoTitleEn: 'How Long Does a Letter Take? Delivery Times by City',
        description: 'Lettie의 편지는 두 나라 사이 거리에 따라 1~24시간 걸려 도착합니다. 서울에서 도쿄 3~6시간, 뉴욕 12~24시간처럼 도시 17곳의 도착 시간과 규칙을 정리했습니다.',
        descriptionEn: 'Letters on Lettie take 1–24 hours depending on the distance between two countries: Seoul to Tokyo 3–6 hours, to New York 12–24 hours. 17 cities and the exact rule.',
        date: '2026-09-21',
        updated: '2026-12-26',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/key-ko-s1.png',
        author: 'Lettie',
        keywords: ['편지 도착 시간', 'Lettie 배달 시간', '느린 편지 앱', '편지 지연', '거리 기준 배달', '펜팔 앱 도착', '지구본 편지'],
        keywordsEn: ['Lettie delivery time', 'how long letter arrive Lettie', 'slow letter app delivery', 'distance based delivery', 'letter delay app', 'Slowly delivery time comparison'],
        content: `
# 편지가 도착하는 데 얼마나 걸리나

Lettie에서 편지를 보내면 바로 도착하지 않습니다. 봉투가 지구본 위로 떠올라 상대가 있는 도시까지 날아가고, **두 나라 사이 거리**로 정해진 시간이 지나야 우체통에 닿습니다. 자주 받는 질문이라 표로 정리했습니다.

## 서울에서 보내면

| 받는 도시 | 도시 간 거리 | 도착까지 (앱 구간) |
|---|---|---|
| 같은 나라 (부산 등) | 330 km | 1~2시간 |
| 도쿄 | 1,150 km | 3~6시간 |
| 타이베이 | 1,480 km | 3~6시간 |
| 마닐라 | 2,620 km | 3~6시간 |
| 하노이 | 2,740 km | 6~12시간 |
| 방콕 | 3,720 km | 6~12시간 |
| 델리 | 4,690 km | 6~12시간 |
| 이스탄불 | 7,950 km | 6~12시간 |
| 시드니 | 8,330 km | 6~12시간 |
| 런던 | 8,860 km | 12~24시간 |
| 리스본 | 10,420 km | 12~24시간 |
| 뉴욕 | 11,050 km | 12~24시간 |
| 멕시코시티 | 12,050 km | 12~24시간 |
| 라고스 | 12,400 km | 12~24시간 |
| 상파울루 | 18,340 km | 12~24시간 |
| 나이로비 | 10,110 km | 6~24시간 |
| 아크라 | 12,750 km | 6~24시간 |

## 도착 시간을 정하는 규칙

앱은 **두 나라의 중심점 사이 거리**로 구간을 고르고, 그 구간 안에서 보낼 때마다 시간을 무작위로 정합니다. 그래서 같은 두 도시라도 편지마다 도착 시간이 조금씩 다릅니다. 시드니는 도시 간 거리가 8,330km이지만 호주 중심점까지는 약 6,900km라 6~12시간 구간입니다. (2026년 9월 24일 기준 앱 규칙)

| 두 나라 중심점 사이 거리 | 도착까지 |
|---|---|
| 같은 나라 | 1~2시간 |
| 3,000km 미만 | 3~6시간 |
| 3,000~8,000km | 6~12시간 |
| 8,000km 이상 | 12~24시간 |
| 중심점 자료가 없는 나라 | 같은 대륙 3~6시간, 다른 대륙 6~24시간 |

최소 1시간(같은 나라 1~2시간 구간), 최대 24시간입니다. 정확한 값은 보내는 순간 봉투 밑에 "N시간 뒤 도착"으로 표시되고, 지구본에서 봉투가 어디쯤 가는지 볼 수 있습니다.

실제로 걸린 시간도 이 구간 안에 있습니다. 2.0(2026년 9월 15일~) 대화 편지를 세어 보니 다른 나라 사이 ${LETTER_STATS.delivery.international.n.toLocaleString('ko-KR')}통은 중앙값 ${LETTER_STATS.delivery.international.median}시간(가장 짧게 ${LETTER_STATS.delivery.international.min}시간, 가장 길게 ${LETTER_STATS.delivery.international.max}시간), 같은 나라 ${LETTER_STATS.delivery.domestic.n}통은 중앙값 ${LETTER_STATS.delivery.domestic.median}시간이었습니다(${LETTER_STATS.asOf} 집계, [편지 통계](/letter-stats)).

## 왜 일부러 느리게 만들었나

즉시 도착하는 메시지는 즉시 답을 요구합니다. 그래서 짧아지고, 가벼워지고, 결국 "ㅇㅇ"이 됩니다. 도착까지 14시간이 걸린다는 걸 알면 사람들은 다르게 씁니다. 더 길게, 오늘 있었던 일을 담아서, 상대가 읽을 시간을 상상하며.

## 기다리는 동안 할 수 있는 것

- **지구본**에서 내 편지가 어디쯤 가는지 봅니다. 도착하면 알림이 옵니다. 2.0.6부터는 도착 1시간 전에 "곧 도착해요" 알림도 옵니다.
- **발견**에서 남이 띄운 편지를 읽습니다. 하루 한 번 새 봉투 세 장이 다가옵니다.
- 답장이 오기 전까지 같은 사람에게 다음 편지는 쓸 수 없습니다(번갈아 쓰기). 내 편지가 도착하고 3일이 지나도 답이 없으면 **한 통을 더** 보낼 수 있고, Lettie Plus는 기다리지 않고 이어 쓸 수 있습니다.

## Slowly와 같은가요?

원리는 같습니다 — Slowly도 거리로 지연을 계산합니다. Lettie에서는 기다리는 시간을 지구본 위를 나는 봉투로 보고, 도착한 편지는 편지 안의 번역 버튼으로 70개 넘는 언어로 읽을 수 있습니다(하루 ${FACTS.translateFreePerDay}번 무료·Plus 무제한). Slowly가 편지 번역을 어떻게 하는지는 공개된 정보로 확인하지 못했습니다. 자세한 비교는 [Lettie vs Slowly](/blog/lettie-vs-slowly)에 있습니다.

*2026년 12월 26일: 실제 배달 시간(편지 통계)을 더하고, 확인하지 못한 Slowly와의 번역 차이와 출처를 밝힐 수 없는 편지 일화를 뺐습니다.*
`,
        contentEn: `
# How long does a letter take to arrive?

A letter on Lettie doesn't land right away. The envelope lifts off the globe, flies to the other person's city, and reaches their mailbox after a delay set by the **distance between the two countries.** We get asked about this a lot, so here's the table.

## Sent from Seoul

| To | City-to-city distance | Arrives in (app band) |
|---|---|---|
| Same country (Busan etc.) | 330 km | 1–2 hours |
| Tokyo | 1,150 km | 3–6 hours |
| Taipei | 1,480 km | 3–6 hours |
| Manila | 2,620 km | 3–6 hours |
| Hanoi | 2,740 km | 6–12 hours |
| Bangkok | 3,720 km | 6–12 hours |
| Delhi | 4,690 km | 6–12 hours |
| Istanbul | 7,950 km | 6–12 hours |
| Sydney | 8,330 km | 6–12 hours |
| London | 8,860 km | 12–24 hours |
| Lisbon | 10,420 km | 12–24 hours |
| New York | 11,050 km | 12–24 hours |
| Mexico City | 12,050 km | 12–24 hours |
| Lagos | 12,400 km | 12–24 hours |
| São Paulo | 18,340 km | 12–24 hours |
| Nairobi | 10,110 km | 6–24 hours |
| Accra | 12,750 km | 6–24 hours |

## The rule that sets delivery time

The app picks a band from the **distance between the two countries' centre points**, then chooses a random time inside that band for each letter. So two letters between the same cities can land at slightly different times. Sydney is 8,330 km from Seoul city to city, but only about 6,900 km to Australia's centre point, so it falls in the 6–12 hour band. (App rules as of September 24, 2026.)

| Distance between the two countries' centre points | Arrives in |
|---|---|
| Same country | 1–2 hours |
| Under 3,000 km | 3–6 hours |
| 3,000–8,000 km | 6–12 hours |
| 8,000 km or more | 12–24 hours |
| Country without centre-point data | 3–6 hours within the same continent, 6–24 hours otherwise |

Delivery is at least 1 hour (the same-country band is 1–2 hours) and at most 24 hours. The exact time shows under the envelope the moment you send ("lands in N hours"), and you can watch the envelope cross the globe.

Real deliveries stay inside these bands. Counting conversation letters since 2.0 (September 15, 2026), ${LETTER_STATS.delivery.international.n.toLocaleString('en-US')} letters between countries took a median ${LETTER_STATS.delivery.international.median} hours (shortest ${LETTER_STATS.delivery.international.min}, longest ${LETTER_STATS.delivery.international.max}), and ${LETTER_STATS.delivery.domestic.n} letters within a country took a median ${LETTER_STATS.delivery.domestic.median} hours (counted ${LETTER_STATS.asOf}, [letter statistics](/en/letter-stats)).

## Why we made it slow on purpose

An instant message asks for an instant answer. So messages get shorter, lighter, and eventually become "ok". When you know it takes 14 hours to arrive, you write differently — longer, with the day you actually had, imagining the moment they'll read it.

## While you wait

- Watch the envelope on the **globe**. You get a notification when it lands, and from 2.0.6 a "landing soon" notification an hour before.
- Read letters strangers released in **Discover** — three new envelopes drift close once a day.
- You can't write the same person again until their reply lands (turn-taking). If three days pass after your letter arrives with no reply, you can send **one more**, and Lettie Plus lets you keep writing without waiting.

## Is this the same as Slowly?

Same principle — Slowly also computes delay from distance. On Lettie you watch the wait as an envelope crossing a globe, and when the letter lands, a translate button inside it covers 70+ languages (${FACTS.translateFreePerDay} a day free, no limit with Lettie Plus). We couldn't confirm from public information how Slowly handles letter translation. The full comparison is in [Lettie vs Slowly](/en/blog/lettie-vs-slowly).

*December 26, 2026: added measured delivery times from our letter statistics, and removed a translation difference from Slowly we couldn't confirm and a letter anecdote we couldn't source.*
`,
    },
    'first-letter-examples-discover': {
        id: 'first-letter-examples-discover',
        title: '답장이 오는 첫 편지 예문 7가지 — 발견에서 주운 편지에 이렇게 답하세요',
        titleEn: '7 first-letter examples that get replies — how to answer a letter you picked up',
        seoTitle: '답장이 오는 첫 편지 예문 7가지',
        seoTitleEn: '7 First-Letter Examples That Get Replies',
        description: '펜팔 첫 편지는 자기소개가 아니라 답장입니다. Lettie 발견에서 주운 편지에 답할 때 실제로 답장이 잘 오는 구조와 상황별 예문 7가지, 피해야 할 문장.',
        descriptionEn: 'A first pen-pal letter is a reply, not a bio. Seven openers for answering a letter you picked up on Lettie, why they get replies, and lines to avoid.',
        date: '2026-09-21',
        updated: '2026-09-30',
        readTime: '7분',
        readTimeEn: '7 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/key-ko-s3.png',
        author: 'Lettie',
        keywords: ['펜팔 첫 편지', '펜팔 첫 편지 예문', '외국인 펜팔 첫 메시지', '편지 답장 잘 받는 법', 'Lettie 발견', '펜팔 인사말', '영어 펜팔 편지 예문'],
        keywordsEn: ['first pen pal letter example', 'how to write a first letter to a pen pal', 'pen pal opening lines', 'letter that gets a reply', 'Lettie Discover', 'pen pal introduction examples'],
        content: `
# 답장이 오는 첫 편지 예문 7가지

Lettie의 첫 편지는 대부분 **발견**에서 시작합니다. 남이 띄운 편지를 읽고 답장하는 것. 그래서 "안녕하세요, 저는 28살이고 서울에 살고…"로 시작하면 이미 어긋납니다. 상대는 자기가 쓴 글에 대한 반응을 기다리고 있으니까요.

## 답장이 오는 구조 (세 문단이면 충분)

1. **상대 글에서 한 문장을 집어 반응한다.** 읽었다는 증거이자, 왜 하필 그 편지를 주웠는지의 이유.
2. **내 쪽의 비슷한 장면 하나.** 자기소개 대신 장면. 나이·직업은 나중에 저절로 나옵니다.
3. **답하기 쉬운 질문 하나.** "왜"보다 "무엇"이 답하기 쉽습니다.

## 예문 7가지

### 1. 날씨·계절 이야기에
> 하노이 비가 짧고 굵다는 문장에서 멈췄어요. 여기 서울은 지금 장마 끝물이라 하루 종일 미지근한 비가 옵니다. 우비 대신 다들 편의점 우산을 삽니다. 그쪽 우비는 무슨 색이 제일 많아요?

### 2. 음식 이야기에
> 아침에 국수를 먹는다는 게 부러웠어요. 저는 아침을 거의 안 먹는데, 먹는 날은 편의점 삼각김밥입니다. 그 국수는 집에서 만드나요, 아니면 골목 가게에서 사 먹나요?

### 3. 일·공부 힘들다는 편지에
> 시험 끝나고 아무것도 하기 싫다는 문장, 저도 지난달에 똑같이 썼을 거예요. 저는 그럴 때 지하철 한 바퀴를 그냥 탑니다. 당신은 시험 끝나면 제일 먼저 뭘 해요?

### 4. 음악·영화 이야기에
> 그 앨범을 버스에서 듣는다고 하셨죠. 저는 같은 앨범을 설거지할 때 틀어요. 이상하게 3번 트랙에서 항상 손이 느려집니다. 당신은 몇 번 트랙이에요?

### 5. 외로움·심심함 이야기에
> 주말에 아무하고도 말을 안 했다는 문장이 제일 오래 남았어요. 저도 그런 주말이 있어서 이 앱을 깔았습니다. 그 주말에 그래도 제일 좋았던 순간이 하나 있다면요?

### 6. 여행 이야기에
> 리스본 언덕이 생각보다 가파르다는 말에 웃었어요. 저는 부산 감천마을에서 똑같은 생각을 했거든요. 그 도시에서 사진 말고 냄새로 기억나는 게 있나요?

### 7. 별말 없이 짧게 띄운 편지에
> 짧게 쓰신 편지가 오히려 눈에 들어왔어요. 저도 긴 글이 부담스러운 날이 있어서요. 오늘은 어떤 날이었는지 한 줄만 더 들려주세요.

## 피해야 할 문장

- **"안녕하세요! 저는 ___입니다. 친구 하고 싶어요."** — 상대 글을 안 읽은 티가 납니다.
- **질문 세 개 이상** — 하나만 남기세요. 여러 개면 아무것도 답하지 않습니다.
- **"왜 그렇게 생각하세요?"** — 설명을 요구하는 질문은 무겁습니다. "무엇을/언제/어디서"로.
- **첫 편지에 연락처·SNS** — 2.0에서는 애초에 물을 필요가 없습니다. 대화는 앱 안에서 이어지고, 편지가 시간을 두고 오갑니다.

## 번역을 켜 두고 써도 될까요

됩니다. 상대는 자기 언어로 읽습니다. 다만 번역이 잘 되게 **한 문장에 하나의 뜻**, 관용구와 줄임말은 피하세요. "ㅋㅋ" 대신 "웃었어요"라고 쓰면 70개 넘는 언어 어디서든 웃음이 전달됩니다.

보내고 나면 봉투가 지구본 위로 떠오릅니다. 도착까지 몇 시간이 걸리고, 답장은 그 사람의 아침에 옵니다. 그 사이엔 아무것도 안 해도 됩니다.
`,
        contentEn: `
# 7 first-letter examples that get replies

On Lettie the first letter usually starts in **Discover** — you read a letter someone released and reply to it. So opening with "Hi, I'm 28 and I live in Seoul…" is already off: the other person is waiting for a reaction to what they wrote.

## The structure that gets replies (three paragraphs is enough)

1. **Pick one sentence from their letter and react to it.** Proof you read it, and the reason you picked this envelope.
2. **One matching scene from your side.** A scene instead of a bio — age and job come out on their own later.
3. **One question that's easy to answer.** "What" is easier than "why".

## Seven examples

### 1. To a letter about weather or seasons
> I stopped at the line about Hanoi rain being short and heavy. Here in Seoul it's the tail end of monsoon, so it's lukewarm rain all day and everyone buys convenience-store umbrellas instead of ponchos. What colour are most of the ponchos there?

### 2. To a letter about food
> I was jealous of noodles for breakfast. I mostly skip breakfast, and on the days I don't it's a convenience-store rice triangle. Do you make the noodles at home or buy them from a place in the alley?

### 3. To a letter about being tired of work or study
> "After the exam I didn't want to do anything" — I could have written that line last month. My version is riding the subway loop for no reason. What's the first thing you do when an exam ends?

### 4. To a letter about music or films
> You said you listen to that album on the bus. I play the same album while doing dishes, and for some reason my hands always slow down on track three. Which track is yours?

### 5. To a letter about loneliness or boredom
> The line about not talking to anyone all weekend stayed with me the longest. I've had weekends like that — it's why I installed this app. Was there one moment that weekend that was still good?

### 6. To a letter about travel
> I laughed at "the Lisbon hills are steeper than they look". I thought exactly that in Gamcheon village in Busan. Is there something about that city you remember by smell rather than by photo?

### 7. To a very short letter
> Your short letter is actually what caught my eye — I have days when long writing feels heavy too. Tell me one more line about what today was like.

## Lines to avoid

- **"Hi! I'm ___. I want to be friends."** — it shows you didn't read their letter.
- **Three or more questions** — leave one. With several, people answer none.
- **"Why do you think that?"** — questions that demand an explanation feel heavy. Use what / when / where.
- **Contact details or social handles in the first letter** — in 2.0 there's no need: the conversation continues in the app, and letters take their time.

## Can I write with translation on?

Yes. They read in their language. To translate well, keep **one idea per sentence** and skip idioms and slang. "That made me laugh" travels across 70+ languages; "lol" doesn't always.

After you send, the envelope lifts off the globe. It takes hours to land, and the reply arrives on their morning. In between, you don't have to do anything at all.
`,
    },
    'penpal-app-with-translation': {
        id: 'penpal-app-with-translation',
        title: '번역되는 펜팔 앱 고르는 법 — "70개 넘는 언어"가 실제로 뜻하는 것',
        titleEn: 'How to choose a pen-pal app with translation — what "70+ languages" actually means',
        seoTitleEn: 'Pen Pal App With Translation: How to Choose',
        description: '언어가 다른 사람과 편지를 주고받으려면 번역이 어디에 붙어 있느냐가 전부입니다. 앱 안 번역·외부 번역기·유료 번역의 차이, 번역이 잘 되게 쓰는 법, Lettie가 70개 넘는 언어를 처리하는 방식.',
        descriptionEn: 'Writing to a pen pal in another language? In-app, external and paid translation compared, how to write so it translates well, and Lettie\'s 70+ languages.',
        date: '2026-09-21',
        updated: '2026-12-17',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/key-ko-s2.png',
        author: 'Lettie',
        keywords: ['번역 펜팔 앱', '자동 번역 펜팔', '외국인 친구 앱 번역', '편지 번역 앱', '70개 언어 번역', '언어 달라도 펜팔', 'Lettie 번역'],
        keywordsEn: ['pen pal app with translation', 'auto translate pen pal app', 'letter translation app', 'talk to foreigners without knowing language', 'pen pal app 70 languages', 'Lettie translation'],
        faq: [
            { q: 'Slowly처럼 느린 편지인데 번역도 되는 앱이 있나요?', a: `네. Lettie는 편지가 거리만큼 1~24시간 걸려 도착하고, 편지 안의 버튼으로 70개 넘는 언어를 번역합니다(하루 ${FACTS.translateFreePerDay}번 무료). Kindredly도 읽지 못하는 언어의 편지에 번역 키가 붙고, penfolk는 채팅 대신 느린 편지를 고를 수 있고 문법 설명이 붙는 스마트 번역은 월 $2.99 요금제에 들어 있습니다. 2026년 12월 17일 각 앱의 공개 안내로 확인했습니다.` },
            { q: 'Lettie의 번역은 무료인가요?', a: `하루 ${FACTS.translateFreePerDay}번까지 무료이고, 한국 시간 오전 9시에 다시 채워집니다. 같은 날 같은 글을 다시 번역하는 것은 세지 않습니다. Lettie Plus(선택 구독)는 제한이 없습니다.` },
            { q: '한국어만 할 줄 알아도 외국인 펜팔을 할 수 있나요?', a: '네. 한국어로 쓰면 상대는 번역 버튼을 눌러 자기 말로 읽고, 나도 상대의 편지를 한국어로 읽습니다. 보내기 전에 내 글을 상대의 언어로 바꿔 둘 수도 있습니다.' },
            { q: 'Lettie에는 사람이 얼마나 있나요?', a: `${koDate(COMMUNITY.asOf)} 기준 ${COMMUNITY.countries}개국에서 ${COMMUNITY.users.toLocaleString('ko-KR')}명이 가입했습니다. Slowly나 HelloTalk보다 훨씬 작은 앱이라, 특정 나라나 취미로 상대를 골라 찾고 싶다면 큰 앱이 더 맞습니다.` },
        ],
        faqEn: [
            { q: 'Is there an app like Slowly with built-in translation?', a: `Yes. On Lettie letters take 1 to 24 hours to arrive, by distance, and a button inside each letter translates it across 70+ languages (${FACTS.translateFreePerDay} a day free). Kindredly puts a translate key on letters in a language you don't read, and penfolk lets you send slow letters instead of chat, with smart translation in its $2.99-a-month plan. Checked against each app's public pages on December 17, 2026.` },
            { q: 'Is translation free on Lettie?', a: `Up to ${FACTS.translateFreePerDay} translations a day are free, refilled at 00:00 UTC. Translating the same text again on the same day doesn't count. Lettie Plus, an optional subscription, has no limit.` },
            { q: 'Can I have a pen pal if I only speak one language?', a: 'Yes. Write in your own language; your pen pal taps translate and reads it in theirs, and you read their letters in yours. You can also turn your draft into their language before sending.' },
            { q: 'How many people use Lettie?', a: `${COMMUNITY.users.toLocaleString('en-US')} people in ${COMMUNITY.countries} countries had signed up as of ${enDate(COMMUNITY.asOf)}. That is far smaller than Slowly or HelloTalk, so if you want to search for someone by country or hobby, a bigger app fits better.` },
        ],
        content: `
# 번역되는 펜팔 앱 고르는 법

"영어 못해도 외국인 펜팔 할 수 있나요?" **네, 앱 안에서 번역해 주는 펜팔 앱을 쓰면 됩니다.** 이 글을 쓴 Lettie는 편지마다 번역 버튼이 있고, 70개 넘는 언어를 하루 ${FACTS.translateFreePerDay}번까지 무료로 번역합니다(Lettie Plus는 제한 없음). 편지는 거리만큼 1~24시간 걸려 도착합니다. 대신 사람이 적습니다. ${koDate(COMMUNITY.asOf)} 기준 가입자는 ${COMMUNITY.countries}개국 ${COMMUNITY.users.toLocaleString('ko-KR')}명입니다.

앱마다 번역이 **어디에** 붙어 있는지가 다르고, 그게 경험을 갈라놓습니다.

## 번역되는 펜팔 앱 비교

Lettie를 만드는 저희가 2026년 12월 17일에 각 앱의 공식 사이트와 App Store 설명을 읽고 정리했습니다. 직접 오래 써 본 후기가 아니라 공개 안내를 옮긴 것이고, 순서는 알파벳순입니다.

| 앱 | 번역과 비용 | 주고받는 방식 |
|---|---|---|
| [HelloTalk](https://www.hellotalk.com) | 채팅에 내장. 무료 한도는 스토어 설명에 없음 | 실시간 채팅·음성방. iPhone, Android |
| [Kindredly](https://kindredly.io) | 읽지 못하는 언어의 편지에 번역 키. 비용은 확인한 쪽에 없음 | 익명 편지, 성인만. iPhone, Android, 웹 |
| **Lettie** (저희 앱) | 편지 안 버튼, 70개 넘는 언어. 하루 ${FACTS.translateFreePerDay}번 무료, Plus는 제한 없음 | 거리만큼 1~24시간 걸리는 편지. iPhone, Android |
| [penfolk](https://penfolk.app) | 메시지에서 번역. 문법 설명이 붙는 스마트 번역은 월 $2.99 | 채팅 또는 느린 편지. iPhone, 웹, Android 베타 |
| [Sea Pals](https://seapals.app) | 메시지 메뉴에서 번역, 무료. 채팅 첫 30개는 자동 | 편지·채팅·통화. iPhone, Android, 웹 |
| [Slowly](https://slowly.app) | App Store 설명에 앱 안 번역 언급 없음 | 거리만큼 몇 시간~며칠 걸리는 편지. iPhone, Android, 데스크톱 웹 |

**이렇게 고르세요.**

- 말이 안 통하는 사람과 느린 편지를 쓰고 싶다 → Lettie, Kindredly
- 채팅하며 외국어를 배우고 싶다 → HelloTalk, penfolk
- 번역을 횟수 걱정 없이 무료로 쓰며 채팅과 통화도 하고 싶다 → Sea Pals
- 같은 언어를 쓰는 사람을 큰 커뮤니티에서 찾고 싶다 → Slowly

## 세 가지 방식

**① 앱 안, 편지 안에 번역 버튼이 있다.** 편지를 열고 「번역 보기」를 누르면 글자가 그 자리에서 번역으로 바뀌고, 「원문만 보기」로 되돌립니다. 왕복이 없습니다. [Lettie 펜팔 앱](/penpal-app)이 이 방식이고, 70개 넘는 언어를 하루 ${FACTS.translateFreePerDay}번까지 무료로 번역합니다. Lettie Plus는 제한이 없습니다.

**② 외부 번역기로 왕복한다.** 편지를 복사 → 번역기 → 답장을 쓰고 → 다시 번역 → 붙여넣기. 편지 한 통에 네 번 앱을 오갑니다. 처음엔 괜찮다가 세 통째부터 귀찮아지고, 귀찮음은 답장 지연으로, 지연은 관계 종료로 이어집니다.

**③ 유료 번역.** 번역이 코인이나 구독에 묶여 있습니다. 고르기 전에 무료로 하루 몇 번까지 되는지 보세요. Lettie도 하루 ${FACTS.translateFreePerDay}번을 넘기면 Plus가 필요합니다.

## "70개 넘는 언어"는 무엇을 뜻하나

Lettie 기준으로 두 가지를 뜻합니다.

- **편지 번역**: 상대가 어느 언어로 썼든 언어를 알아서 알아내고, 내 앱 언어로 번역합니다. 번역과 원문을 버튼 하나로 오갈 수 있어 상대의 표현을 그대로 배울 수도 있습니다. 봉투에 적힌 질문도 내 언어로 보입니다.
- **앱 화면**: 메뉴·버튼·알림이 ${FACTS.languages}개 언어로 나옵니다(${koDate(FACTS.asOf)} 기준). 편지도 이 언어들로 번역됩니다 — ${APP_LANGUAGES.map((l) => l[2]).join(', ')}.

## 쓰면서 번역하기

답장이나 띄우는 편지를 쓰다가 「번역하기 · 언어」를 누르면 쓴 글이 그 언어로 바뀝니다. 언어는 상대 편지에서 알아낸 언어가 기본이고, ${FACTS.languages}개 언어 중에서 고를 수도 있습니다. 「원문으로 되돌리기」를 누르면 내가 쓴 글로 돌아옵니다.

## 아주 긴 편지도 끝까지

편지는 ${FACTS.letterMaxChars.toLocaleString('ko-KR')}자까지 쓸 수 있습니다(2026년 10월부터). 4,500자가 넘는 편지는 줄바꿈을 기준으로 나눠 번역한 뒤 이어 붙이기 때문에 문단 나눔이 그대로 남습니다. 편지 한 통에 하루를 다 담아도 끝까지 번역됩니다.

## 번역이 잘 되게 쓰는 다섯 가지

1. **한 문장에 하나의 뜻.** 긴 복문은 어느 번역기든 흔들립니다.
2. **줄임말·유행어를 풀어 쓴다.** "ㅋㅋ" → "웃었어요", "존맛" → "정말 맛있었어요".
3. **주어를 생략하지 않는다.** 한국어는 주어를 자주 빼는데, 번역에서 "나/너/그 사람"이 뒤바뀝니다.
4. **고유명사는 그대로 두고 한 줄 설명.** "감천마을(부산의 언덕 동네)".
5. **농담은 상황을 함께 적는다.** 말장난은 번역을 넘지 못하지만 상황 유머는 넘습니다.

## 그래도 언어를 배우고 싶다면

번역을 켜 두고도 실력은 늡니다. 번역과 원문을 오가며 보는 습관 때문입니다. 상대가 쓴 문장 중 마음에 드는 표현 하나를 다음 편지에 그대로 써 보세요. 그게 가장 오래 남는 학습입니다. 더 구체적인 방법은 [펜팔로 외국어 늘리기](/blog/language-exchange-tips)에 있습니다.
`,
        contentEn: `
# How to choose a pen-pal app with translation

"Can I have a pen pal abroad without speaking their language?" **Yes, if the app translates for you.** Lettie, the pen pal app we make, puts a translate button inside every letter: 70+ languages, ${FACTS.translateFreePerDay} translations a day free, no limit with Lettie Plus. Letters take 1 to 24 hours to arrive, depending on distance. The trade-off is size: ${COMMUNITY.users.toLocaleString('en-US')} people in ${COMMUNITY.countries} countries had signed up as of ${enDate(COMMUNITY.asOf)}.

Apps differ in **where** translation lives, and that shapes the whole experience.

## Pen pal apps with translation, compared

We make Lettie, so read this as one vendor's comparison. On December 17, 2026 we read each app's own site and App Store description; this sums up what they say, not a long-term test. The order is alphabetical.

| App | Translation and cost | How you write |
|---|---|---|
| [HelloTalk](https://www.hellotalk.com) | Built into the chat. Its store description states no free limit | Live chat and voice rooms. iPhone, Android |
| [Kindredly](https://kindredly.io) | A translate key on letters in a language you don't read. Cost not stated on the pages we read | Anonymous letters, adults only. iPhone, Android, web |
| **Lettie** (ours) | A button inside each letter, 70+ languages. ${FACTS.translateFreePerDay} a day free, no limit with Plus | Letters that take 1–24 hours, by distance. iPhone, Android |
| [penfolk](https://penfolk.app) | In messages. Smart translation with grammar notes is $2.99 a month | Chat or slow letters. iPhone, web, Android beta |
| [Sea Pals](https://seapals.app) | From a message's menu, free. A chat's first 30 messages translate by themselves | Letters, chat and calls. iPhone, Android, web |
| [Slowly](https://slowly.app) | No in-app translation mentioned in its App Store description | Letters that take a few hours to a few days, by distance. iPhone, Android, desktop web |

**Which one to pick**

- Slow letters with someone who doesn't share your language: Lettie or Kindredly
- Chatting to learn a language: HelloTalk or penfolk
- Free translation without a daily count, plus chat and calls: Sea Pals
- A large community of people who share a language with you: Slowly

## Three ways apps do it

**① A translate button inside the letter.** Open the letter, tap "Show translation" and the text turns into your language right where it is; "Show original only" turns it back. No round trip. [Lettie](/en/penpal-app) works this way, with 70+ languages: ${FACTS.translateFreePerDay} translations a day are free, and Lettie Plus has no limit.

**② Round-tripping through an external translator.** Copy the letter → translator → write a reply → translate again → paste. Four app switches per letter. Fine at first, tedious by the third letter, and tedium becomes late replies, and late replies become the end.

**③ Paid translation.** Translation tied to coins or a subscription. Before you choose, check how many translations a day are free. Lettie also needs Plus once you pass ${FACTS.translateFreePerDay} a day.

## What "70+ languages" means

On Lettie it means two things.

- **Letter translation**: whatever language they wrote in, the language is detected and the letter is translated into your app language. You can switch between the translation and the original with one button, so you can also pick up their phrasing. The question written on the envelope shows in your language too.
- **The app itself**: menus, buttons and notifications in ${FACTS.languages} languages (as of ${enDate(FACTS.asOf)}), and letters translate into any of them — ${APP_LANGUAGES.map((l) => l[1]).join(', ')}.

## Translating while you write

While writing a reply or a floated letter, tap "Translate · [language]" and your draft turns into that language. The default is the language detected from your pen pal's letter, and you can pick any of the ${FACTS.languages} languages. "Undo translation" brings back what you wrote.

## Very long letters translate all the way

A letter can be up to ${FACTS.letterMaxChars.toLocaleString('en-US')} characters (since October 2026). Letters over 4,500 characters are translated in pieces split at line breaks and joined back, so your paragraphs stay where you put them. You can pour a whole day into one letter and it still translates to the end.

## Five habits that make translation work

1. **One idea per sentence.** Long compound sentences wobble in any translator.
2. **Spell out slang.** "lol" → "that made me laugh".
3. **Keep the subject in.** Dropped subjects flip "I / you / they" in translation.
4. **Leave proper nouns alone, add a short gloss.** "Gamcheon (a hillside neighbourhood in Busan)".
5. **Explain the situation behind a joke.** Puns don't cross; situational humour does.

## If you still want to learn the language

You'll still improve with translation on, because you keep switching between the original and the translation. Take one phrase you liked from their letter and use it in your next one. That's the learning that sticks. More in [language exchange through letters](/en/blog/language-exchange-tips).
`,
    },
    'no-photo-dating-pixel-character': {
        id: 'no-photo-dating-pixel-character',
        title: '사진 없는 펜팔 앱은 어떻게 다른가 — 픽셀 캐릭터로 시작하면 생기는 일',
        titleEn: 'What changes when a pen pal app has no photos — starting as a pixel character',
        seoTitle: '사진 없는 펜팔 앱: 픽셀 캐릭터로 시작하기',
        seoTitleEn: 'Pen Pal App With No Photos: Starting as a Pixel Character',
        description: '프로필 사진을 빼면 대화가 어떻게 달라지는지. Lettie가 사진 대신 픽셀 캐릭터로 시작하는 이유, 나만의 캐릭터를 사진이나 글로 그리는 법, 그리고 솔직한 단점.',
        descriptionEn: 'How conversations change when profile photos are gone. Why Lettie starts with a pixel character instead of a face, how to get your own drawn from a selfie or a description, and the honest downside.',
        date: '2026-09-21',
        updated: '2026-10-03',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '감성',
        categoryEn: 'Emotional',
        image: '/v2/key-ko-s4.png',
        author: 'Lettie',
        keywords: ['사진 없는 펜팔 앱', '외모 안 보는 친구 사귀기', '픽셀 캐릭터 프로필', '얼굴 없는 프로필', '편지 펜팔', 'Lettie 캐릭터', '아바타 프로필 앱'],
        keywordsEn: ['pen pal app without photos', 'no photo pen pal app', 'personality first friendship app', 'pixel avatar profile', 'faceless profile app', 'Lettie character', 'pen pal app no swiping'],
        content: `
# 사진 없는 펜팔 앱은 어떻게 다른가

사람을 만나는 앱 대부분은 첫 화면이 얼굴입니다. 그래서 0.5초 안에 결정이 나고, 그 뒤의 대화는 그 결정을 확인하는 절차가 됩니다. Lettie는 순서를 뒤집었습니다. 처음엔 **픽셀 캐릭터**와 **편지**만 있습니다.

## 사진을 빼면 실제로 생기는 일

- **첫 편지가 길어집니다.** 보여 줄 게 글밖에 없으니까요. 평균적으로 채팅 첫 메시지의 대여섯 배 길이입니다.
- **선택 기준이 바뀝니다.** 발견에서 봉투를 고를 때 보이는 건 첫 문장과 상대의 캐릭터, 우표뿐입니다. "이 문장을 쓴 사람이 궁금하다"가 유일한 이유가 됩니다.
- **거절이 덜 아픕니다.** 답장이 안 와도 그건 편지 한 통에 대한 것이지 얼굴에 대한 것이 아닙니다.
- **쓸데없는 대화가 줄어듭니다.** "뭐 해?"로 시작하는 대화가 없습니다. 편지는 시간이 걸려 도착하니까 "뭐 해?"를 물을 수 없습니다.

## 캐릭터는 어떻게 생겼나

작은 전신 픽셀 캐릭터 16종이 기본으로 있고 언제든 무료로 바꿉니다. 그리고 **"짧은 곱슬머리, 노란 우비, 안경"** 처럼 생김새를 글로 적거나, 2.0.17 부터는 사진 한 장을 올리면 같은 그림체로 나만의 캐릭터를 그려 줍니다. 사진은 그림을 그리는 데만 쓰고 저장하지 않습니다 — 상대에게 보이는 건 그림뿐입니다. 얼굴을 그대로 옮기는 게 아니라 **분위기**를 그립니다. 그게 이 앱에서 "나"를 보여 주는 방식입니다.

## 그럼 얼굴은 영영 안 보나요

편지를 주고받다 보면 자연스럽게 사진을 나눕니다. 편지에 사진을 동봉할 수 있고, 그건 두 사람이 정합니다. 앱이 정하는 건 **순서**뿐입니다 — 글이 먼저, 얼굴은 나중에.

## 솔직한 단점

- 외모가 중요한 사람에게는 비효율적입니다. 이 앱은 그런 분께 맞지 않습니다.
- 편지 한 통이 도착하는 데 몇 시간이 걸립니다. 오늘 밤 당장 누군가와 이야기하고 싶다면 채팅 앱이 낫습니다.
- 사용자 수가 큰 소셜 앱보다 적습니다. 대신 여기 있는 사람들은 편지를 쓰러 온 사람들입니다.

## 이 방식이 맞는 사람

- 사진으로 평가받는 게 지쳤다
- 대화가 길어지면 오히려 편하다
- 외국 사람과의 만남에 열려 있다 (번역은 앱이 합니다)

맞다면 오늘 밤 발견에서 봉투 하나를 열어 보세요. 그 편지를 쓴 사람의 얼굴은 모르지만, 무슨 생각을 하는 사람인지는 압니다. 얼굴부터 보는 앱에서는 보통 그 반대죠.
`,
        contentEn: `
# What changes when a pen pal app has no photos

On most apps for meeting people, the first screen is a face. The decision happens in half a second, and the conversation after that is a procedure to confirm it. Lettie flips the order. At the start there is only a **pixel character** and a **letter.**

## What actually happens when the photos are gone

- **First letters get longer.** Words are all you have to show. They run several times the length of a first chat message.
- **The selection criterion changes.** In Discover you see an envelope's first line, the sender's character and a stamp. "I'm curious about whoever wrote this sentence" becomes the only reason to open it.
- **Rejection stings less.** No reply is about one letter, not about your face.
- **Empty conversation disappears.** Nothing starts with "what's up?" — a letter takes hours to arrive, so you can't ask.

## What the character looks like

Sixteen small full-body pixel characters come free and you can switch any time. And if you describe yourself in words — **"short curly hair, yellow raincoat, glasses"** — or, since version 2.0.17, upload a selfie — and we draw your own in the same style. The photo is used only for the drawing and isn't stored; the other person only ever sees the drawing. It doesn't copy your face; it draws your **mood.** That's how you show up here.

## So do you never see a face?

You do, naturally, once letters are flowing. You can attach photos to a letter, and the two of you decide when. The app only decides the **order** — words first, faces later.

## The honest downsides

- If looks are what matter to you, this is inefficient. The app isn't for you.
- A letter takes hours to arrive. If you want to talk to someone tonight, use a chat app.
- Fewer people than the big social apps. The ones here came to write letters.

## Who this is for

- You're tired of being judged by a photo
- Longer conversations feel easier to you, not harder
- You'd like a friend abroad (the app does the translating)

If that's you, open one envelope in Discover tonight. You won't know the writer's face, but you'll know how they think. On face-first apps it's usually the other way round.
`,
    },
    'best-penpal-apps-2026': {
        id: 'best-penpal-apps-2026',
        title: '2026 펜팔 앱 추천 6가지 — 목적별로 고르는 법 (무료 기준)',
        titleEn: 'Best pen-pal apps in 2026 — 6 picks by what you want (free tiers compared)',
        seoTitleEn: 'Best Pen Pal Apps in 2026: 6 Picks Compared',
        description: '느린 편지, 언어 교환, 말하기 연습, 익명 대화 — 목적이 다르면 맞는 펜팔 앱도 다릅니다. Lettie, Slowly, InterPals, HelloTalk, Tandem, Penpal World를 무료 범위 기준으로 정리했습니다.',
        descriptionEn: 'The 6 best pen pal apps in 2026: Lettie, Slowly, InterPals, HelloTalk, Tandem and Penpal World, compared on what each free tier gives you.',
        date: '2026-09-21',
        updated: '2026-12-31',
        readTime: '8분',
        readTimeEn: '8 min',
        category: '비교',
        categoryEn: 'Comparison',
        image: '/v2/key-ko-s1.png',
        author: 'Lettie',
        keywords: ['펜팔 앱 추천', '펜팔 어플 추천 2026', '외국인 친구 사귀는 앱', '무료 펜팔 앱', '해외 펜팔 앱', '언어 교환 앱 추천', '편지 앱 추천'],
        keywordsEn: ['best pen pal apps 2026', 'pen pal apps free', 'apps to make friends abroad', 'international pen pal app', 'letter writing app', 'language exchange app recommendation'],
        faq: [
            { q: '2026년 무료로 쓸 수 있는 펜팔 앱은 무엇인가요?', a: '이 글의 여섯 앱 모두 무료로 시작할 수 있습니다. Slowly·Lettie는 느린 편지, HelloTalk·Tandem은 언어 교환, InterPals·Penpal World는 이메일식 펜팔에 가깝습니다.' },
            { q: '외국어를 못해도 펜팔 앱을 쓸 수 있나요?', a: '네. Lettie는 편지 안의 번역 버튼으로 70개 넘는 언어를 번역하고(무료 하루 3번, Plus 무제한), HelloTalk·Tandem에도 번역 도구가 있습니다.' },
            { q: '펜팔 앱에서 첫 편지는 어떻게 시작하나요?', a: '상대 프로필이나 상대가 띄운 편지에서 구체적인 한 문장을 골라 그 얘기부터 시작하세요. 예시 일곱 개를 「발견에서 주운 편지에 답하는 첫 편지 예시」 글에 정리했습니다.' },
        ],
        faqEn: [
            { q: 'Which pen-pal apps are free in 2026?', a: 'All six apps in this article are free to start. Slowly and Lettie are slow-letter apps, HelloTalk and Tandem are for language exchange, and InterPals and Penpal World are closer to email pen pals.' },
            { q: 'Can I use a pen-pal app without speaking a foreign language?', a: 'Yes. Lettie translates 70+ languages with a button inside each letter (3 free a day, unlimited with Plus), and HelloTalk and Tandem also have translation tools.' },
            { q: 'How do I start a first letter on a pen-pal app?', a: 'Pick one concrete sentence from the other person\'s profile or letter and begin there. Seven worked examples are in our article on answering a letter you picked up in Discover.' },
        ],
        content: `
# 2026 펜팔 앱 추천 6가지 — 목적별로

> **먼저 밝혀 둡니다.** 이 글은 Lettie를 만드는 팀이 썼고, 여섯 앱 가운데 하나가 저희 앱입니다. 그래서 Lettie는 맨 뒤에 따로 두고 단점도 같이 적었습니다. Lettie는 아직 작은 앱입니다(${koDate(COMMUNITY.asOf)} 기준 ${COMMUNITY.countries}개 나라 ${COMMUNITY.users}명). 사람 수가 중요하면 다른 앱이 낫습니다.

"펜팔 앱 뭐가 좋아요?"에 하나로 답하면 틀립니다. 편지를 쓰고 싶은 사람과 말하기 연습을 하고 싶은 사람에게 같은 앱을 권할 수는 없으니까요. 목적별로 나눴고, **무료로 어디까지 되는지**를 기준으로 봤습니다.

## 요약표

| 목적 | 맞는 앱 |
|---|---|
| 느린 편지, 오래 주고받는 펜팔 | Slowly, Lettie |
| 특정 나라·도시 사람 찾기, 사람 수 | InterPals, Penpal World |
| 글쓰기 교정·언어 학습 | HelloTalk, Tandem |
| 말하기·화상 | Tandem, HelloTalk |
| 언어가 달라도 앱 안에서 바로 읽기 | HelloTalk, Lettie |

## 1. Slowly — 느린 편지의 원조

2017년부터 이 장르를 만든 앱. 거리 기준 배달, 우표 수집, 아바타. 데이팅 요소는 의도적으로 없습니다. 오래된 만큼 사람이 많고, 관심사로 상대를 찾기 쉽습니다. **무료 범위**: 편지·우표 대부분 무료. 편지 번역을 어떻게 하는지는 공개된 정보로 확인하지 못했습니다.

맞는 사람: 취미가 맞는 펜팔과 오래 편지를 주고받고 싶은 사람.

## 2. InterPals — 가장 큰 펜팔 커뮤니티

2000년대부터 이어진 웹 중심 커뮤니티. 특정 나라·도시 사람을 찾는 데 가장 빠릅니다. 단점은 첫 메시지부터 연락처를 묻는 사람과 스팸. **무료 범위**: 사실상 전부.

## 3. HelloTalk — 원어민 교정 채팅

문장 단위 교정·번역·음성 메시지. 학습 도구로는 가장 효율적입니다. 편지의 호흡은 없고, 무료는 학습 언어 1개 제한.

## 4. Tandem — 화상·음성 언어 교환

말하기 연습이 목적이면 여기. 매칭 심사가 있어 진지한 학습자 비율이 높습니다. 무료는 기능 일부 제한.

## 5. Penpal World — 단순한 펜팔 매칭

오래된 프로필 기반 매칭. 광고와 오래된 UI를 감수하면 무료로 충분합니다.

## 6. Lettie — 저희 앱

편지는 거리만큼 시간이 걸려 도착합니다(1~24시간). 남이 띄운 편지를 **발견**에서 주워 읽고 답장하며 대화가 시작되고, 편지 안 번역 버튼이 70개 넘는 언어를 처리합니다. 사진 대신 픽셀 캐릭터, 스와이프 없는 하루 몇 장의 매칭. **무료 범위**: 발견 봉투 하루 3장, 편지 띄우기 하루 1통(답장은 제한 없음), 번역 하루 3번(Lettie Plus는 무제한), 캐릭터 16종. 광고를 보면 봉투와 편지를 더 받습니다.

**단점**: 사람이 아직 적습니다. 원하는 나라 사람이 없을 수 있고, 답장이 하루 넘게 걸리기도 합니다. 웹 없이 앱(iOS·안드로이드)으로만 씁니다.

맞는 사람: 언어가 다른 사람과 편지를 주고받고 싶고, 상대를 검색하기보다 편지 한 통에서 시작해 보고 싶은 사람.

## 고르는 법 세 줄

1. **편지 vs 채팅**부터 정하세요. 호흡이 다릅니다.
2. **언어가 다르면** 번역이 어디에 있는지 보세요 — 앱 안(HelloTalk·Lettie)인지, 번역기 왕복인지.
3. **사람 수가 중요하면** InterPals·Slowly가 확실합니다. 작은 곳에서 편지 한 통으로 시작하는 게 괜찮다면 Lettie도 있습니다.

어느 앱이든 첫 편지는 자기소개가 아니라 상대 글에 대한 반응이어야 답장이 옵니다. [첫 편지 예문 7가지](/blog/first-letter-examples-discover)를 보고 시작하세요.

*2026년 10월 기준 공개 정보. 12월 16일에 2022년 9월 서비스를 끝낸 Ablo를 목록에서 빼고 Lettie 번역 무료 범위(하루 3번)를 바로잡았습니다. 12월 31일에 확인하지 못한 Slowly 번역 설명(「번역은 별도」)을 뺐습니다. 각 앱의 무료 범위는 바뀔 수 있습니다. 틀린 부분이 있으면 알려 주세요.*
`,
        contentEn: `
# Best pen-pal apps in 2026 — by what you actually want

> **Disclosure first.** This article is written by the team that makes Lettie, and one of the six apps is ours. So Lettie sits at the end, with its downsides written out. Lettie is still a small app (${COMMUNITY.users} people in ${COMMUNITY.countries} countries as of ${enDate(COMMUNITY.asOf)}). If numbers matter to you, another app will serve you better.

There's no single answer to "which pen-pal app is best" — the person who wants to write letters and the person who wants speaking practice shouldn't get the same recommendation. Sorted by goal, judged on **what the free tier gives you.**

## Summary

| Goal | Apps that fit |
|---|---|
| Slow letters, a long correspondence | Slowly, Lettie |
| Finding someone in a specific country or city, sheer numbers | InterPals, Penpal World |
| Writing corrections, language learning | HelloTalk, Tandem |
| Speaking, video | Tandem, HelloTalk |
| Reading other languages right inside the app | HelloTalk, Lettie |

## 1. Slowly — the original slow-letter app

Defined the genre since 2017. Distance-based delivery, stamp collecting, avatars. Deliberately no dating layer. Years of users mean it's easy to find someone by interest. **Free tier**: most letters and stamps. We couldn't confirm from public information how it handles letter translation.

For: a long correspondence with someone who shares your hobbies.

## 2. InterPals — the biggest pen-pal community

Web-first, around since the 2000s. Fastest way to find someone in a specific country or city. Downsides: WhatsApp requests in the first message, spam. **Free tier**: essentially everything.

## 3. HelloTalk — chat with native-speaker corrections

Sentence-level corrections, translation, voice messages. The most efficient learning tool here. No letter rhythm; free is limited to one target language.

## 4. Tandem — voice and video exchange

If speaking is the goal. Applications are reviewed, so the share of serious learners is high. Some features paid.

## 5. Penpal World — simple pen-pal matching

Profile-based matching that's been around forever. Free is plenty if you can live with ads and a dated UI.

## 6. Lettie — ours

Letters take longer the farther they travel (1–24 hours). You pick up letters strangers released in **Discover**, reply, and a conversation begins; a translate button inside the letter covers 70+ languages. Pixel characters instead of photos, a few introductions a day, no swiping. **Free tier**: three Discover envelopes a day, one released letter a day (replies unlimited), 3 translations a day (unlimited with Lettie Plus), 16 characters. Watching an ad gets you more envelopes and letters.

**Downsides**: still few people. There may be no one from the country you want, and replies can take more than a day. App only (iOS and Android), no web version.

For: people who want to write with someone in another language and would rather start from one letter than search a directory.

## How to choose, in three lines

1. Decide **letters vs chat** first. The rhythm is different.
2. If languages differ, check **where translation lives** — in the app (HelloTalk · Lettie) or a round trip through a translator.
3. **If numbers matter**, InterPals and Slowly are the safe picks. If starting small from one letter suits you, there's Lettie.

Whichever app, a first letter that gets a reply is a reaction to what they wrote, not a bio. Start with [7 first-letter examples](/en/blog/first-letter-examples-discover).

*Public information as of October 2026. On December 16 we removed Ablo, which shut down in September 2022, and corrected Lettie's free translation limit (3 a day). On December 31 we removed a claim about Slowly's translation ("translation is separate") that we couldn't confirm. Free tiers change. Tell us if something is wrong.*
`,
    },
    'what-is-a-pen-pal': {
        id: 'what-is-a-pen-pal',
        title: '펜팔이란? 뜻과 유래, 요즘 펜팔은 이렇게 한다',
        titleEn: 'What Is a Pen Pal? Meaning, Origin and How People Do It Now',
        seoTitle: '펜팔 뜻: 펜팔이란 무엇이고 요즘은 어떻게 할까',
        seoTitleEn: 'Pen Pal Meaning: What a Pen Pal Is and How It Works Today',
        description: '펜팔은 편지를 주고받으며 사귀는 먼 곳의 친구입니다. 말의 유래, 채팅·언어 교환과 다른 점, 손편지와 앱 펜팔의 차이, 시작하는 법을 정리했습니다.',
        descriptionEn: 'Pen pal meaning: a friend you get to know by exchanging letters, usually far away. Pen pal, penpal or pen-pal, what it means on dating apps, and how to start.',
        date: '2026-10-03',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/key-ko-s2.png',
        author: 'Lettie',
        keywords: ['펜팔 뜻', '펜팔이란', '펜팔', '펜프렌드', '펜팔 하는 법', '펜팔 시작', '외국인 펜팔', '펜팔 앱'],
        keywordsEn: ['pen pal meaning', 'what is a pen pal', 'pen pals meaning', 'pen pal definition', 'penpal or pen pal', 'pen pal meaning in dating', 'pen pal relationship', 'pen friend vs pen pal', 'how to get a pen pal'],
        faq: [
            { q: '펜팔은 무슨 뜻인가요?', a: '펜팔(pen pal)은 편지를 주고받으며 사귀는 친구, 대개 멀리 사는 친구를 뜻합니다. 영어 pen(펜)과 pal(친구)을 합친 말로, 얼굴보다 글로 먼저 서로를 알아 간다는 점이 특징입니다.' },
            { q: '펜팔과 펜프렌드는 다른 말인가요?', a: '같은 뜻입니다. Online Etymology Dictionary에 따르면 pen-friend가 1919년에 먼저 기록됐고 pen pal(1931년 기록)이 점차 그 자리를 대신했습니다. 영국에서는 지금도 pen friend라고 많이 씁니다.' },
            { q: '요즘도 펜팔을 하나요?', a: '합니다. 주소를 주고받아 우편으로 손편지를 보내는 방식, 펜팔 사이트에서 메시지를 주고받는 방식, 그리고 편지가 거리만큼 시간이 걸려 도착하는 느린 편지 앱(Slowly, Lettie 등)이 함께 쓰입니다.' },
            { q: '펜팔은 데이팅과 다른가요?', a: '다릅니다. 펜팔은 편지로 사귀는 우정과 교류가 목적입니다. Lettie도 데이팅 앱이 아니라 펜팔 앱으로, 사진 대신 픽셀 캐릭터로 시작하고 스와이프가 없습니다.' },
            { q: '외국어를 못해도 외국인 펜팔을 할 수 있나요?', a: `할 수 있습니다. 번역이 붙은 펜팔 앱을 쓰면 각자 자기 언어로 쓰고 읽습니다. Lettie는 편지 안의 번역 버튼으로 70개 넘는 언어를 번역하고, 하루 ${FACTS.translateFreePerDay}번은 무료입니다.` },
        ],
        faqEn: [
            { q: 'What does pen pal mean?', a: 'A pen pal is a friend you get to know by exchanging letters, usually someone who lives far away. The word joins pen and pal, and the defining trait is that you know each other through writing before anything else.' },
            { q: 'Is pen pal one word or two?', a: 'Dictionaries such as Cambridge and Vocabulary.com list it as two words, pen pal. Penpal and pen-pal are common variants, and the plural is pen pals.' },
            { q: 'What does pen pal mean in dating?', a: 'On dating apps, people sometimes call a match who keeps messaging but never suggests meeting a pen pal. That is informal slang, not a dictionary sense; the dictionary meaning is a friend you write to.' },
            { q: 'Is a pen friend the same as a pen pal?', a: 'Yes. The Online Etymology Dictionary records pen-friend from 1919 and pen pal from 1931; pen pal gradually took over, while British English still often says pen friend.' },
            { q: 'Do people still have pen pals?', a: 'Yes. Some trade postal addresses and send handwritten letters, some message on pen pal websites, and some use slow-letter apps such as Slowly or Lettie, where a letter takes time to arrive depending on distance.' },
            { q: 'Is a pen pal the same as online dating?', a: 'No. Pen pals write for friendship and cultural exchange. Lettie is a pen pal app, not a dating app: profiles start as pixel characters instead of photos, and there is no swiping.' },
            { q: 'Can I have a foreign pen pal if I do not speak their language?', a: `Yes. With a pen pal app that has translation built in, each person writes and reads in their own language. Lettie translates letters into 70+ languages with a button inside the letter, free ${FACTS.translateFreePerDay} times a day.` },
        ],
        content: `
# 펜팔이란?

**펜팔(pen pal)은 편지를 주고받으며 사귀는 친구, 대개 멀리 사는 친구를 뜻합니다.** 영어 pen(펜)과 pal(친구)을 합친 말이고, 얼굴을 보기 전에 글로 먼저 서로를 알아 간다는 점이 보통의 친구 관계와 다릅니다.

## 펜팔의 뜻과 유래

- **뜻**: 정기적으로 편지를 주고받는 친구나 상대. 처음에는 우편으로 손편지를 주고받는 사이를 가리켰고, 지금은 앱이나 사이트로 편지를 쓰는 사이도 펜팔이라고 부릅니다.
- **유래**: Online Etymology Dictionary에 따르면 *pen-friend*가 1919년에 먼저 기록됐고, *pen pal*은 1931년 기록이 남아 있으며 점차 pen-friend를 대신했습니다. 사전마다 첫 기록 연도는 조금씩 다릅니다.
- **지역 차이**: 미국은 주로 pen pal, 영국은 지금도 pen friend를 많이 씁니다. 한국에서는 '펜팔'을 그대로 외래어로 씁니다.

## 펜팔은 무엇이 다른가

| | 펜팔 | 메신저 채팅 | 언어 교환 앱 | 데이팅 앱 |
|---|---|---|---|---|
| 속도 | 느림 (편지 한 통씩) | 즉시 | 즉시 | 즉시 |
| 목적 | 우정·교류 | 이미 아는 사이의 대화 | 외국어 연습 | 연애 상대 찾기 |
| 첫 인상 | 글 | 이름·사진 | 사용 언어 | 사진 |
| 대화 길이 | 한 번에 길게 | 짧게 여러 번 | 짧게 여러 번 | 짧게 여러 번 |

펜팔의 핵심은 **기다림**입니다. 답장이 바로 오지 않으니 한 통에 더 많은 생각을 담게 되고, 그래서 짧은 메시지로는 잘 나오지 않는 이야기가 오갑니다.

## 요즘 펜팔은 이렇게 한다

| 방식 | 예 | 도착까지 | 좋은 점 | 아쉬운 점 |
|---|---|---|---|---|
| 우편 손편지 | 국제 우편 | 나라에 따라 며칠~몇 주 | 손글씨·우표·실물 | 주소를 알려 줘야 하고 우편 요금이 든다 |
| 펜팔 사이트 | InterPals 같은 사이트 | 즉시 | 사람이 많다 | 채팅처럼 짧아지기 쉽다 |
| 느린 편지 앱 | Slowly, Lettie | 거리만큼 (Lettie는 ${FACTS.deliveryHours.min}~${FACTS.deliveryHours.max}시간) | 주소 공개 없이 편지의 기다림 | 앱마다 규칙이 다르다 |

느린 편지 앱 두 개를 자세히 비교한 글은 [Lettie vs Slowly](/blog/lettie-vs-slowly), 펜팔 앱 전체 비교는 [2026 펜팔 앱 비교](/blog/best-penpal-apps-2026)에 있습니다.

## 레티에서는 이렇게 한다

Lettie는 저희가 만든 [펜팔 앱](/penpal-app)입니다. 펜팔을 앱으로 옮기면서 편지의 기다림은 남기고 주소 교환은 뺐습니다.

- **편지는 거리만큼 걸려 도착합니다.** 두 나라 사이 거리로 도착 시간이 정해지고, 같은 나라는 1~2시간, 지구 반대편은 최대 ${FACTS.deliveryHours.max}시간입니다. 도시별 시간은 [편지 배달 시간표](/blog/letter-delivery-time-by-distance)에 있습니다.
- **첫 편지는 주워서 시작합니다.** 누구에게랄 것 없이 띄운 편지가 봉투로 떠 있고, 하루 한 번 새 봉투 ${FACTS.discoverEnvelopesPerDay}장이 무료로 옵니다. 마음에 드는 편지에 답장하면 둘만의 편지가 시작됩니다.
- **언어가 달라도 됩니다.** 편지 안의 번역 버튼으로 70개 넘는 언어를 번역하고, 하루 ${FACTS.translateFreePerDay}번은 무료입니다.
- **실제 규모**: ${koDate(LETTER_MAP.asOf)} 기준, 레티에서 사람끼리 주고받은 편지는 ${LETTER_MAP.countries}개 나라 사이 ${LETTER_MAP.letters}통입니다. 나라와 경로는 [레티 편지 지도](/letter-map)에서 볼 수 있습니다.

## 펜팔을 시작하는 법

1. **목적을 정합니다.** 외국어 연습인지, 다른 나라의 일상이 궁금한지, 그냥 오래 편지를 쓸 친구가 필요한지에 따라 고를 곳이 달라집니다.
2. **안전부터 챙깁니다.** 집 주소·전화번호·금전 이야기는 처음에 꺼내지 않습니다. 자세한 기준은 [안전한 펜팔 가이드](/blog/pen-pal-safety-guide)에 정리했습니다.
3. **첫 문장은 장면 하나로 씁니다.** 자기소개보다 지금 이 편지를 쓰는 장면이 답장을 부릅니다. [편지 첫 문장 예시](/blog/how-to-start-penpal)를 참고하세요.
4. **답장 간격을 받아들입니다.** 펜팔은 하루에 몇 통씩 주고받는 대화가 아닙니다. 기다리는 동안 다음 편지에 쓸 일이 쌓입니다.
5. **세 번째 편지를 넘깁니다.** 많은 펜팔이 세 번째 편지 즈음에 끊깁니다. 넘기는 방법은 [펜팔 대화가 끊기지 않게 하는 법](/blog/keep-a-pen-pal-conversation-going)에 있습니다.

---

*출처: Online Etymology Dictionary "pen-pal" 항목, 위키백과 "Pen pal". 레티 수치는 앱 데이터베이스 집계(${koDate(LETTER_MAP.asOf)}).*
`,
        contentEn: `
# What Is a Pen Pal?

**A pen pal is a friend you get to know by exchanging letters, usually someone who lives far away.** The word joins *pen* and *pal*, and what sets it apart from other friendships is the order: you know each other through writing before you know each other's faces.

## Meaning and origin

- **Meaning**: a friend or contact with whom you keep up a regular correspondence. It first meant people trading handwritten letters by post; today people writing through apps and websites are called pen pals too.
- **Origin**: the Online Etymology Dictionary records *pen-friend* from 1919 and *pen pal* from 1931, with pen pal gradually replacing the older word. Dictionaries give slightly different first dates.
- **Regional use**: American English mostly says pen pal; British English still often says pen friend.

## Pen pal, penpal or pen-pal?

**Pen pal is two words in the dictionary.** Cambridge and Vocabulary.com both list *pen pal* as a noun, and Cambridge gives *pen friend* as the British form. *Penpal* and *pen-pal* are common variants that mean the same thing; Wikipedia's article opens with all of them.

| Form | What it is |
|---|---|
| pen pal | Dictionary spelling, mostly American |
| pen pals | Plural: two or more people who write to each other |
| penpal, pen-pal | Common variants, same meaning |
| pen friend, penfriend | British form, same meaning |

## What a pen pal relationship is

A pen pal relationship is a friendship kept up mainly through letters. The two people usually start as strangers, often live in different countries, and may never meet. What holds it together is a steady exchange: each letter answers the last one and leaves something for the next. Many last a few letters; some last for years.

## Pen pal meaning in dating

On dating apps, people sometimes use *pen pal* for a match who keeps messaging but never suggests meeting, and *pen palling* for that stuck stage. That is informal slang, not a dictionary sense. In its ordinary meaning a pen pal is a friend you write to, and Lettie uses it that way: it is a pen pal app for friendship, not a dating app.

## How a pen pal differs from chat

| | Pen pal | Messaging | Language-exchange app | Dating app |
|---|---|---|---|---|
| Pace | Slow (one letter at a time) | Instant | Instant | Instant |
| Purpose | Friendship and exchange | Talking with people you know | Practising a language | Finding a partner |
| First impression | Writing | Name and photo | Languages spoken | Photos |
| Message length | Long, one at a time | Short, many | Short, many | Short, many |

The heart of a pen pal is the **wait**. Because a reply does not come instantly, each letter carries more thought, and stories come out that rarely surface in quick messages.

## How people do it now

| Way | Example | Time to arrive | Good at | Trade-off |
|---|---|---|---|---|
| Postal letters | International mail | Days to weeks, by country | Handwriting, stamps, a real object | You share a home address and pay postage |
| Pen pal websites | Sites like InterPals | Instant | Lots of people | Tends to shrink into chat |
| Slow-letter apps | Slowly, Lettie | By distance (Lettie: ${FACTS.deliveryHours.min}–${FACTS.deliveryHours.max} hours) | The wait of a letter, no address shared | Each app has its own rules |

For a closer look at the two slow-letter apps, see [Lettie vs Slowly](/en/blog/lettie-vs-slowly); for the wider field, see [the best pen pal apps in 2026](/en/blog/best-penpal-apps-2026).

## How it works on Lettie

Lettie is the [pen pal app](/en/penpal-app) we make. Moving pen pals into an app, we kept the wait of a letter and dropped the address exchange.

- **Letters take time, by distance.** Delivery time is set by the distance between two countries: one to two hours within a country, up to ${FACTS.deliveryHours.max} hours across the world. Times by city are in [the letter delivery timetable](/en/blog/letter-delivery-time-by-distance).
- **Your first letter is one you pick up.** Letters released to no one in particular float as envelopes, and ${FACTS.discoverEnvelopesPerDay} new ones arrive free once a day. Reply to one you like and a correspondence for two begins.
- **No shared language needed.** A translate button inside each letter covers 70+ languages, free ${FACTS.translateFreePerDay} times a day.
- **Real scale**: as of ${enDate(LETTER_MAP.asOf)}, people on Lettie have exchanged ${LETTER_MAP.letters} letters between ${LETTER_MAP.countries} countries. Countries and routes are on [the Lettie letter map](/en/letter-map).

## How to start

1. **Decide what you want.** Language practice, a window into daily life somewhere else, or simply someone to write to for a long time: each points to a different place.
2. **Start safe.** Keep your home address, phone number and anything about money out of early letters. The details are in [our pen pal safety guide](/en/blog/pen-pal-safety-guide).
3. **Open with a scene.** A moment from your day gets more replies than a self-introduction. See [first lines that work](/en/blog/how-to-start-penpal).
4. **Accept the gaps.** A pen pal is not a conversation of several messages a day. While you wait, things to write about pile up.
5. **Get past the third letter.** Many pen pals fade around the third letter. How to get past it: [keeping a pen pal conversation going](/en/blog/keep-a-pen-pal-conversation-going).

---

*Sources: Online Etymology Dictionary, "pen-pal"; Cambridge Dictionary and Vocabulary.com, "pen pal"; Wikipedia, "Pen pal". Lettie figures are counted from the app database (${enDate(LETTER_MAP.asOf)}).*
`,
    },
    'lettie-stamps-guide': {
        id: 'lettie-stamps-guide',
        title: '펜팔 앱 우표 모으는 법 — 레티 우표 6가지와 얻는 법',
        titleEn: 'Pen pal app stamps: the 6 kinds of Lettie stamps and how to get each',
        seoTitle: '레티 우표 모으는 법 — 우표 6가지와 얻는 법 (2026)',
        seoTitleEn: 'Lettie Stamps: 6 Kinds and How to Get Each (2026)',
        description: '레티 편지에 붙는 우표는 여섯 가지 길로 모입니다. 무료 기본 우표, 젬 10개 우표 뽑기, 103개 나라 우표 가게, 여권 도장 우표, 편지 한 통이면 받는 기념일 우표, 답장 보상 우표까지 정리했습니다.',
        descriptionEn: 'Lettie stamps come six ways: free default stamps, the 10-gem stamp draw, a shop of 103 country stamps, passport stamps, free holiday stamps and reply rewards.',
        date: '2026-10-18',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/stamps-hero.jpg',
        author: 'Lettie',
        keywords: ['펜팔 우표', '우표 모으기 앱', '레티 우표', '우표 뽑기', '우표 가게', '기념 우표', '편지 우표 앱', 'Lettie 우표'],
        keywordsEn: ['pen pal app stamps', 'stamp collecting app', 'Lettie stamps', 'digital stamps letters', 'stamp draw', 'country stamps pen pal', 'holiday stamps'],
        faq: [
            { q: '레티 우표는 돈을 내야 하나요?', a: `아니요. 기본 우표, 기념일 우표, 여권 도장과 함께 받는 나라 우표, 답장 보상 우표는 무료입니다. 우표 뽑기(젬 ${FACTS.stampDrawGems}개)와 우표 가게의 나라 우표(젬 ${FACTS.countryStampGems}개)만 젬을 씁니다.` },
            { q: '같은 우표가 또 나오나요?', a: '우표 뽑기는 뽑을 때마다 그림을 새로 그립니다. 우표 가게의 나라 우표는 나라마다 한 가지 그림이고, 이미 가진 나라 우표는 다시 살 수 없습니다.' },
            { q: '상대도 내가 붙인 우표를 보나요?', a: '네. 고른 우표는 내가 보내는 편지 봉투에 붙어 함께 도착하고, 상대의 「받은 우표」 앨범에 남습니다.' },
            { q: '우표를 뽑았는데 그림이 나오지 않았어요.', a: '그림을 만들지 못하면 젬은 쓰이지 않습니다. 잠시 뒤 다시 뽑아 보세요. 그림 우표는 최신 버전 앱에서 그림으로 보입니다.' },
        ],
        faqEn: [
            { q: 'Do Lettie stamps cost money?', a: `No. Default stamps, holiday stamps, the country stamp that comes with a passport stamp, and reply-reward stamps are free. Only the stamp draw (${FACTS.stampDrawGems} gems) and country stamps from the shop (${FACTS.countryStampGems} gems) use gems.` },
            { q: 'Can I get the same stamp twice?', a: 'The stamp draw paints a new picture every time. Shop stamps have one design per country, and you can’t buy a country stamp you already own.' },
            { q: 'Does my pen pal see the stamp I chose?', a: 'Yes. The stamp you pick goes on the envelope of the letters you send, arrives with them, and stays in your pen pal’s “Stamps received” album.' },
            { q: 'I drew a stamp but no picture appeared.', a: 'If the picture can’t be made, no gems are used. Try again in a moment. Picture stamps show as pictures in the latest version of the app.' },
        ],
        content: `
# 펜팔 앱 우표 모으는 법 — 레티 우표 6가지

레티(Lettie)의 우표는 편지 봉투에 붙어 상대에게 함께 도착합니다. 모으는 길은 여섯 가지입니다. 처음부터 가진 **기본 우표**, 젬 ${FACTS.stampDrawGems}개로 뽑는 **그림 우표**, 우표 가게의 **나라 우표**(${FACTS.countryStamps}개 나라·젬 ${FACTS.countryStampGems}개), 여권 도장과 함께 받는 **여권 우표**, 편지 한 통이면 받는 **기념일 우표**, 그리고 **답장 보상 우표**입니다.

## 한눈에 보기

| 우표 | 얻는 법 | 비용 |
|---|---|---|
| 기본 우표 | 가입하면 내 나라 우표와 계절 우표가 있습니다 | 무료 |
| 뽑기 우표 | 우표 가게 첫 칸 「우표 뽑기」 — 뽑을 때마다 새로 그린 픽셀 그림 | 젬 ${FACTS.stampDrawGems}개 |
| 나라 우표 | 우표 가게에서 ${FACTS.countryStamps}개 나라 중 골라 사기 | 젬 ${FACTS.countryStampGems}개 |
| 여권 우표 | 한 나라 사람들과 ${FACTS.passport.minTotal}통 이상(각자 ${FACTS.passport.minEach}통 이상) 주고받으면 [여권 도장](/blog/lettie-passport-guide)과 함께 | 무료 |
| 기념일 우표 | [기념일 기간](/blog/lettie-holiday-stamps-2026)에 편지 한 통 보내기 | 무료 |
| 답장 보상 우표 | 첫 정성 답장 · 정성 답장 10통 · 5개 나라에 정성 답장 | 무료 |

## 우표는 어디에 쓰이나

- **편지에 붙습니다.** 고른 우표가 내가 보내는 편지와 경유지 인사에 붙고, 받는 사람은 봉투에서 그 우표를 봅니다.
- **받은 우표가 쌓입니다.** 받은 편지에 붙어 온 우표는 「받은 우표」 앨범에 모이고, 같은 우표를 몇 번 받았는지도 보입니다.
- **칭호가 됩니다.** 우표로 얻는 [여권 칭호](/blog/lettie-passport-guide)가 네 개 있습니다(아래).

## 우표 뽑기

우표 가게의 첫 칸입니다. 젬 ${FACTS.stampDrawGems}개로 한 장을 뽑으면 ${FACTS.stampDrawSubjects}가지 소재 가운데 하나를 픽셀 그림으로 새로 그려 줍니다. 그림에는 글자·숫자·국기·로고를 넣지 않습니다. 그림을 만들지 못하면 젬은 쓰이지 않고, 하루 ${FACTS.stampDrawPerDay}번까지 뽑을 수 있습니다. 뽑은 우표는 다음 편지부터 붙습니다.

## 우표 가게의 나라 우표

${FACTS.countryStamps}개 나라의 우표를 젬 ${FACTS.countryStampGems}개씩에 팝니다. 이미 가진 나라 우표는 다시 살 수 없고, 산 우표는 다음 편지부터 붙습니다. 친구가 사는 나라의 우표를 붙여 보내는 사람이 많습니다.

## 젬 없이 모으는 법

1. **기념일 우표** — 할로윈·크리스마스·설날 같은 기념일 기간에 편지 한 통을 보내면 한 장씩 무료로 들어옵니다. 일정은 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.
2. **여권 우표** — 한 나라 사람들과 편지를 ${FACTS.passport.minTotal}통 넘게 주고받으면 여권 도장과 함께 그 나라 우표가 옵니다.
3. **답장 보상** — 상대 편지에 처음 정성 들여 답하면(공백 빼고 40자 이상, 한중일 글자가 절반 이상이면 20자 이상) 젬을 받고, 첫 정성 답장·정성 답장 10통·5개 나라에 정성 답장을 채우면 기념 우표가 하나씩 옵니다. 모은 젬으로 우표를 뽑을 수도 있습니다.

## 우표로 얻는 칭호

${PASSPORT_TITLES.filter((t) => t[5] === '우표').map((t) => `- **${t[1]}** — ${t[3]}`).join('\n')}

모은 우표로 세는 칭호(우표 수집가·작은 우표 박물관)는 뽑기·가게·기념일·답장 보상·여권으로 받은 우표만 셉니다. 처음부터 가진 기본 우표는 세지 않습니다.

## 숫자로 보는 기념 우표

2026년 세계 우편의 날(10월 9일 전후 일주일) 기념 우표는 **${PASSPORT_STATS.worldPostDayStampHolders}명**이 받았습니다(${koDate(PASSPORT_STATS.asOf)} 레티 집계).

---

*우표 가격과 한도는 ${koDate(PASSPORT_STATS.asOf)} 앱 기준입니다. 레티가 처음이라면 [레티 펜팔 앱 소개](/penpal-app)부터 보세요.*
`,
        contentEn: `
# Pen pal app stamps: the 6 kinds of Lettie stamps

On Lettie, the stamp you choose goes on your letter's envelope and arrives with it. There are six ways to collect stamps: the **default stamps** you start with, **picture stamps** from the ${FACTS.stampDrawGems}-gem draw, **country stamps** from the shop (${FACTS.countryStamps} countries, ${FACTS.countryStampGems} gems each), **passport stamps** that come with a country stamp in your passport, free **holiday stamps** for sending one letter, and **reply-reward stamps**.

## At a glance

| Stamp | How to get it | Cost |
|---|---|---|
| Default stamps | Your own country's stamp and a season stamp, from sign-up | Free |
| Drawn stamps | "Draw a stamp", the first cell of the stamp shop — a newly painted pixel picture each time | ${FACTS.stampDrawGems} gems |
| Country stamps | Pick from ${FACTS.countryStamps} countries in the stamp shop | ${FACTS.countryStampGems} gems |
| Passport stamps | Exchange ${FACTS.passport.minTotal}+ letters with people from one country (at least ${FACTS.passport.minEach} each way) and it comes with your [passport stamp](/en/blog/lettie-passport-guide) | Free |
| Holiday stamps | Send one letter during a [holiday window](/en/blog/lettie-holiday-stamps-2026) | Free |
| Reply-reward stamps | Your first thoughtful reply · 10 thoughtful replies · thoughtful replies to 5 countries | Free |

## What stamps are for

- **They go on your letters.** Your chosen stamp goes on the letters you send and on your stopover greetings, and your pen pal sees it on the envelope.
- **Stamps you receive pile up.** Stamps on letters you receive collect in your "Stamps received" album, with a count for each.
- **They earn titles.** Four [passport titles](/en/blog/lettie-passport-guide) come from stamps (below).

## The stamp draw

It's the first cell of the stamp shop. For ${FACTS.stampDrawGems} gems you get one stamp, newly painted in pixel art from one of ${FACTS.stampDrawSubjects} subjects. The pictures never contain words, numbers, flags or logos. If the picture can't be made, no gems are used. You can draw up to ${FACTS.stampDrawPerDay} times a day, and a drawn stamp goes on your letters from the next one on.

## Country stamps in the shop

The shop sells stamps for ${FACTS.countryStamps} countries at ${FACTS.countryStampGems} gems each. You can't buy one you already own, and a bought stamp goes on your letters from the next one on. Many people send the stamp of the country their pen pal lives in.

## Collecting stamps without gems

1. **Holiday stamps** — send one letter during a holiday window such as Halloween, Christmas or Lunar New Year and a stamp arrives for free. Dates are in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).
2. **Passport stamps** — exchange more than ${FACTS.passport.minTotal} letters with people from one country and that country's stamp arrives with your passport stamp.
3. **Reply rewards** — your first thoughtful reply in a conversation (at least 40 characters not counting spaces, or 20 if half or more of the characters are Chinese, Japanese or Korean) earns gems, and reaching your first thoughtful reply, 10 thoughtful replies and thoughtful replies to 5 countries each brings a commemorative stamp. You can also spend the gems on the draw.

## Titles you earn with stamps

${PASSPORT_TITLES.filter((t) => t[5] === '우표').map((t) => `- **${t[2]}** — ${t[4]}`).join('\n')}

The collection titles (Stamp Collector, Little Stamp Museum) count stamps from the draw, the shop, holidays, reply rewards and the passport. The default stamps you start with don't count.

## Holiday stamps in numbers

**${PASSPORT_STATS.worldPostDayStampHolders} people** received the 2026 World Post Day stamp (the week around October 9), counted by Lettie on ${enDate(PASSPORT_STATS.asOf)}.

---

*Prices and limits are as of the app on ${enDate(PASSPORT_STATS.asOf)}. New to Lettie? Start with [the Lettie pen pal app](/en/penpal-app).*
`,
    },
    'lettie-passport-guide': {
        id: 'lettie-passport-guide',
        title: '레티 여권 — 나라 도장 받는 법과 칭호 20개 총정리',
        titleEn: 'Lettie Passport: how to earn country stamps and all 20 titles',
        seoTitle: '레티 여권 도장 받는 법과 칭호 20개 (2026)',
        seoTitleEn: 'Lettie Passport: Country Stamps and 20 Titles (2026)',
        description: `레티 여권 도장은 한 나라 사람들과 편지를 ${FACTS.passport.minTotal}통 이상, 각자 ${FACTS.passport.minEach}통 이상 주고받으면 찍히고 그 나라 우표도 함께 옵니다. 여섯 대륙, 칭호 20개의 조건과 등급, 실제로 도장이 찍힌 나라 순위까지.`,
        descriptionEn: 'A Lettie passport stamp needs 5+ letters with people from one country, at least 2 each way, and brings that country’s stamp. All 20 titles, six continents and real stamp counts.',
        date: '2026-10-18',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/app-passport-ko.jpg',
        author: 'Lettie',
        keywords: ['레티 여권', '펜팔 여권', '나라 도장', '펜팔 칭호', '외국 친구 나라 모으기', 'Lettie 여권', '펜팔 앱 여권 도장'],
        keywordsEn: ['Lettie passport', 'pen pal passport', 'pen pal country stamps', 'pen pal app titles', 'collect countries pen pal', 'Lettie titles'],
        faq: [
            { q: '몇 통을 주고받아야 여권 도장이 찍히나요?', a: `한 나라 사람들과 편지를 합계 ${FACTS.passport.minTotal}통 이상, 그중 내가 ${FACTS.passport.minEach}통 이상·상대가 ${FACTS.passport.minEach}통 이상 주고받으면 그 나라 도장이 찍힙니다. 도착한 편지만 셉니다.` },
            { q: '같은 나라의 다른 사람과 쓴 편지도 합쳐지나요?', a: '네. 같은 나라 사람이라면 여러 사람과 주고받은 편지를 모두 합해 셉니다.' },
            { q: '칭호는 어디에 보이나요?', a: '얻은 칭호 가운데 하나를 골라 달면 편지와 프로필의 이름 아래에 보입니다. 칭호는 살 수 없고 모으기만 할 수 있습니다.' },
            { q: '칭호가 7개만 보여요.', a: '앱 2.0.26보다 옛 버전에서는 칭호 7개만 보이고 나머지 13개는 주어지지 않습니다. 앱을 최신 버전으로 업데이트하세요.' },
        ],
        faqEn: [
            { q: 'How many letters does a passport stamp take?', a: `Exchange at least ${FACTS.passport.minTotal} letters in total with people from one country, with at least ${FACTS.passport.minEach} from you and ${FACTS.passport.minEach} from them, and that country is stamped. Only delivered letters count.` },
            { q: 'Do letters with different people from the same country add up?', a: 'Yes. Letters with everyone from the same country count together.' },
            { q: 'Where does my title show?', a: 'Pick one of the titles you’ve earned and it shows under your name on your letters and profile. Titles can’t be bought, only earned.' },
            { q: 'I only see 7 titles.', a: 'App versions older than 2.0.26 show only 7 titles and don’t award the other 13. Update the app to the latest version.' },
        ],
        content: `
# 레티 여권 — 나라 도장 받는 법과 칭호 20개

레티(Lettie) 여권에는 편지를 주고받은 나라의 도장이 찍힙니다. **한 나라 사람들과 편지를 합계 ${FACTS.passport.minTotal}통 이상, 그중 내가 ${FACTS.passport.minEach}통 이상·상대가 ${FACTS.passport.minEach}통 이상** 주고받으면 그 나라 도장과 그 나라 우표를 함께 받습니다. 칭호는 모두 ${FACTS.passport.titles}개이고, 하나를 골라 이름 아래에 달 수 있습니다.

## 도장이 찍히는 규칙

- **나라 단위로 합칩니다.** 같은 나라 사람이라면 여러 사람과 주고받은 편지를 모두 더합니다.
- **도착한 편지만 셉니다.** 아직 날아가는 편지는 도착한 뒤에 들어갑니다.
- **발견에서 시작한 대화**는 상대가 띄운 첫 편지도 한 통으로 셉니다.
- **내 나라는 도장이 없습니다.** 외국 사람과의 편지만 셉니다.
- **사라지지 않습니다.** 여권을 열 때 계산되고, 한 번 찍힌 도장은 계속 남습니다.
- **그 나라 우표가 함께 옵니다.** 그림이 있는 ${FACTS.countryStamps}개 나라는 도장과 함께 우표도 들어옵니다(이미 가진 우표면 도장만). 우표 이야기는 [레티 우표 모으는 법](/blog/lettie-stamps-guide)에 있습니다.

## 여섯 대륙

여권에는 아시아·유럽·아프리카·북아메리카·남아메리카·오세아니아 여섯 칸이 있습니다. 그 대륙 나라의 도장이 하나라도 있으면 칸에 불이 켜지고, 세 대륙이면 「대륙을 잇는 사람」, 여섯 대륙을 모두 채우면 「여섯 대륙의 친구」 칭호를 받습니다.

## 칭호 ${FACTS.passport.titles}개

| 분류 | 칭호 | 조건 | 등급 |
|---|---|---|---|
${PASSPORT_TITLES.map((t) => `| ${t[5]} | ${t[1]} | ${t[3]} | ${t[6]} |`).join('\n')}

칭호는 살 수 없고 모으기만 합니다. 얻은 칭호 가운데 하나를 달면 편지와 프로필의 이름 아래에 보입니다. 앱 2.0.26보다 옛 버전에서는 칭호가 7개만 보이니 업데이트하세요.

## 여권을 카드로 공유하기

최신 버전 앱에서는 여권 표지의 공유 버튼으로 내 도장·칭호·편지 수를 담은 카드를 만들어 SNS에 올릴 수 있습니다. 편지 내용이나 상대 이름은 들어가지 않습니다.

## 도장을 모으는 현실적인 방법

1. **여러 나라 편지에 답하기** — 발견에서 줍는 편지는 여러 나라에서 옵니다. 한 나라에 몰리지 않게 답해 보세요.
2. **세 통째를 넘기기** — 도장은 각자 두 통 이상이 필요합니다. 대화가 세 통째에 끊기지 않게 하는 법은 [펜팔 대화를 이어 가는 법](/blog/keep-a-pen-pal-conversation-going)에 있습니다.
3. **기다리는 쪽이라면 한 번 더** — 내 편지가 도착하고 3일이 지나도 답이 없으면 한 통을 더 보낼 수 있습니다.

## 숫자로 보는 레티 여권

${koDate(PASSPORT_STATS.asOf)} 기준 **${PASSPORT_STATS.holders}명**이 **${PASSPORT_STATS.countries}개 나라**에서 여권 도장 **${PASSPORT_STATS.stamps}개**를 받았습니다. 도장이 가장 많이 찍힌 나라는 ${PASSPORT_STATS.top.map((t) => `${t[1]}(${t[2]}개)`).join(', ')} 순입니다.

---

*규칙과 칭호는 ${koDate(PASSPORT_STATS.asOf)} 앱·서버 기준이고, 숫자는 레티 데이터베이스 집계(운영·시험 계정 제외)입니다.*
`,
        contentEn: `
# Lettie Passport: how to earn country stamps and all 20 titles

Your Lettie passport is stamped with the countries you exchange letters with. **Exchange at least ${FACTS.passport.minTotal} letters in total with people from one country — at least ${FACTS.passport.minEach} from you and ${FACTS.passport.minEach} from them** — and you get that country's passport stamp along with its postage stamp. There are ${FACTS.passport.titles} titles, and you can wear one under your name.

## How a country gets stamped

- **It adds up by country.** Letters with everyone from the same country count together.
- **Only delivered letters count.** A letter still in flight counts once it arrives.
- **Conversations started in Discover** count the floated letter that started them as one letter.
- **Your own country isn't stamped.** Only letters with people abroad count.
- **Stamps are permanent.** The passport is updated when you open it, and a stamp stays once it's there.
- **The country's postage stamp comes with it.** For the ${FACTS.countryStamps} countries with stamp art, the stamp arrives with the passport stamp (if you already own it, you get the passport stamp only). More in [Lettie stamps](/en/blog/lettie-stamps-guide).

## Six continents

The passport has six cells: Asia, Europe, Africa, North America, South America and Oceania. A cell lights up with any stamp from that continent. Three continents earn "Continent Connector"; all six earn "Friend of Six Continents".

## The ${FACTS.passport.titles} titles

| Group | Title | How to earn it | Tier |
|---|---|---|---|
${PASSPORT_TITLES.map((t) => `| ${({ '여행': 'Travel', '우정': 'Friendship', '편지': 'Letters', '우표': 'Stamps' } as Record<string, string>)[t[5]]} | ${t[2]} | ${t[4]} | ${t[6]} |`).join('\n')}

Titles can't be bought, only earned. The one you wear shows under your name on your letters and profile. App versions older than 2.0.26 show only 7 titles, so update the app.

## Share your passport as a card

In the latest version of the app, the share button on the passport cover makes a card with your stamps, title and letter count to post on social media. It never includes letter text or anyone's name.

## Realistic ways to collect stamps

1. **Reply to letters from different countries** — envelopes in Discover come from all over. Spread your replies instead of staying with one country.
2. **Get past the third letter** — a stamp needs at least two letters from each side. See [how to keep a pen pal conversation going](/en/blog/keep-a-pen-pal-conversation-going).
3. **If you're the one waiting, send one more** — if three days pass after your letter arrives with no reply, you can send one more letter.

## Lettie passports in numbers

As of ${enDate(PASSPORT_STATS.asOf)}, **${PASSPORT_STATS.holders} people** have earned **${PASSPORT_STATS.stamps} passport stamps** across **${PASSPORT_STATS.countries} countries**. The most-stamped countries so far: ${PASSPORT_STATS.top.map((t) => `${t[0]} (${t[2]})`).join(', ')}.

---

*Rules and titles reflect the app and server on ${enDate(PASSPORT_STATS.asOf)}; numbers are counted from Lettie's database (staff and test accounts excluded).*
`,
    },
    'lettie-holiday-stamps-2026': {
        id: 'lettie-holiday-stamps-2026',
        title: '2026~2027 레티 기념일 우표 달력 — 편지 한 통이면 받는 무료 우표 13가지',
        titleEn: 'Lettie holiday stamp calendar 2026–2027: 13 free stamps for sending one letter',
        seoTitle: '레티 기념일 우표 달력 2026~2027 — 무료 우표 13가지',
        seoTitleEn: 'Lettie Holiday Stamp Calendar 2026–2027: 13 Free Stamps',
        description: '할로윈·디왈리·크리스마스·설날·밸런타인데이·화이트데이까지, 기간 안에 편지 한 통만 보내면 무료로 받는 레티 기념일 우표 13가지의 날짜와 그림, 받는 법을 정리했습니다.',
        descriptionEn: 'Halloween, Diwali, Christmas, Lunar New Year, Valentine’s, White Day: dates, artwork and how to get all 13 free Lettie holiday stamps by sending one letter.',
        date: '2026-10-18',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/holiday-stamps-hero.jpg',
        author: 'Lettie',
        keywords: ['기념일 우표', '할로윈 우표', '크리스마스 편지 우표', '펜팔 이벤트', '레티 이벤트', '무료 우표', '설날 편지', '세계 우편의 날'],
        keywordsEn: ['holiday stamps', 'Halloween stamp', 'Christmas letter stamp', 'pen pal app events', 'Lettie events', 'free stamps', 'World Post Day stamp', 'Diwali letter'],
        faq: [
            { q: '기념일 우표는 유료인가요?', a: '무료입니다. 기념일 기간에 편지를 한 통 보내면 한 사람에 한 장씩 자동으로 들어옵니다.' },
            { q: '몇 통을 보내야 하나요?', a: '한 통이면 됩니다. 하늘에 띄우는 편지, 답장, 소개 편지 모두 됩니다.' },
            { q: '기간이 지난 기념일 우표를 나중에 받을 수 있나요?', a: '아니요. 기간 안에 보낸 편지에만 우표가 들어옵니다. 기간은 이 글의 달력을 보세요.' },
            { q: '우표를 받았는지 어떻게 아나요?', a: '받았다는 알림은 따로 없습니다. 편지를 보내고 10분쯤 뒤 우표첩에서 확인하세요. 그림 우표는 최신 버전 앱에서 그림으로 보입니다.' },
        ],
        faqEn: [
            { q: 'Do holiday stamps cost anything?', a: 'No. Send one letter during the holiday window and one stamp per person arrives automatically.' },
            { q: 'How many letters do I need to send?', a: 'One. A floated letter, a reply or an intro letter all count.' },
            { q: 'Can I get a holiday stamp after the window closes?', a: 'No. Only letters sent inside the window earn the stamp. The calendar in this article has the dates.' },
            { q: 'How do I know I received it?', a: 'There’s no separate notification. Check your stamp album about 10 minutes after sending. Picture stamps show as pictures in the latest version of the app.' },
        ],
        content: `
# 2026~2027 레티 기념일 우표 달력

레티(Lettie) 기념일 우표는 **정해진 기간에 편지를 한 통만 보내면 무료로, 한 사람에 한 장씩** 자동으로 들어옵니다. 2026년 할로윈(10월 24일 밤 시작)부터 2027년 화이트데이(3월 15일)까지 ${HOLIDAY_STAMPS.filter((h) => h.end > PASSPORT_STATS.asOf).length}번이 남았습니다.

## 달력 (한국 시간)

| 기념일 | 기간 | 우표 그림 | 안내 알림 |
|---|---|---|---|
${HOLIDAY_STAMPS.map((h) => `| ${h.ko} | ${koKst(h.start)} ~ ${koKst(h.end)} | ${h.artKo} | ${h.key === 'g_10097a99' ? `끝남 · ${PASSPORT_STATS.worldPostDayStampHolders}명이 받았어요` : h.countries ? h.countries.join('·') : '전체'} |`).join('\n')}

기간은 서버가 쓰는 세계 표준시(UTC)를 한국 시간으로 옮긴 것입니다. 「안내 알림」은 그 나라 사람에게 기념일 당일 현지 오전 10시에 알림이 간다는 뜻이고, 우표는 나라와 상관없이 누구나 받습니다.

## 받는 법

1. **기간 안에 편지 한 통** — [하늘에 띄우는 편지](/blog/first-letter-examples-discover), 답장, 소개 편지 모두 됩니다.
2. **10분쯤 기다리기** — 10분마다 확인해 우표첩에 넣어 줍니다. 받았다는 알림은 따로 없습니다.
3. **우표 붙이기** — 받은 우표를 골라 다음 편지에 붙여 보내세요. 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸려 도착합니다. 크리스마스에 맞춰 닿게 하려면 크리스마스이브쯤 보내세요.

## 알아 둘 것

- 그림 우표는 앱 2.0.18 이상에서 그림으로 보입니다. 옛 버전에서는 계절 우표로 보입니다.
- 기념일 우표를 서로 다른 세 가지 모으면 [여권 칭호](/blog/lettie-passport-guide) 「기념일 수집가」를 받습니다.
- 다른 우표를 모으는 길은 [레티 우표 모으는 법](/blog/lettie-stamps-guide)에 정리했습니다.

## 기념일마다 무엇을 쓸까

- [할로윈에 펜팔에게 편지 쓰기](/blog/halloween-letter-to-pen-pal) — 쓸거리 7가지와 예시
- [인도 친구에게 디왈리 인사 편지 쓰기](/blog/diwali-wishes-for-friends) — 인사말과 조심할 점
- [추수감사절 감사 편지 쓰는 법](/blog/thanksgiving-letter-to-a-friend) — 세 줄 구조와 영어 문구
- [세계 인사의 날 — 20개 언어 "안녕"](/blog/world-hello-day-letter) — 낯선 사람에게 첫 편지
- [외국 친구에게 크리스마스 편지 쓰기](/blog/christmas-letter-to-a-pen-pal) — 영어 문구 20개와 도착 시간 맞추기
- [외국 친구에게 새해 편지 쓰기](/blog/new-year-letter-to-a-pen-pal) — 20개 언어 새해 인사
- [설날·춘절·뗏에 보내는 새해 편지](/blog/lunar-new-year-letter) — 나라별 인사말
- [손글씨의 날](/blog/handwriting-day-letter) — 펜팔과 손글씨를 주고받는 5가지 방법
- [친구에게 보내는 밸런타인 편지](/blog/valentines-letter-to-a-friend) — 우정의 날로 쇠는 나라들
- [고양이의 날](/blog/cat-day-letter) — 나라별 날짜와 고양이 편지

---

*날짜는 ${koDate(PASSPORT_STATS.asOf)} 서버 설정 기준이고, 세계 우편의 날 숫자는 레티 집계입니다.*
`,
        contentEn: `
# Lettie holiday stamp calendar 2026–2027

Lettie holiday stamps are **free, one per person, and arrive automatically when you send one letter during the holiday window**. From Halloween 2026 (starting October 24) to White Day 2027 (March 15), there are ${HOLIDAY_STAMPS.filter((h) => h.end > PASSPORT_STATS.asOf).length} still to come.

## Calendar (UTC)

| Holiday | Window | Stamp art | Reminder sent to |
|---|---|---|---|
${HOLIDAY_STAMPS.map((h) => `| ${h.en} | ${enUtc(h.start)} – ${enUtc(h.end)} | ${h.artEn} | ${h.key === 'g_10097a99' ? `Ended · ${PASSPORT_STATS.worldPostDayStampHolders} people received it` : h.countries ? h.countries.join(', ') : 'Everyone'} |`).join('\n')}

"Reminder sent to" means people in those countries get a notification at 10:00 local time on the holiday. Anyone, anywhere, can earn the stamp.

## How to get one

1. **Send one letter in the window** — a [floated letter](/en/blog/first-letter-examples-discover), a reply or an intro letter all count.
2. **Wait about 10 minutes** — stamps are added every 10 minutes. There's no separate notification.
3. **Put it on a letter** — choose the stamp for your next letter. Letters take 1–${FACTS.deliveryHours.max} hours to arrive depending on distance, so to have a letter arrive on Christmas, send it around Christmas Eve.

## Good to know

- Picture stamps show as pictures in app version 2.0.18 and later; older versions show the season stamp.
- Collect three different holiday stamps to earn the "Holiday Collector" [passport title](/en/blog/lettie-passport-guide).
- Other ways to collect stamps are in [Lettie stamps](/en/blog/lettie-stamps-guide).

## What to write for each holiday

- [Halloween letter to a pen pal](/en/blog/halloween-letter-to-pen-pal) — 7 ideas and an example
- [Diwali wishes for a friend abroad](/en/blog/diwali-wishes-for-friends) — greetings and what to avoid
- [Thanksgiving letter to a friend](/en/blog/thanksgiving-letter-to-a-friend) — a three-line structure and phrases
- [World Hello Day](/en/blog/world-hello-day-letter) — hello in 20 languages and a first letter
- [Christmas letter to a pen pal](/en/blog/christmas-letter-to-a-pen-pal) — 20 phrases and timing it to arrive on the 25th
- [New Year letter to a pen pal](/en/blog/new-year-letter-to-a-pen-pal) — Happy New Year in 20 languages
- [Lunar New Year letter](/en/blog/lunar-new-year-letter) — greetings for Seollal, Spring Festival and Tết
- [National Handwriting Day](/en/blog/handwriting-day-letter) — 5 ways to share handwriting
- [Valentine's letter to a friend](/en/blog/valentines-letter-to-a-friend) — where February 14 is Friendship Day
- [Cat Day](/en/blog/cat-day-letter) — dates by country and a letter about your cat

---

*Dates are the server settings as of ${enDate(PASSPORT_STATS.asOf)}; the World Post Day count is Lettie's own.*
`,
    },
    'halloween-letter-to-pen-pal': {
        id: 'halloween-letter-to-pen-pal',
        title: '할로윈에 펜팔에게 편지 쓰기 — 쓸거리 7가지와 예시 편지',
        titleEn: 'Halloween letter to a pen pal: 7 things to write about and an example',
        seoTitle: '할로윈 편지 쓰기 — 펜팔에게 보낼 쓸거리 7가지와 예시',
        seoTitleEn: 'Halloween Letter to a Pen Pal: 7 Ideas and an Example',
        description: '할로윈 편지는 무섭게 쓰기보다 "너희 동네의 10월 31일은 어때?"를 묻는 편지가 답장을 잘 받습니다. 나라마다 다른 할로윈, 쓸거리 7가지, 한·영 예시 편지, 할로윈 우표 받는 법.',
        descriptionEn: 'A Halloween letter that asks how your pen pal’s town spends October 31 gets more replies than a scary one. 7 ideas, an example letter and how to get the Halloween stamp.',
        date: '2026-10-18',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/halloween-hero.jpg',
        author: 'Lettie',
        keywords: ['할로윈 편지', '할로윈 펜팔', '할로윈 영어 편지', '외국 친구 할로윈', '할로윈 편지 예시', '할로윈 우표'],
        keywordsEn: ['Halloween letter to a pen pal', 'Halloween letter ideas', 'what to write for Halloween', 'Halloween pen pal', 'Halloween letter example', 'Halloween stamp'],
        faq: [
            { q: '할로윈 편지에는 뭘 쓰면 좋나요?', a: '무서운 이야기보다 상대 동네의 할로윈 풍경을 묻는 편지가 답장을 잘 받습니다. 내 동네의 10월 31일 장면 하나와 질문 하나면 충분합니다.' },
            { q: '할로윈을 쇠지 않는 친구에게도 써도 되나요?', a: '네. 할로윈을 안 하는 나라나 사람도 많으니 "너희는 이맘때 어떤 날이 있어?"처럼 비슷한 날을 묻는 편지로 쓰면 됩니다.' },
            { q: '레티 할로윈 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee103126').start)}부터 ${koKst(holiday('p_ee103126').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'What should I write in a Halloween letter?', a: 'Letters that ask how your pen pal’s town spends Halloween get more replies than scary stories. One scene from your own October 31 plus one question is enough.' },
            { q: 'Can I write to a friend who doesn’t celebrate Halloween?', a: 'Yes. Many countries and people don’t celebrate it, so ask about a similar day in their calendar instead.' },
            { q: 'How do I get the Lettie Halloween stamp?', a: `Send one letter between ${enUtc(holiday('p_ee103126').start)} and ${enUtc(holiday('p_ee103126').end)} and a free stamp arrives.` },
        ],
        content: `
# 할로윈에 펜팔에게 편지 쓰기

할로윈 편지는 무섭게 쓰는 것보다 **"너희 동네의 10월 31일은 어때?"를 묻는 편지**가 답장을 잘 받습니다. 나라마다 이날을 보내는 방식이 꽤 다르기 때문입니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee103126').start)}부터 ${koKst(holiday('p_ee103126').end)}까지(한국 시간) 편지를 한 통 보내면 할로윈 우표를 무료로 받습니다.

## 나라마다 다른 할로윈

| 어디 | 이맘때 모습 |
|---|---|
| 미국·캐나다 | 아이들이 분장하고 집집마다 사탕을 받으러 다닙니다(trick-or-treat). 호박에 얼굴을 새겨 잭오랜턴을 만듭니다 |
| 아일랜드·영국 | 할로윈은 켈트족의 가을 축제 삼하인(Samhain)에서 왔다고 알려져 있습니다 |
| 멕시코 | 할로윈 바로 뒤 11월 1~2일이 죽은 이를 기리는 「죽은 자의 날」입니다 |
| 한국·일본 | 주로 젊은 사람들이 분장을 즐기는 날입니다. 쇠지 않는 사람도 많습니다 |

## 쓸거리 7가지

1. **우리 동네의 10월 31일** — 가게 장식, 길에서 본 분장, 아무 일도 없는 평범한 저녁이라도 좋습니다.
2. **어릴 때 무서웠던 것 하나** — 가볍게. 상대도 하나 들려주게 됩니다.
3. **해 봤던 분장, 해 보고 싶은 분장** — 사진 대신 글로 묘사하면 편지다워집니다.
4. **가을 음식** — 호박, 밤, 고구마처럼 이맘때 먹는 것.
5. **한 줄씩 이어 쓰는 이야기** — "문을 열었더니…"로 시작해 상대에게 다음 문장을 맡겨 보세요.
6. **비슷한 날 묻기** — 할로윈이 없는 나라라면 이맘때 어떤 날이 있는지.
7. **편지에 붙인 우표** — 할로윈 우표(주황 달 아래 검은 고양이와 잭오랜턴)를 붙였다면 그 이야기로 시작해도 좋습니다.

## 예시 편지

> 안녕! 오늘 퇴근길에 빵집 창문에 호박 장식이 붙어 있었어. 한국은 할로윈을 크게 쇠지는 않는데, 이맘때만 되면 가게들이 슬쩍 주황색이 돼. 나는 어릴 때 할로윈을 몰라서, 처음 본 잭오랜턴이 무서웠던 기억이 있어. 너희 동네는 10월 31일에 어떤 모습이야? 너도 어릴 때 무서웠던 게 있었어?

영어로 쓰고 싶다면 이렇게 시작해도 됩니다: *"Hi! On my way home today, the bakery window had paper pumpkins on it. Halloween isn't a big thing here, but every October the shops quietly turn orange."* 상대 말로 바꾸는 건 편지 쓰는 화면의 번역 버튼이 해 줍니다.

## 주의할 점

- **잔인한 묘사는 피하세요.** 번역을 거치면 더 세게 읽힐 수 있습니다.
- **종교나 집안 사정으로 할로윈을 쇠지 않는 사람도 있습니다.** 묻되 권하지는 마세요.
- **31일에 맞추려면 하루 전에.** 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸려 도착합니다.

---

*다른 기념일 우표는 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에, 첫 편지를 여는 법은 [펜팔 첫 편지 쓰는 법](/blog/how-to-start-penpal)에 있습니다.*
`,
        contentEn: `
# Halloween letter to a pen pal

A Halloween letter that **asks how your pen pal's town spends October 31** gets more replies than a scary one, because the day looks very different from country to country. On Lettie, sending one letter between ${enUtc(holiday('p_ee103126').start)} and ${enUtc(holiday('p_ee103126').end)} earns a free Halloween stamp.

## Halloween looks different everywhere

| Where | What the day looks like |
|---|---|
| US & Canada | Kids dress up and go trick-or-treating; pumpkins become jack-o'-lanterns |
| Ireland & UK | Halloween is usually traced back to Samhain, a Celtic autumn festival |
| Mexico | Right after Halloween, November 1–2 is the Day of the Dead, honouring those who have died |
| Korea & Japan | Mostly a costume night for young people; many people don't mark it at all |

## 7 things to write about

1. **October 31 where you live** — shop decorations, a costume you saw, or an ordinary evening.
2. **Something that scared you as a kid** — keep it light. They'll tell you one back.
3. **A costume you wore, or want to wear** — describing it in words feels more like a letter than a photo.
4. **Autumn food** — pumpkin, chestnuts, sweet potatoes, whatever this season tastes like for you.
5. **A one-line-each story** — start with "When I opened the door…" and leave the next sentence to them.
6. **A similar day** — if Halloween isn't a thing there, ask what day comes around this time of year.
7. **The stamp on your letter** — if you used the Halloween stamp (a black cat beside a jack-o'-lantern under an orange moon), start there.

## Example letter

> Hi! On my way home today, the bakery window had paper pumpkins on it. Halloween isn't a big thing here, but every October the shops quietly turn orange. I didn't know Halloween as a kid, and the first jack-o'-lantern I saw honestly scared me. What does October 31 look like where you are? Was there something that scared you as a kid?

If your pen pal reads another language, the translate button on the writing screen turns your draft into theirs.

## A few cautions

- **Skip gore.** Translation can make it read harsher than you meant.
- **Some people don't celebrate Halloween** for religious or family reasons. Ask, don't push.
- **Send a day early to land on the 31st.** Letters take 1–${FACTS.deliveryHours.max} hours depending on distance.

---

*Other holiday stamps are in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026); for openers, see [how to start a pen pal letter](/en/blog/how-to-start-penpal).*
`,
    },
    'diwali-wishes-for-friends': {
        id: 'diwali-wishes-for-friends',
        title: '인도 친구에게 디왈리 인사 편지 쓰기 — 인사말과 예시',
        titleEn: 'Diwali wishes for a friend abroad: greetings and an example letter',
        seoTitle: '디왈리 인사말과 편지 예시 — 인도 친구에게 보내기',
        seoTitleEn: 'Diwali Wishes for a Friend: Greetings and a Letter Example',
        description: '2026년 디왈리는 11월 8일입니다. Happy Diwali·Shubh Deepavali 같은 인사말, 물어보면 좋은 것, 조심할 점, 한·영 예시 편지, 레티 디왈리 우표 받는 법까지.',
        descriptionEn: 'Diwali falls on November 8, 2026. Greetings like Happy Diwali and Shubh Deepavali, what to ask, what to avoid, an example letter and the Lettie Diwali stamp.',
        date: '2026-10-18',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/diwali-hero.jpg',
        author: 'Lettie',
        keywords: ['디왈리', '디왈리 인사말', '인도 친구 편지', '디왈리 편지', 'Happy Diwali 뜻', '인도 펜팔'],
        keywordsEn: ['Diwali wishes for a friend', 'Diwali greetings', 'Diwali letter', 'Happy Diwali message', 'Shubh Deepavali meaning', 'Indian pen pal'],
        faq: [
            { q: '2026년 디왈리는 언제인가요?', a: '2026년 디왈리의 중심인 날은 11월 8일입니다. 디왈리는 앞뒤 며칠에 걸쳐 이어지는 축제입니다.' },
            { q: '디왈리 인사는 뭐라고 하나요?', a: '영어로 "Happy Diwali!"가 가장 무난합니다. 힌디어로는 "Shubh Deepavali(शुभ दीपावली)", 타밀어권에서는 "Deepavali"라는 이름을 씁니다.' },
            { q: '인도 친구가 모두 디왈리를 쇠나요?', a: '아닙니다. 힌두교도를 중심으로 시크교도·자이나교도도 쇠지만, 쇠지 않는 사람도 많습니다. "디왈리 쇠니?"라고 먼저 물어보세요.' },
        ],
        faqEn: [
            { q: 'When is Diwali in 2026?', a: 'The main day of Diwali in 2026 is November 8. The festival runs over several days around it.' },
            { q: 'How do you wish someone a happy Diwali?', a: '"Happy Diwali!" works everywhere. In Hindi, "Shubh Deepavali" (शुभ दीपावली); in Tamil-speaking regions the festival is called Deepavali.' },
            { q: 'Does everyone in India celebrate Diwali?', a: 'No. It is celebrated mainly by Hindus, and also by Sikhs and Jains, but many people don’t. Ask first: “Do you celebrate Diwali?”' },
        ],
        content: `
# 인도 친구에게 디왈리 인사 편지 쓰기

**2026년 디왈리는 11월 8일**입니다. 등불을 밝히는 빛의 축제로, 인도뿐 아니라 네팔·싱가포르·말레이시아 등에서도 쇱니다. 인사는 영어로 **"Happy Diwali!"**면 충분하고, 힌디어로 **"Shubh Deepavali(शुभ दीपावली)"**라고 쓰면 더 반가워합니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee110826').start)}부터 ${koKst(holiday('p_ee110826').end)}까지(한국 시간) 편지 한 통을 보내면 디왈리 우표를 무료로 받습니다.

## 디왈리, 짧게

- **빛의 축제** — 집 안팎에 작은 흙 등잔(디야)과 전등을 켜고, 문 앞 바닥에 색 가루로 무늬(랑골리)를 그립니다.
- **여러 날에 걸친 축제** — 중심이 되는 날 앞뒤로 며칠 이어집니다.
- **쇠는 사람** — 힌두교도를 중심으로 시크교도·자이나교도도 쇱니다. 인도 사람이라고 모두 쇠는 것은 아닙니다.
- **이름** — 타밀어권에서는 "Deepavali(디파발리)"라고 부릅니다.

## 인사말

| 인사 | 뜻 | 언제 |
|---|---|---|
| Happy Diwali! | 즐거운 디왈리 | 어디서나 무난 |
| Shubh Deepavali (शुभ दीपावली) | 상서로운 디왈리 | 힌디어 |
| Wishing you and your family a bright Diwali | 가족 모두 환한 디왈리 보내길 | 편지 끝인사 |
| May the lights bring you joy | 등불이 기쁨을 가져다주길 | 조금 더 정성스럽게 |

## 물어보면 좋은 것

1. **"디왈리 쇠니?"** — 먼저 묻는 게 예의입니다.
2. **집을 어떻게 꾸미는지** — 디야, 랑골리, 전등.
3. **이맘때 먹는 단것** — 디왈리에는 단과자(미타이)를 나눠 먹습니다.
4. **가족 모임** — 누가 오고 어디로 가는지.
5. **불꽃놀이** — 동네마다 분위기가 다릅니다(대기 오염 때문에 막는 도시도 있습니다).

## 예시 편지

> Happy Diwali! 너희 동네는 지금 등불로 가득하겠다. 한국에도 등을 밝히는 날이 있어. 봄에 부처님오신날이 되면 절과 거리에 연등이 걸리거든. 디왈리에는 집을 어떻게 꾸며? 가족들이랑 먹는 단 음식 중에 제일 좋아하는 게 뭐야? Shubh Deepavali!

영어로: *"Happy Diwali! I imagine your street is full of little lights right now. We have a lantern day in Korea too — in spring, temples and streets fill with lotus lanterns for Buddha's Birthday. How do you decorate your home for Diwali? What's your favourite sweet this time of year?"*

## 조심할 점

- **종교를 단정하지 마세요.** "인도 사람이니 디왈리를 쇠겠지"가 아니라 "쇠니?"라고 물어보세요.
- **음식 이야기에서 고기·술은 피하는 편이 안전합니다.** 축제 기간에 채식하는 집이 많습니다.
- **8일에 맞추려면 하루 전에 보내세요.** 한국에서 인도까지 편지는 보통 6~12시간 걸립니다.

---

*레티 디왈리 우표 그림은 랑골리 위의 흙 등잔입니다. 다른 기념일은 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.*
`,
        contentEn: `
# Diwali wishes for a friend abroad

**Diwali falls on November 8, 2026.** It's a festival of lights celebrated in India and also in Nepal, Singapore, Malaysia and elsewhere. **"Happy Diwali!"** works everywhere, and **"Shubh Deepavali" (शुभ दीपावली)** in Hindi is a warm touch. On Lettie, sending one letter between ${enUtc(holiday('p_ee110826').start)} and ${enUtc(holiday('p_ee110826').end)} earns a free Diwali stamp.

## Diwali in brief

- **A festival of lights** — small clay lamps (diyas) and string lights inside and outside the home, and colourful patterns (rangoli) on the floor by the door.
- **Several days long** — the festival runs over a few days around the main day.
- **Who celebrates** — mainly Hindus, and also Sikhs and Jains. Not everyone in India celebrates it.
- **The name** — in Tamil-speaking regions it's called Deepavali.

## Greetings

| Greeting | Meaning | When |
|---|---|---|
| Happy Diwali! | — | Works everywhere |
| Shubh Deepavali (शुभ दीपावली) | Auspicious Diwali | In Hindi |
| Wishing you and your family a bright Diwali | — | A letter sign-off |
| May the lights bring you joy | — | A little more heartfelt |

## Good things to ask

1. **"Do you celebrate Diwali?"** — ask before assuming.
2. **How they decorate** — diyas, rangoli, lights.
3. **Festival sweets** — sweets (mithai) are shared at Diwali.
4. **Family plans** — who visits, where they go.
5. **Fireworks** — every town is different, and some cities restrict them because of air pollution.

## Example letter

> Happy Diwali! I imagine your street is full of little lights right now. We have a lantern day in Korea too — in spring, temples and streets fill with lotus lanterns for Buddha's Birthday. How do you decorate your home for Diwali? What's your favourite sweet this time of year? Shubh Deepavali!

## A few cautions

- **Don't assume someone's religion.** Ask "Do you celebrate?" rather than "You must be celebrating".
- **Keep food talk away from meat and alcohol.** Many families eat vegetarian during the festival.
- **Send a day early to land on the 8th.** A letter from Korea to India usually takes 6–12 hours.

---

*The Lettie Diwali stamp shows clay oil lamps on a rangoli. Other holidays are in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'thanksgiving-letter-to-a-friend': {
        id: 'thanksgiving-letter-to-a-friend',
        title: '추수감사절 감사 편지 쓰는 법 — 미국 친구에게 보내는 예시',
        titleEn: 'How to write a Thanksgiving letter to a friend (with an example)',
        seoTitle: '추수감사절 감사 편지 쓰는 법 — 영어 예시와 문구',
        seoTitleEn: 'Thanksgiving Letter to a Friend: How to Write It + Example',
        description: '2026년 미국 추수감사절은 11월 26일 목요일입니다. 고마운 일 하나를 구체적으로 쓰는 감사 편지의 구조, 영어 문구, 한·영 예시 편지, 레티 추수감사절 우표 받는 법.',
        descriptionEn: 'US Thanksgiving is Thursday, November 26, 2026. How to structure a thank-you letter around one specific thing, phrases, an example letter and the Lettie Thanksgiving stamp.',
        date: '2026-10-18',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/thanksgiving-hero.jpg',
        author: 'Lettie',
        keywords: ['추수감사절 편지', '감사 편지 영어', '미국 친구 편지', 'Thanksgiving 편지', '감사 편지 예시', '추수감사절 2026'],
        keywordsEn: ['Thanksgiving letter to a friend', 'thank you letter to a friend', 'Thanksgiving message for a pen pal', 'Thanksgiving 2026', 'gratitude letter example'],
        faq: [
            { q: '2026년 추수감사절은 언제인가요?', a: '미국 추수감사절은 11월 넷째 목요일이라 2026년에는 11월 26일입니다. 캐나다 추수감사절은 10월 둘째 월요일(2026년 10월 12일)이었습니다.' },
            { q: '감사 편지에는 뭘 써야 하나요?', a: '"모든 게 고마워"보다 고마운 장면 하나를 구체적으로 쓰는 편지가 마음에 남습니다. 장면 하나, 그게 나에게 준 것, 상대의 식탁을 묻는 질문 하나면 됩니다.' },
            { q: '레티 추수감사절 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee112626').start)}부터 ${koKst(holiday('p_ee112626').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'When is Thanksgiving in 2026?', a: 'US Thanksgiving is the fourth Thursday of November: November 26, 2026. Canadian Thanksgiving was the second Monday of October (October 12, 2026).' },
            { q: 'What should a Thanksgiving letter say?', a: 'One specific moment you’re grateful for beats “thanks for everything”. One scene, what it meant to you, and a question about their table is enough.' },
            { q: 'How do I get the Lettie Thanksgiving stamp?', a: `Send one letter between ${enUtc(holiday('p_ee112626').start)} and ${enUtc(holiday('p_ee112626').end)} and a free stamp arrives.` },
        ],
        content: `
# 추수감사절 감사 편지 쓰는 법

**2026년 미국 추수감사절은 11월 26일 목요일**입니다. 이날 보내는 감사 편지는 "모든 게 고마워"보다 **고마운 장면 하나를 구체적으로** 쓸 때 오래 남습니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee112626').start)}부터 ${koKst(holiday('p_ee112626').end)}까지(한국 시간) 편지 한 통을 보내면 추수감사절 우표(가을 수확 바구니)를 무료로 받습니다.

## 감사 편지의 세 줄 구조

1. **장면 하나** — "네가 지난번 편지에 써 준 할머니 레시피 이야기"처럼 구체적으로.
2. **그게 나에게 준 것** — "그 편지를 읽고 나도 엄마한테 전화했어."
3. **상대의 식탁 묻기** — "너희 집 추수감사절 식탁에는 뭐가 올라와?"

## 영어 문구

| 문구 | 뜻 |
|---|---|
| Happy Thanksgiving! | 즐거운 추수감사절 |
| I'm grateful for our letters this year. | 올해 우리가 주고받은 편지가 고마워 |
| Your last letter made my week. | 지난 편지 덕분에 한 주가 좋았어 |
| What's on your table this year? | 올해 식탁엔 뭐가 올라와? |
| Wishing you a warm Thanksgiving with the people you love. | 사랑하는 사람들과 따뜻한 추수감사절 보내길 |

## 예시 편지

> Happy Thanksgiving! 지난번에 네가 써 준, 할머니가 매년 굽는 호박파이 이야기가 계속 생각났어. 그 편지를 읽고 나도 오랜만에 엄마한테 전화해서 어릴 때 먹던 송편 이야기를 했거든. 한국에도 가을에 수확에 감사하는 추석이 있어. 올해 너희 집 식탁에는 뭐가 올라와? 고마워, 편지 친구.

영어로: *"Happy Thanksgiving! I keep thinking about the pumpkin pie your grandma bakes every year — after your letter, I called my mom and we talked about the rice cakes we used to make for Chuseok, our autumn harvest holiday. What's on your table this year? Thank you for being my letter friend."*

## 추석과 함께 쓰기

한국의 추석, 중국·베트남의 중추절처럼 수확에 감사하는 날은 여러 나라에 있습니다. 내 나라의 가을 명절을 한 줄 소개하면 상대도 자기 이야기를 꺼내기 쉬워집니다.

## 알아 둘 것

- **추수감사절 우표 안내 알림은 미국 사용자에게 갑니다.** 우표는 나라와 상관없이 누구나 받을 수 있습니다.
- **26일에 맞추려면 하루 전에.** 한국에서 미국까지 편지는 보통 12~24시간 걸립니다.

---

*고마운 마음을 담은 편지가 두 번째, 세 번째 편지로 이어지게 하려면 [펜팔 대화를 이어 가는 법](/blog/keep-a-pen-pal-conversation-going)을 보세요.*
`,
        contentEn: `
# How to write a Thanksgiving letter to a friend

**US Thanksgiving is Thursday, November 26, 2026.** A Thanksgiving letter lands best when it names **one specific thing you're grateful for**, not "thanks for everything". On Lettie, sending one letter between ${enUtc(holiday('p_ee112626').start)} and ${enUtc(holiday('p_ee112626').end)} earns a free Thanksgiving stamp (an autumn harvest basket).

## A three-line structure

1. **One scene** — "the story about your grandma's recipe in your last letter".
2. **What it gave you** — "after reading it, I called my mom".
3. **A question about their table** — "what's on your Thanksgiving table?"

## Phrases

| Phrase | Use |
|---|---|
| Happy Thanksgiving! | Opening |
| I'm grateful for our letters this year. | The heart of the letter |
| Your last letter made my week. | Naming a specific moment |
| What's on your table this year? | The question |
| Wishing you a warm Thanksgiving with the people you love. | Sign-off |

## Example letter

> Happy Thanksgiving! I keep thinking about the pumpkin pie your grandma bakes every year. After your letter, I called my mom and we talked about the rice cakes we used to make for Chuseok, our autumn harvest holiday in Korea. What's on your table this year? Thank you for being my letter friend.

## Pair it with your own harvest holiday

Korea's Chuseok and the Mid-Autumn Festival in China and Vietnam are also about giving thanks for the harvest. One line about your own autumn holiday makes it easy for your pen pal to share theirs.

## Good to know

- **The Thanksgiving stamp reminder goes to people in the US**, but anyone anywhere can earn the stamp.
- **Send a day early to land on the 26th.** A letter from Korea to the US usually takes 12–24 hours.

---

*To turn a thank-you letter into a second and third letter, see [how to keep a pen pal conversation going](/en/blog/keep-a-pen-pal-conversation-going).*
`,
    },
    'christmas-letter-to-a-pen-pal': {
        id: 'christmas-letter-to-a-pen-pal',
        title: '외국 친구에게 크리스마스 편지 쓰기 — 영어 문구 20개와 예시',
        titleEn: 'Christmas letter to a pen pal: 20 phrases and an example',
        seoTitle: '외국 친구 크리스마스 편지 영어 문구 20개와 예시',
        seoTitleEn: 'Christmas Letter to a Pen Pal: 20 Phrases and an Example',
        description: '외국 친구에게 보내는 크리스마스 편지 — Merry Christmas와 Happy Holidays 중 무엇을 쓸지, 영어 문구 20개, 나라마다 다른 크리스마스, 한·영 예시 편지, 25일에 맞춰 도착하게 보내는 법.',
        descriptionEn: 'Writing a Christmas letter to a friend abroad: Merry Christmas or Happy Holidays, 20 phrases, how Christmas differs by country, an example letter and timing it to arrive on the 25th.',
        date: '2026-10-18',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/christmas-hero.jpg',
        author: 'Lettie',
        keywords: ['크리스마스 편지 영어', '외국 친구 크리스마스 편지', '크리스마스 카드 문구 영어', '메리 크리스마스 영어 문장', '펜팔 크리스마스', '크리스마스 편지 예시'],
        keywordsEn: ['Christmas letter to a pen pal', 'Christmas message for a friend abroad', 'Christmas card phrases', 'Merry Christmas or Happy Holidays', 'Christmas letter example', 'holiday letter to a friend'],
        faq: [
            { q: 'Merry Christmas와 Happy Holidays 중 무엇을 써야 하나요?', a: '상대가 크리스마스를 쇠는 걸 알면 Merry Christmas, 모르면 Happy Holidays가 무난합니다. 크리스마스를 쇠지 않는 사람도 많기 때문입니다.' },
            { q: '크리스마스에 맞춰 도착하게 하려면 언제 보내야 하나요?', a: `레티 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸립니다. 먼 나라면 23~24일에 보내면 25일 즈음 도착합니다.` },
            { q: '레티 크리스마스 우표는 어떻게 받나요?', a: `${koKst(holiday('g_12255152').start)}부터 ${koKst(holiday('g_12255152').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'Should I write Merry Christmas or Happy Holidays?', a: 'Merry Christmas if you know they celebrate it; Happy Holidays if you don’t, since many people don’t celebrate Christmas.' },
            { q: 'When should I send a letter so it arrives on Christmas?', a: `Lettie letters take 1–${FACTS.deliveryHours.max} hours depending on distance. For a faraway country, send on the 23rd or 24th.` },
            { q: 'How do I get the Lettie Christmas stamp?', a: `Send one letter between ${enUtc(holiday('g_12255152').start)} and ${enUtc(holiday('g_12255152').end)} and a free stamp arrives.` },
        ],
        content: `
# 외국 친구에게 크리스마스 편지 쓰기

외국 친구에게 보내는 크리스마스 편지는 **상대가 크리스마스를 쇠는지에 맞춰 첫 인사를 고르는 것**에서 시작합니다. 쇠는 걸 알면 "Merry Christmas", 모르면 "Happy Holidays"가 무난합니다. 레티(Lettie)에서는 ${koKst(holiday('g_12255152').start)}부터 ${koKst(holiday('g_12255152').end)}까지(한국 시간) 편지 한 통을 보내면 크리스마스 우표(초록 바탕의 금빛 별)를 무료로 받습니다.

## 영어 문구 20개

| 문구 | 뜻 |
|---|---|
| Merry Christmas! | 메리 크리스마스 |
| Happy Holidays! | 즐거운 연말 보내 (종교와 상관없이) |
| Season's greetings! | 연말 인사드려요 |
| Wishing you a warm and peaceful Christmas. | 따뜻하고 평안한 크리스마스 보내길 |
| Hope your holidays are full of rest and good food. | 쉬고 맛있는 것 많이 먹는 연말 되길 |
| I'm so glad we started writing this year. | 올해 너랑 편지를 시작해서 정말 좋아 |
| Your letters were one of the best parts of my year. | 네 편지는 올해 가장 좋았던 것 중 하나야 |
| What does Christmas look like where you are? | 너희 동네 크리스마스는 어떤 모습이야? |
| Do you have a holiday tradition you love? | 좋아하는 연말 전통 있어? |
| Here, it's freezing and the streets are full of lights. | 여긴 엄청 춥고 거리가 불빛으로 가득해 |
| I'm spending Christmas Eve with my family. | 크리스마스이브는 가족이랑 보내 |
| I wish I could send you a real card. | 진짜 카드를 보낼 수 있으면 좋겠다 |
| Thinking of you this season. | 이맘때 네 생각이 나 |
| Sending you a little light from Seoul. | 서울에서 작은 불빛 하나 보낼게 |
| May the new year bring you good things. | 새해엔 좋은 일들이 가득하길 |
| Take care and stay warm. | 몸 조심하고 따뜻하게 지내 |
| Can't wait to read your next letter. | 다음 편지가 기다려져 |
| Cheers to another year of letters! | 편지로 함께할 또 한 해를 위하여 |
| With love from Korea, | 한국에서, 마음을 담아 |
| Warm wishes, | 따뜻한 마음을 담아 (끝인사) |

## 나라마다 다른 크리스마스

| 어디 | 이맘때 모습 |
|---|---|
| 호주·뉴질랜드 | 한여름 크리스마스입니다. 바닷가나 바비큐로 보내는 집이 많습니다 |
| 필리핀 | 9월부터 크리스마스 분위기가 시작돼 아주 길게 이어집니다 |
| 일본 | 공휴일은 아니고, 크리스마스에 치킨이나 케이크를 먹는 풍습이 널리 알려져 있습니다 |
| 한국 | 25일이 공휴일입니다. 거리 장식과 케이크가 이맘때 풍경입니다 |

이 차이를 묻는 것만으로도 좋은 편지가 됩니다.

## 예시 편지

> Merry Christmas! 서울은 지금 무척 춥고, 집 앞 가로수에 작은 전구가 감겨 있어. 올해 너랑 편지를 시작한 게 내게는 올해 가장 좋았던 일 중 하나야. 너희 동네 크리스마스는 어떤 모습이야? 너희 집만의 연말 전통도 궁금해. 따뜻한 연말 보내!

영어로: *"Merry Christmas! Seoul is freezing right now, and the trees outside my building are wrapped in tiny lights. Starting to write to you this year was one of the best parts of my year. What does Christmas look like where you are? I'd love to hear about your family's traditions. Warm wishes!"*

## 25일에 맞춰 도착하게

레티 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸려 도착합니다. 같은 나라면 1~2시간, 먼 나라면 12~24시간이니 **먼 나라 친구에게는 23~24일에 보내세요.** 받은 사람은 크리스마스 아침에 우체통을 엽니다. 도시별 시간은 [거리별 편지 도착 시간](/blog/letter-delivery-time-by-distance)에 있습니다.

---

*크리스마스 다음 기념일 우표는 새해 우표(바다 위 첫 해돋이)입니다 — [외국 친구에게 새해 편지 쓰기](/blog/new-year-letter-to-a-pen-pal). 일정은 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.*
`,
        contentEn: `
# Christmas letter to a pen pal

A Christmas letter to a friend abroad starts with **picking the greeting that fits whether they celebrate Christmas**: "Merry Christmas" if you know they do, "Happy Holidays" if you're not sure. On Lettie, sending one letter between ${enUtc(holiday('g_12255152').start)} and ${enUtc(holiday('g_12255152').end)} earns a free Christmas stamp (a gold star on green).

## 20 phrases

| Phrase | Use |
|---|---|
| Merry Christmas! | When you know they celebrate |
| Happy Holidays! | When you're not sure |
| Season's greetings! | Formal-friendly |
| Wishing you a warm and peaceful Christmas. | Opening line |
| Hope your holidays are full of rest and good food. | Opening line |
| I'm so glad we started writing this year. | The heart of the letter |
| Your letters were one of the best parts of my year. | The heart of the letter |
| What does Christmas look like where you are? | A question |
| Do you have a holiday tradition you love? | A question |
| Here, it's freezing and the streets are full of lights. | Your scene |
| I'm spending Christmas Eve with my family. | Your plans |
| I wish I could send you a real card. | A warm aside |
| Thinking of you this season. | Short and kind |
| Sending you a little light from Seoul. | Swap in your city |
| May the new year bring you good things. | Looking ahead |
| Take care and stay warm. | Sign-off |
| Can't wait to read your next letter. | Sign-off |
| Cheers to another year of letters! | Sign-off |
| With love from Korea, | Closing (swap in your country) |
| Warm wishes, | Closing |

## Christmas is different everywhere

| Where | What the season looks like |
|---|---|
| Australia & New Zealand | Christmas in midsummer — beaches and barbecues |
| Philippines | The Christmas mood starts in September and runs for months |
| Japan | Not a public holiday; eating fried chicken or cake at Christmas is a well-known custom |
| Korea | December 25 is a public holiday; street lights and Christmas cake set the scene |

Asking about these differences makes a good letter on its own.

## Example letter

> Merry Christmas! Seoul is freezing right now, and the trees outside my building are wrapped in tiny lights. Starting to write to you this year was one of the best parts of my year. What does Christmas look like where you are? I'd love to hear about your family's traditions. Warm wishes!

## Timing it to arrive on the 25th

Lettie letters take 1–${FACTS.deliveryHours.max} hours depending on distance: 1–2 hours within a country, 12–24 hours to faraway countries. **For a friend far away, send on the 23rd or 24th** so the letter is waiting on Christmas morning. City-by-city times are in [letter delivery time by distance](/en/blog/letter-delivery-time-by-distance).

---

*After Christmas comes the New Year stamp (the first sunrise over the sea) — see [New Year letter to a pen pal](/en/blog/new-year-letter-to-a-pen-pal). Dates are in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'pen-pal-not-replying': {
        id: 'pen-pal-not-replying',
        title: '펜팔이 답장을 안 할 때 — 얼마나 기다리고, 어떻게 다시 쓸까',
        titleEn: 'Pen pal not replying? How long to wait and what to write next',
        seoTitle: '펜팔 답장이 안 올 때 — 기다릴 시간과 다시 쓰는 법',
        seoTitleEn: 'Pen Pal Not Replying? How Long to Wait and What to Do',
        description: `펜팔 답장은 보통 편지가 도착한 날 옵니다. 레티 편지 통계로 답장의 ${LETTER_STATS.reply.within24h}%가 도착 24시간 안에 쓰였습니다. 이틀 기다려야 하는 이유, 답이 없을 때 한 통 더 보내는 법과 예시, 하지 말아야 할 것.`,
        descriptionEn: `Most pen pal replies come the day a letter arrives: on Lettie, ${LETTER_STATS.reply.within24h}% were written within 24 hours. Why to wait two days, how to send one gentle follow-up, and what not to do.`,
        date: '2026-10-18',
        updated: '2026-12-25',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '가이드',
        categoryEn: 'Guide',
        image: '/v2/app-letter.png',
        author: 'Lettie',
        keywords: ['펜팔 답장 안 옴', '펜팔 답장', '편지 답장 안 올 때', '펜팔 연락 끊김', '펜팔 다시 연락', '답장 기다리기'],
        keywordsEn: ['pen pal not replying', 'pen pal stopped writing', 'how long to wait for a pen pal reply', 'follow up letter pen pal', 'pen pal ghosting'],
        faq: [
            { q: '펜팔 답장은 보통 얼마나 걸리나요?', a: `레티 기준으로 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸려 도착하고, 답장이 이어진 경우 편지가 도착한 뒤 중앙값 ${LETTER_STATS.reply.medianHours}시간 만에 쓰였습니다. ${LETTER_STATS.reply.within24h}%가 도착 24시간 안에 쓰였습니다.` },
            { q: '답장이 없으면 다시 보내도 되나요?', a: '네. 레티에서는 내 편지가 도착하고 3일이 지나도 답이 없으면 한 통을 더 보낼 수 있습니다. 가벼운 질문 하나를 담은 짧은 편지가 좋습니다.' },
            { q: '띄운 편지에 아무도 답하지 않아요.', a: '레티 발견은 새로 띄운 편지를 첫날 먼저 보여 주고, 하루가 지나도 답이 없으면 2주 동안 「답을 기다리는 편지」로 덜 보인 것부터 먼저 보여 줍니다. 몇 줄은 정성껏 써야 하고, 그동안 앱을 가끔 열어야 이 자리에 남습니다. 첫 문장에 장면 하나와 질문 하나를 넣으면 답장을 받기 쉽습니다.' },
        ],
        faqEn: [
            { q: 'How long does a pen pal reply usually take?', a: `On Lettie, letters take 1–${FACTS.deliveryHours.max} hours to arrive depending on distance, and replies were written a median ${LETTER_STATS.reply.medianHours} hours after the letter arrived; ${LETTER_STATS.reply.within24h}% within 24 hours.` },
            { q: 'Can I write again if they haven’t replied?', a: 'Yes. On Lettie, if three days pass after your letter arrives with no reply, you can send one more letter. A short one with a single light question works best.' },
            { q: 'Nobody answered the letter I floated.', a: 'Lettie’s Discover shows newly floated letters first on their first day; if a day passes with no reply, the letter is shown ahead of others as a “waiting” letter for two weeks, least-seen first. It needs a few real sentences, and you need to open the app now and then to keep that spot. A scene and a question in your opening lines make a reply much more likely.' },
        ],
        content: `
# 펜팔이 답장을 안 할 때

펜팔 답장은 대부분 **편지가 도착한 날** 옵니다. 레티(Lettie) 편지 통계(${koDate(LETTER_STATS.asOf)})로 답장이 이어진 경우 편지가 도착한 뒤 **중앙값 ${LETTER_STATS.reply.medianHours}시간** 만에 쓰였고, **${LETTER_STATS.reply.within24h}%가 24시간 안**이었습니다. 그러니 이틀은 기다려 보고, 3일이 지나도 답이 없으면 **가벼운 편지를 한 통 더** 보내 보세요. 레티는 내 편지가 도착하고 3일이 지나면 한 통을 더 보낼 수 있습니다.

## 답장이 오기까지의 시간

| 단계 | 걸리는 시간 (레티) |
|---|---|
| 내 편지가 날아가는 시간 | 같은 나라 1~2시간, 다른 나라 중앙값 ${LETTER_STATS.delivery.international.median}시간 (최대 ${FACTS.deliveryHours.max}시간) |
| 상대가 앱을 열 때까지 | 사람마다 다릅니다 |
| 답장을 쓰기까지 | 중앙값 ${LETTER_STATS.reply.medianHours}시간, ${LETTER_STATS.reply.within1h}%는 1시간 안 |
| 답장이 날아오는 시간 | 다시 1~${FACTS.deliveryHours.max}시간 |

먼 나라 친구라면 편지를 보내고 답장을 받기까지 하루를 넘기는 게 자연스럽습니다. 느린 것이 이 방식의 일부입니다.

## 답이 없는 흔한 이유

1. **아직 앱을 열지 않았다** — 편지가 온 걸 모를 수 있습니다.
2. **바쁜 주간** — 시험, 출장, 명절.
3. **답할 거리가 없다** — 질문 없이 끝난 편지는 답하기 어렵습니다.
4. **무엇을 써야 할지 고민 중** — 정성 들여 쓰는 사람일수록 늦습니다.
5. **관심사가 맞지 않았다** — 누구의 잘못도 아닙니다.

## 한 통 더 보내는 법

- **짧게** — 서너 줄이면 충분합니다.
- **장면 하나 + 질문 하나** — "오늘 여긴 첫눈이 왔어. 너희 동네는 지금 무슨 계절이야?"
- **재촉하지 않기** — "왜 답장 안 해?" 대신 "바쁠 땐 천천히 써도 돼."

> 안녕! 오늘 여긴 첫눈이 왔어. 버스 창문에 눈이 붙는 걸 보다가 네 생각이 났어. 너희 동네는 지금 무슨 계절이야? 바쁠 땐 천천히 답해도 돼.

## 하지 말아야 할 것

- **여러 통을 연달아 보내기** — 부담이 됩니다(레티도 기본으로는 답을 기다리는 동안 한 통만 더 보낼 수 있습니다. Lettie Plus 는 기다리지 않고 이어 쓸 수 있지만, 답이 없을 땐 한 통이면 충분합니다).
- **연락처를 달라고 하기** — 답이 없는 상대에게 메신저 아이디를 묻는 건 대개 대화를 끝냅니다. 안전 이야기는 [펜팔 안전 가이드](/blog/pen-pal-safety-guide)에 있습니다.
- **한 사람만 기다리기** — 그사이 발견에서 다른 편지에도 답해 보세요. 편지는 여러 통이 오갈 때 덜 외롭습니다.

## 띄운 편지에 아무도 답하지 않을 때

레티 발견은 **새로 띄운 편지를 첫날 먼저** 보여 주고, 하루가 지나도 답이 없으면 2주 동안 **「답을 기다리는 편지」로 덜 보인 것부터 먼저** 보여 줍니다. 단 이 자리는 몇 줄이라도 정성껏 쓴 편지, 그리고 그동안 앱을 가끔 여는 사람의 편지에 돌아갑니다(2026년 10월 19일부터). 그래도 답이 없다면 첫 문장을 바꿔 보세요. 자기소개보다 장면 하나와 질문 하나가 답장을 부릅니다 — [발견에서 답장 받는 첫 편지 예시](/blog/first-letter-examples-discover).

---

*답장이 온 뒤 대화를 세 통째 넘기는 법은 [펜팔 대화를 이어 가는 법](/blog/keep-a-pen-pal-conversation-going)에, 숫자의 출처는 [레티 편지 통계](/letter-stats)에 있습니다.*

*2026년 12월 25일, 「한 통만 더」 규칙에 Lettie Plus 는 기다리지 않고 이어 쓸 수 있다는 점을 앱대로 더했습니다.*
`,
        contentEn: `
# Pen pal not replying?

Most pen pal replies come **the day a letter arrives**. In Lettie's letter statistics (${enDate(LETTER_STATS.asOf)}), when a reply came, it was written a **median ${LETTER_STATS.reply.medianHours} hours** after the letter arrived, and **${LETTER_STATS.reply.within24h}% within 24 hours**. So give it two days, and if three days pass with no reply, send **one light follow-up**. On Lettie you can send one more letter once three days have passed since yours arrived.

## How long a reply takes

| Step | Time on Lettie |
|---|---|
| Your letter in flight | 1–2 hours within a country; median ${LETTER_STATS.delivery.international.median} hours between countries (max ${FACTS.deliveryHours.max}) |
| Until they open the app | Varies by person |
| Writing the reply | Median ${LETTER_STATS.reply.medianHours} hours; ${LETTER_STATS.reply.within1h}% within an hour |
| The reply in flight | Another 1–${FACTS.deliveryHours.max} hours |

With a friend far away, more than a day between sending and receiving is normal. The slowness is part of how it works.

## Common reasons for silence

1. **They haven't opened the app yet** — they may not know your letter arrived.
2. **A busy week** — exams, travel, holidays.
3. **Nothing to answer** — a letter that ends without a question is hard to reply to.
4. **They're still thinking** — careful writers are often the slow ones.
5. **Different interests** — nobody's fault.

## How to send one more letter

- **Keep it short** — three or four lines.
- **One scene + one question** — "It snowed for the first time here today. What season is it where you are?"
- **No pressure** — instead of "why haven't you written?", try "no rush if you're busy".

> Hi! We had our first snow today. I watched it stick to the bus window and thought of you. What season is it where you are now? No rush if you're busy.

## What not to do

- **Send several letters in a row** — it feels like pressure (by default Lettie allows one extra letter while you wait; Lettie Plus lets you keep writing without waiting, but one is still enough).
- **Ask for their contact details** — asking someone who hasn't replied for a messenger ID usually ends things. More in our [pen pal safety guide](/en/blog/pen-pal-safety-guide).
- **Wait on just one person** — answer other letters in Discover meanwhile. Letters feel less lonely when several are in flight.

## When nobody answers a letter you floated

Lettie's Discover shows **newly floated letters first on their first day**; if a day passes with no reply, the letter is shown ahead of others for two weeks as a **"waiting" letter, least-seen first**. That spot goes to letters with a few real sentences, from people who open the app now and then (since October 19, 2026). If there's still no reply, change your opening: one scene and one question bring more replies than a self-introduction — see [first-letter examples](/en/blog/first-letter-examples-discover).

---

*To get past the third letter once they reply, see [keeping a pen pal conversation going](/en/blog/keep-a-pen-pal-conversation-going); the numbers come from [Lettie letter statistics](/en/letter-stats).*

*On December 25, 2026 we added to the one-extra-letter rule that Lettie Plus can keep writing without waiting, to match the app.*
`,
    },
    'new-year-letter-to-a-pen-pal': {
        id: 'new-year-letter-to-a-pen-pal',
        title: '외국 친구에게 새해 편지 쓰기 — 20개 언어 새해 인사와 예시',
        titleEn: 'New Year letter to a pen pal: "Happy New Year" in 20 languages and an example',
        seoTitle: '20개 언어 새해 인사와 외국 친구 새해 편지 예시',
        seoTitleEn: 'Happy New Year in 20 Languages + a Letter to a Pen Pal',
        description: '외국 친구에게 보내는 새해 편지 — 20개 언어 새해 인사표, 나라마다 다른 새해 풍습(연하장·포도 열두 알·해돋이), 시차에 맞춰 보내는 법, 한·영 예시 편지, 레티 새해 우표 받는 법.',
        descriptionEn: 'A New Year letter to a friend abroad: "Happy New Year" in 20 languages, New Year customs by country, timing it across time zones, an example letter and the Lettie New Year stamp.',
        date: '2026-10-20',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/new-year-hero.jpg',
        author: 'Lettie',
        keywords: ['새해 인사 외국어', '외국어 새해 인사', '새해 편지 영어', '외국 친구 새해 편지', '새해 인사말 영어', 'Happy New Year 외국어'],
        keywordsEn: ['Happy New Year in different languages', 'New Year letter to a pen pal', 'New Year message for a friend abroad', 'New Year greetings', 'New Year letter example'],
        faq: [
            { q: '여러 나라 말로 "새해 복 많이 받으세요"는 어떻게 말하나요?', a: '영어 Happy New Year, 일본어 あけましておめでとうございます(아케마시테 오메데토 고자이마스), 중국어 新年快乐(신녠 콰이러), 스페인어 ¡Feliz Año Nuevo!, 프랑스어 Bonne année! 등입니다. 본문 표에 20개 언어를 정리했습니다.' },
            { q: '새해 편지는 언제 보내야 하나요?', a: `레티 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸립니다. 먼 나라 친구라면 12월 31일에 보내면 대개 상대의 새해 전후에 닿습니다.` },
            { q: '레티 새해 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee010127').start)}부터 ${koKst(holiday('p_ee010127').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'How do you say Happy New Year in other languages?', a: 'Japanese あけましておめでとうございます (akemashite omedetō gozaimasu), Chinese 新年快乐 (xīnnián kuàilè), Spanish ¡Feliz Año Nuevo!, French Bonne année!, Korean 새해 복 많이 받으세요 (saehae bok mani badeuseyo). The table below covers 20 languages.' },
            { q: 'When should I send a New Year letter?', a: `Lettie letters take 1–${FACTS.deliveryHours.max} hours depending on distance. For a friend far away, sending on December 31 usually lands around their New Year.` },
            { q: 'How do I get the Lettie New Year stamp?', a: `Send one letter between ${enUtc(holiday('p_ee010127').start)} and ${enUtc(holiday('p_ee010127').end)} and a free stamp arrives.` },
        ],
        content: `
# 외국 친구에게 새해 편지 쓰기

외국 친구에게 보내는 새해 편지는 **상대 말로 된 새해 인사 한 줄**로 시작하면 반가움이 두 배가 됩니다. 나머지는 내 말로 써도 번역 버튼이 상대 말로 바꿔 줍니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee010127').start)}부터 ${koKst(holiday('p_ee010127').end)}까지(한국 시간) 편지 한 통을 보내면 새해 우표(${holiday('p_ee010127').artKo})를 무료로 받습니다.

## 20개 언어 새해 인사

| 언어 | 새해 인사 | 읽는 법 |
|---|---|---|
| 한국어 | 새해 복 많이 받으세요 | — |
| 영어 | Happy New Year! | 해피 뉴 이어 |
| 일본어 | あけましておめでとうございます | 아케마시테 오메데토 고자이마스 |
| 중국어 | 新年快乐 | 신녠 콰이러 |
| 스페인어 | ¡Feliz Año Nuevo! | 펠리스 아뇨 누에보 |
| 프랑스어 | Bonne année ! | 본 아네 |
| 독일어 | Frohes neues Jahr! | 프로에스 노이에스 야르 |
| 이탈리아어 | Buon anno! | 부온 안노 |
| 포르투갈어 | Feliz Ano Novo! | 펠리스 아누 노부 |
| 러시아어 | С Новым годом! | 스 노빔 고담 |
| 튀르키예어 | Mutlu yıllar! | 무틀루 이을라르 |
| 베트남어 | Chúc mừng năm mới | 쭉 믕 남 머이 |
| 인도네시아어 | Selamat Tahun Baru | 슬라맛 타훈 바루 |
| 태국어 | สวัสดีปีใหม่ | 사왓디 삐 마이 |
| 힌디어 | नया साल मुबारक | 나야 살 무바락 |
| 아랍어 | سنة سعيدة | 사나 사이다 |
| 필리핀어 | Manigong Bagong Taon! | 마니공 바공 타온 |
| 폴란드어 | Szczęśliwego Nowego Roku! | 슈쳉실리베고 노베고 로쿠 |
| 네덜란드어 | Gelukkig nieuwjaar! | 헬루키흐 니우야르 |
| 스와힐리어 | Heri ya Mwaka Mpya! | 헤리 야 므와카 음피야 |

읽는 법은 한글로 가깝게 옮긴 것입니다. 편지에는 원래 글자 그대로 붙여 넣으면 됩니다.

## 나라마다 다른 새해

| 어디 | 새해 풍경 |
|---|---|
| 일본 | 연말에는 「良いお年を(요이 오토시오, 좋은 새해 맞으세요)」, 해가 바뀐 뒤에는 「あけましておめでとう」라고 인사합니다. 연하장(年賀状)을 미리 부치면 1월 1일 아침에 한꺼번에 배달됩니다 |
| 스페인 | 자정 종소리에 맞춰 포도를 한 알씩, 열두 알 먹습니다 |
| 필리핀 | 둥근 과일을 여러 개 차려 놓고 한 해의 풍요를 빕니다 |
| 한국 | 1월 1일 해돋이를 보러 바다나 산에 갑니다. 큰 새해 명절은 음력 설날입니다 |

모든 나라가 1월 1일에 새해를 크게 쇠는 것은 아닙니다. 중국·베트남·한국은 [음력 설](/blog/lunar-new-year-letter)을, 이란은 3월 춘분 무렵의 노루즈를, 태국은 4월 송끄란을 큰 새해로 칩니다. "너희는 새해를 언제 크게 쇠어?"는 그 자체로 좋은 질문입니다.

## 시차에 맞춰 보내기

새해는 나라마다 다른 시각에 옵니다. 키리바시 라인 제도가 가장 먼저 맞고, 서울은 런던보다 9시간, 뉴욕보다 14시간 먼저 맞습니다. 레티 편지는 거리에 따라 1~${FACTS.deliveryHours.max}시간 걸려 도착하니(같은 나라 1~2시간, 먼 나라 12~24시간), **먼 나라 친구에게는 12월 31일에 보내면** 대개 상대의 새해 전후에 닿습니다. 도시별 시간은 [거리별 편지 도착 시간](/blog/letter-delivery-time-by-distance)에 있습니다.

## 예시 편지

> 새해 복 많이 받으세요! Happy New Year! 서울은 방금 새해가 됐어. 너희 동네는 아직 12월 31일이겠지? 올해 너랑 주고받은 편지 중에 네가 할머니 집 이야기를 해 준 편지가 제일 기억에 남아. 새해에 꼭 해 보고 싶은 거 하나만 알려 줄래? 나는 일주일에 한 번 편지 쓰기!

영어로: *"Happy New Year! It just turned midnight in Seoul — I guess it's still December 31 where you are. Of all our letters this year, the one about your grandma's house stayed with me the most. What's one thing you want to try this year? Mine is writing a letter every week!"*

## 쓸거리

1. **올해 주고받은 편지 중 기억에 남는 한 통** — 구체적으로.
2. **새해에 해 보고 싶은 것 하나** — 거창하지 않아도 됩니다.
3. **우리 동네의 12월 31일 밤** — 카운트다운, 종소리, 조용한 집.
4. **새해 음식** — 한국의 떡국처럼.

---

*새해 다음 기념일 우표는 [손글씨의 날](/blog/handwriting-day-letter)(1월 23일 무렵)입니다. 전체 일정은 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.*
`,
        contentEn: `
# New Year letter to a pen pal

A New Year letter to a friend abroad lands twice as warmly when it **opens with one New Year greeting in their language**. Write the rest in your own language; the translate button turns it into theirs. On Lettie, sending one letter between ${enUtc(holiday('p_ee010127').start)} and ${enUtc(holiday('p_ee010127').end)} earns a free New Year stamp (${holiday('p_ee010127').artEn}).

## "Happy New Year" in 20 languages

| Language | Greeting | Pronunciation |
|---|---|---|
| Korean | 새해 복 많이 받으세요 | saehae bok mani badeuseyo |
| English | Happy New Year! | — |
| Japanese | あけましておめでとうございます | akemashite omedetō gozaimasu |
| Chinese | 新年快乐 | xīnnián kuàilè |
| Spanish | ¡Feliz Año Nuevo! | feh-LEES AHN-yo noo-EH-vo |
| French | Bonne année ! | bun ah-NAY |
| German | Frohes neues Jahr! | FRO-es NOY-es yar |
| Italian | Buon anno! | bwon AHN-no |
| Portuguese | Feliz Ano Novo! | feh-LEES AH-noo NOH-voo |
| Russian | С Новым годом! | s NO-vym GO-dom |
| Turkish | Mutlu yıllar! | moot-LOO yuh-LAR |
| Vietnamese | Chúc mừng năm mới | chook mung nam moy |
| Indonesian | Selamat Tahun Baru | seh-LAH-mat TAH-hoon BAH-roo |
| Thai | สวัสดีปีใหม่ | sa-wat-dee pee mai |
| Hindi | नया साल मुबारक | na-ya saal mu-baa-rak |
| Arabic | سنة سعيدة | sana sa'eeda |
| Filipino | Manigong Bagong Taon! | ma-NEE-gong ba-GONG ta-ON |
| Polish | Szczęśliwego Nowego Roku! | shchen-shlee-VEH-go no-VEH-go RO-koo |
| Dutch | Gelukkig nieuwjaar! | kheh-LUK-kikh NEEW-yar |
| Swahili | Heri ya Mwaka Mpya! | HEH-ree ya MWAH-ka m-PYA |

Pronunciations are rough guides. In a letter, paste the greeting in its own script.

## New Year looks different everywhere

| Where | The New Year scene |
|---|---|
| Japan | People say 良いお年を (yoi otoshi o, "have a good year") before New Year and あけましておめでとう after it. New Year cards (nengajō) mailed ahead are all delivered on the morning of January 1 |
| Spain | Twelve grapes at midnight, one for each chime |
| Philippines | A table of round fruits for a prosperous year |
| Korea | Watching the first sunrise of January 1 by the sea or on a mountain; the bigger New Year holiday is Seollal, the lunar new year |

Not every country makes January 1 its biggest New Year. China, Vietnam and Korea celebrate the [lunar new year](/en/blog/lunar-new-year-letter), Iran celebrates Nowruz around the March equinox, and Thailand celebrates Songkran in April. "When is your big New Year?" is a good question on its own.

## Timing it across time zones

New Year arrives at different times. Kiribati's Line Islands see it first; Seoul gets there 9 hours before London and 14 hours before New York. Lettie letters take 1–${FACTS.deliveryHours.max} hours (1–2 hours within a country, 12–24 hours to faraway countries), so **for a friend far away, send on December 31** and it usually lands around their New Year. City-by-city times are in [letter delivery time by distance](/en/blog/letter-delivery-time-by-distance).

## Example letter

> Happy New Year! It just turned midnight in Seoul — I guess it's still December 31 where you are. Of all our letters this year, the one about your grandma's house stayed with me the most. What's one thing you want to try this year? Mine is writing a letter every week!

## Things to write about

1. **One letter from this year that stayed with you** — be specific.
2. **One thing you want to try next year** — it doesn't have to be big.
3. **December 31 where you live** — countdowns, bells, a quiet house.
4. **New Year food** — like Korea's rice cake soup, tteokguk.

---

*After New Year comes the [Handwriting Day](/en/blog/handwriting-day-letter) stamp (around January 23). The full schedule is in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'world-hello-day-letter': {
        id: 'world-hello-day-letter',
        title: '세계 인사의 날(11월 21일) — 20개 언어 "안녕"과 처음 쓰는 편지',
        titleEn: 'World Hello Day (November 21): hello in 20 languages, and a letter to someone new',
        seoTitle: '세계 인사의 날 11월 21일 — 20개 언어 인사말과 첫 편지',
        seoTitleEn: 'World Hello Day (Nov 21): Hello in 20 Languages',
        description: `11월 21일 세계 인사의 날 — 1973년 시작된 유래, 20개 언어 인사말(존댓말·반말까지), 레티 첫 편지 ${LETTER_STATS.openers.latin.n}통이 실제로 어떻게 인사했는지, 낯선 사람에게 보내는 첫 편지 예시.`,
        descriptionEn: `World Hello Day is November 21: where it came from, hello in 20 languages (formal and casual), how ${LETTER_STATS.openers.latin.n} real first letters on Lettie said hello, and a first letter to someone new.`,
        date: '2026-10-20',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/world-hello-day-hero.jpg',
        author: 'Lettie',
        keywords: ['세계 인사의 날', '11월 21일 세계 인사의 날', '외국어 인사말', '나라별 인사말', '세계 여러 나라 인사', '안녕 외국어'],
        keywordsEn: ['World Hello Day', 'World Hello Day 2026', 'hello in different languages', 'how to say hello in 20 languages', 'greetings around the world'],
        faq: [
            { q: '세계 인사의 날은 언제, 왜 생겼나요?', a: '매년 11월 21일입니다. 1973년 제4차 중동전쟁 뒤 미국의 매코맥 형제(브라이언·마이클)가 "갈등은 대화로 풀자"는 뜻으로 시작했고, 이날 최소 열 사람에게 인사하자고 권합니다.' },
            { q: '여러 나라 말로 "안녕하세요"는 어떻게 말하나요?', a: '일본어 こんにちは(곤니치와), 중국어 你好(니하오), 스페인어 Hola(올라), 프랑스어 Bonjour(봉주르), 힌디어 नमस्ते(나마스테), 아랍어 مرحبا(마르하바) 등입니다. 본문 표에 20개 언어와 반말·존댓말 차이를 정리했습니다.' },
            { q: '레티 세계 인사의 날 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee112126').start)}부터 ${koKst(holiday('p_ee112126').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'When is World Hello Day and why did it start?', a: 'Every November 21. Brothers Brian and Michael McCormack started it in 1973, after the Yom Kippur War, to encourage solving conflict through communication. The idea is to greet at least ten people that day.' },
            { q: 'How do you say hello in other languages?', a: 'Japanese こんにちは (konnichiwa), Chinese 你好 (nǐ hǎo), Spanish Hola, French Bonjour, Hindi नमस्ते (namaste), Arabic مرحبا (marhaban), Korean 안녕하세요 (annyeonghaseyo). The table below covers 20 languages, with formal and casual forms.' },
            { q: 'How do I get the Lettie World Hello Day stamp?', a: `Send one letter between ${enUtc(holiday('p_ee112126').start)} and ${enUtc(holiday('p_ee112126').end)} and a free stamp arrives.` },
        ],
        content: `
# 세계 인사의 날 — 20개 언어 "안녕"과 처음 쓰는 편지

**세계 인사의 날은 매년 11월 21일**입니다. 1973년 제4차 중동전쟁 뒤 미국의 매코맥 형제가 "갈등은 대화로 풀자"는 뜻으로 시작했고, 이날 최소 열 사람에게 인사해 보자고 권합니다. 낯선 사람에게 첫 편지를 띄우기 딱 좋은 날입니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee112126').start)}부터 ${koKst(holiday('p_ee112126').end)}까지(한국 시간) 편지 한 통을 보내면 세계 인사의 날 우표(${holiday('p_ee112126').artKo})를 무료로 받습니다.

## 레티 첫 편지는 어떻게 인사할까

레티 편지 통계(${koDate(LETTER_STATS.asOf)})로 라틴 문자로 쓴 첫 편지 ${LETTER_STATS.openers.latin.n}통을 보면 **Hello로 시작한 편지가 ${LETTER_STATS.openers.latin.hello}%, Hi가 ${LETTER_STATS.openers.latin.hi}%, Hey가 ${LETTER_STATS.openers.latin.hey}%**였고, 편지다운 "Dear"는 ${LETTER_STATS.openers.latin.dear}%뿐이었습니다. 한글 첫 편지 ${LETTER_STATS.openers.ko.n}통은 ${LETTER_STATS.openers.ko.annyeongAny}%가 "안녕"으로 시작했습니다. 둘에 하나는 같은 인사로 시작하니, **상대 말로 된 인사 한 줄**만으로도 첫 줄이 눈에 띕니다.

## 20개 언어 인사말

| 언어 | 인사 | 읽는 법 | 알아 둘 것 |
|---|---|---|---|
| 한국어 | 안녕하세요 / 안녕 | — | 처음엔 안녕하세요, 친해지면 안녕 |
| 영어 | Hello / Hi | 헬로 / 하이 | Hi가 더 가볍다 |
| 일본어 | こんにちは | 곤니치와 | 낮 인사. 아침은 おはよう(오하요) |
| 중국어 | 你好 | 니하오 | 윗사람에겐 您好(닌하오) |
| 스페인어 | ¡Hola! | 올라 | h는 소리 내지 않는다 |
| 프랑스어 | Bonjour / Salut | 봉주르 / 살뤼 | Salut는 친구 사이 |
| 독일어 | Hallo / Guten Tag | 할로 / 구텐 탁 | Guten Tag가 더 격식 |
| 이탈리아어 | Ciao / Buongiorno | 차오 / 부온조르노 | Ciao는 친구 사이, 헤어질 때도 |
| 포르투갈어 | Olá / Oi | 올라 / 오이 | 브라질에선 Oi를 많이 쓴다 |
| 러시아어 | Здравствуйте / Привет | 즈드라스트부이쩨 / 프리베트 | 앞이 존댓말, 뒤가 반말 |
| 튀르키예어 | Merhaba | 메르하바 | 누구에게나 무난 |
| 베트남어 | Xin chào | 신 짜오 | 누구에게나 무난 |
| 인도네시아어 | Halo / Hai | 할로 / 하이 | 시간대 인사 Selamat pagi(아침)도 많이 쓴다 |
| 태국어 | สวัสดี | 사왓디 | 말하는 사람이 남자면 끝에 ครับ(크랍), 여자면 ค่ะ(카) |
| 힌디어 | नमस्ते | 나마스테 | 두 손을 모으며 하는 인사 |
| 아랍어 | مرحبا / السلام عليكم | 마르하바 / 앗살라무 알라이쿰 | 뒤의 인사엔 وعليكم السلام(와 알라이쿰 앗살람)으로 답한다 |
| 필리핀어 | Kumusta | 쿠무스타 | "잘 지내?"라는 뜻 |
| 폴란드어 | Dzień dobry / Cześć | 젠 도브리 / 체시치 | 앞이 격식, 뒤가 친구 사이 |
| 스와힐리어 | Habari / Jambo | 하바리 / 잠보 | Habari는 "소식 어때?" |
| 페르시아어 | سلام | 살람 | 누구에게나 무난 |

## 처음 쓰는 편지 예시

> नमस्ते! 안녕, 나는 서울에 사는 직장인이야. 오늘이 세계 인사의 날이라길래 모르는 사람에게 인사를 건네 보고 싶었어. 여긴 은행잎이 다 떨어져서 길이 노래. 너희 동네는 지금 어떤 계절이야? 오늘 너에게 인사한 사람이 나 말고 또 있었으면 좋겠다.

첫 줄의 인사만 상대 말로 쓰고, 나머지는 내 말로 써도 됩니다. 편지 쓰는 화면의 번역 버튼이 상대 말로 바꿔 주고, 받는 사람은 「번역 보기」로 자기 말로 읽습니다.

## 세계 인사의 날에 해 볼 것

1. **하늘에 편지 한 통 띄우기** — 누가 받을지 모르는 편지. [발견에서 답장 받는 첫 편지 예시](/blog/first-letter-examples-discover)를 참고하세요.
2. **오래 답장 못 한 친구에게 인사** — 짧아도 됩니다. [펜팔이 답장을 안 할 때](/blog/pen-pal-not-replying)에 다시 쓰는 법이 있습니다.
3. **열 사람에게 인사하기** — 원래 취지대로. 편지 열 통이 아니어도 괜찮습니다.

---

*세계 인사의 날 다음 기념일 우표는 추수감사절입니다 — [추수감사절 감사 편지 쓰는 법](/blog/thanksgiving-letter-to-a-friend). 전체 일정은 [기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.*
`,
        contentEn: `
# World Hello Day: hello in 20 languages, and a letter to someone new

**World Hello Day is every November 21.** Brothers Brian and Michael McCormack started it in 1973, after the Yom Kippur War, to encourage people to solve conflict by talking, and the idea is to greet at least ten people that day. It's a perfect day to send a first letter to a stranger. On Lettie, sending one letter between ${enUtc(holiday('p_ee112126').start)} and ${enUtc(holiday('p_ee112126').end)} earns a free World Hello Day stamp (${holiday('p_ee112126').artEn}).

## How first letters on Lettie say hello

In Lettie's letter statistics (${enDate(LETTER_STATS.asOf)}), of ${LETTER_STATS.openers.latin.n} first letters written in Latin script, **${LETTER_STATS.openers.latin.hello}% opened with "Hello", ${LETTER_STATS.openers.latin.hi}% with "Hi" and ${LETTER_STATS.openers.latin.hey}% with "Hey"**. The letter-like "Dear" opened just ${LETTER_STATS.openers.latin.dear}%. Of ${LETTER_STATS.openers.ko.n} first letters in Korean, ${LETTER_STATS.openers.ko.annyeongAny}% began with "annyeong". With half of all letters starting the same way, **one line of hello in their language** makes your opening stand out.

## Hello in 20 languages

| Language | Hello | Pronunciation | Good to know |
|---|---|---|---|
| Korean | 안녕하세요 / 안녕 | annyeonghaseyo / annyeong | The short form is for friends |
| English | Hello / Hi | — | "Hi" is lighter |
| Japanese | こんにちは | konnichiwa | A daytime greeting; mornings are おはよう (ohayō) |
| Chinese | 你好 | nǐ hǎo | 您好 (nín hǎo) for elders |
| Spanish | ¡Hola! | OH-la | The h is silent |
| French | Bonjour / Salut | bon-ZHOOR / sa-LOO | Salut is for friends |
| German | Hallo / Guten Tag | HA-lo / GOO-ten tahk | Guten Tag is more formal |
| Italian | Ciao / Buongiorno | chow / bwon-JOR-no | Ciao is casual, and also means bye |
| Portuguese | Olá / Oi | oh-LAH / oy | Oi is everywhere in Brazil |
| Russian | Здравствуйте / Привет | ZDRAST-vooy-tye / pree-VYET | Formal, then casual |
| Turkish | Merhaba | MEHR-ha-ba | Works with anyone |
| Vietnamese | Xin chào | sin chow | Works with anyone |
| Indonesian | Halo / Hai | HA-lo / hi | Time-of-day greetings like Selamat pagi (good morning) are common |
| Thai | สวัสดี | sa-wat-DEE | Men add ครับ (khrap), women add ค่ะ (kha) |
| Hindi | नमस्ते | na-ma-STAY | Often said with palms pressed together |
| Arabic | مرحبا / السلام عليكم | MAR-ha-ban / as-sa-LAA-mu a-LAY-kum | Answer the second with وعليكم السلام (wa alaykum as-salaam) |
| Filipino | Kumusta | koo-MOOS-ta | Means "how are you?" |
| Polish | Dzień dobry / Cześć | jen DOB-ry / cheshch | Formal, then casual |
| Swahili | Habari / Jambo | ha-BAH-ree / JAHM-bo | Habari means "what's the news?" |
| Persian | سلام | sa-LAAM | Works with anyone |

## A first letter to someone new

> नमस्ते! I'm an office worker in Seoul. Today is World Hello Day, so I wanted to say hello to someone I don't know yet. The ginkgo leaves have all fallen here and the streets are yellow. What season is it where you are? I hope I'm not the only one who said hello to you today.

Write just the greeting in their language and the rest in yours. The translate button on the writing screen turns it into their language, and they can tap "Show translation" to read it in their own.

## Three things to do on World Hello Day

1. **Float one letter into the sky** — to someone you don't know yet. See [first-letter examples](/en/blog/first-letter-examples-discover).
2. **Say hello to a pen pal who went quiet** — short is fine. See [pen pal not replying?](/en/blog/pen-pal-not-replying)
3. **Greet ten people** — the original idea. They don't all have to be letters.

---

*Next on the holiday stamp calendar is Thanksgiving — see [how to write a Thanksgiving letter](/en/blog/thanksgiving-letter-to-a-friend). The full schedule is in the [holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'lunar-new-year-letter': {
        id: 'lunar-new-year-letter',
        title: '설날·춘절·뗏에 보내는 새해 편지 — 나라별 인사말과 예시 (2027)',
        titleEn: 'Lunar New Year letter to a friend: greetings for Seollal, Spring Festival and Tết (2027)',
        seoTitle: '설날·춘절·뗏 인사말과 새해 편지 예시 — 2027년 2월 6일',
        seoTitleEn: 'Lunar New Year 2027 Greetings and a Letter to a Friend',
        description: '2027년 음력 설은 2월 6일, 양의 해입니다. 한국 설날·중국 춘절·베트남 뗏·싱가포르와 말레이시아의 인사말과 풍습, 이름을 부를 때 조심할 점, 한·영 예시 편지, 레티 설날 우표 받는 법.',
        descriptionEn: 'Lunar New Year 2027 falls on February 6, the Year of the Goat. Greetings and customs for Korea, China, Vietnam, Singapore and Malaysia, what to call the holiday, an example letter and the Lettie stamp.',
        date: '2026-10-20',
        readTime: '6분',
        readTimeEn: '6 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/lunar-new-year-hero.jpg',
        author: 'Lettie',
        keywords: ['설날 인사 외국어', '춘절 인사말', '중국 설날 인사', '베트남 설날 뗏', '2027 설날', '새해 복 많이 받으세요 중국어'],
        keywordsEn: ['Lunar New Year 2027', 'Lunar New Year greetings', 'Chinese New Year greetings', 'Seollal greeting', 'Tet greeting Vietnamese', 'Lunar New Year letter'],
        faq: [
            { q: '2027년 설날은 언제인가요?', a: '음력 1월 1일인 2027년 2월 6일입니다. 정미년, 양(염소)의 해입니다.' },
            { q: '중국어·베트남어로 새해 인사는 어떻게 하나요?', a: '중국어는 新年快乐(신녠 콰이러)나 恭喜发财(궁시파차이), 광둥어는 恭喜發財(쿵헤이팟초이), 베트남어는 Chúc mừng năm mới(쭉 믕 남 머이)입니다.' },
            { q: '레티 설날 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee020627').start)}부터 ${koKst(holiday('p_ee020627').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'When is Lunar New Year 2027?', a: 'February 6, 2027, the first day of the lunar calendar. It begins the Year of the Goat (or Sheep).' },
            { q: 'How do you say Happy New Year in Chinese, Korean and Vietnamese?', a: 'Mandarin 新年快乐 (xīnnián kuàilè) or 恭喜发财 (gōngxǐ fācái), Cantonese 恭喜發財 (kung hei fat choi), Korean 새해 복 많이 받으세요 (saehae bok mani badeuseyo), Vietnamese Chúc mừng năm mới.' },
            { q: 'How do I get the Lettie Lunar New Year stamp?', a: `Send one letter between ${enUtc(holiday('p_ee020627').start)} and ${enUtc(holiday('p_ee020627').end)} and a free stamp arrives.` },
        ],
        content: `
# 설날·춘절·뗏에 보내는 새해 편지

**2027년 음력 설은 2월 6일**, 정미년 양(염소)의 해가 시작됩니다. 한국은 설날, 중국은 춘절, 베트남은 뗏(Tết)이라 부르고 싱가포르·말레이시아에서도 크게 쇱니다. 레티(Lettie)에서는 ${koKst(holiday('p_ee020627').start)}부터 ${koKst(holiday('p_ee020627').end)}까지(한국 시간) 편지 한 통을 보내면 설날 우표(${holiday('p_ee020627').artKo})를 무료로 받습니다.

## 나라별 인사말과 풍습

| 어디 | 인사 | 이맘때 |
|---|---|---|
| 한국 설날 | 새해 복 많이 받으세요 | 어른께 세배하고 세뱃돈을 받습니다. 떡국을 먹으면 한 살 더 먹는다고 합니다 |
| 중국·대만 춘절 | 新年快乐(신녠 콰이러) · 恭喜发财(궁시파차이, 부자 되세요) | 섣달그믐 밤에 온 가족이 모여 저녁(年夜饭)을 먹고, 붉은 봉투(红包)에 돈을 넣어 줍니다. 귀성 행렬(春运)이 세계에서 가장 큰 이동으로 꼽힙니다 |
| 홍콩 | 恭喜發財(쿵헤이팟초이, 광둥어) | 꽃시장과 붉은 봉투(利是) |
| 베트남 뗏 | Chúc mừng năm mới(쭉 믕 남 머이) | 세뱃돈 lì xì, 네모난 찹쌀떡 bánh chưng, 북부는 복숭아꽃, 남부는 노란 매화(hoa mai) |
| 싱가포르·말레이시아 | Gong Xi Fa Cai(궁시파차이) | 여럿이 젓가락으로 생선회 샐러드를 높이 버무리는 로헤이(撈起) |

## 이름을 부를 때

같은 명절이라도 나라마다 이름이 다릅니다. 한국 친구에게는 「설날」, 베트남 친구에게는 「Tết」, 중국 친구에게는 「春节(춘절)」처럼 **상대가 부르는 이름**으로 써 주세요. 영어로는 "Lunar New Year"가 무난하고, 중국 친구에게는 "Chinese New Year"나 "Spring Festival"도 자연스럽습니다. 잘 모르겠다면 "너희는 이 명절을 뭐라고 불러?"라고 물어보는 것도 좋은 편지 거리입니다.

## 예시 편지

> 새해 복 많이 받으세요! 新年快乐! 여긴 어제 온 가족이 모여 떡국을 먹었어. 떡국을 먹으면 한 살 더 먹는 거라서, 나는 오늘부로 한 살 늘었어. 너희 집은 섣달그믐 밤에 뭘 먹어? 붉은 봉투에는 보통 얼마쯤 넣는지도 궁금해. 양의 해에는 좋은 일만 있길!

영어로: *"Happy Lunar New Year! My whole family gathered yesterday for tteokguk, rice cake soup. In Korea, eating it means you're officially a year older, so I aged a year overnight. What does your family eat on New Year's Eve? I'm also curious how much usually goes into a red envelope. Wishing you a wonderful Year of the Goat!"*

## 알아 둘 것

- **설날 우표 안내 알림은 ${holiday('p_ee020627').countries!.join('·')} 사용자에게 갑니다.** 우표는 나라와 상관없이 누구나 받을 수 있습니다.
- **같은 아시아 안이라면 편지는 보통 몇 시간 안에 닿습니다.** 한국에서 도쿄·타이베이·마닐라는 3~6시간, 하노이·방콕은 6~12시간 구간입니다([거리별 도착 시간](/blog/letter-delivery-time-by-distance)).
- **양력 새해 편지**는 [외국 친구에게 새해 편지 쓰기](/blog/new-year-letter-to-a-pen-pal)에 있습니다.

---

*설날 다음 기념일 우표는 밸런타인데이입니다 — [친구에게 보내는 밸런타인 편지](/blog/valentines-letter-to-a-friend). 전체 일정은 [2026~2027 기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에 있습니다.*
`,
        contentEn: `
# Lunar New Year letter to a friend

**Lunar New Year 2027 falls on February 6**, the start of the Year of the Goat (or Sheep). Korea calls it Seollal, China calls it the Spring Festival (春节), Vietnam calls it Tết, and it's a major holiday in Singapore and Malaysia too. On Lettie, sending one letter between ${enUtc(holiday('p_ee020627').start)} and ${enUtc(holiday('p_ee020627').end)} earns a free Lunar New Year stamp (${holiday('p_ee020627').artEn}).

## Greetings and customs by country

| Where | Greeting | The season |
|---|---|---|
| Korea (Seollal) | 새해 복 많이 받으세요 (saehae bok mani badeuseyo) | Bowing to elders (sebae) for New Year money; eating rice cake soup (tteokguk) makes you a year older |
| China & Taiwan (Spring Festival) | 新年快乐 (xīnnián kuàilè) · 恭喜发财 (gōngxǐ fācái, "wishing you prosperity") | A family reunion dinner on New Year's Eve and red envelopes (hóngbāo); the travel rush (chūnyùn) is often called the largest annual migration on Earth |
| Hong Kong | 恭喜發財 (kung hei fat choi, Cantonese) | Flower markets and red packets (lai see) |
| Vietnam (Tết) | Chúc mừng năm mới | Lucky money (lì xì), square sticky rice cakes (bánh chưng), peach blossoms in the north and yellow apricot blossoms (hoa mai) in the south |
| Singapore & Malaysia | Gong Xi Fa Cai | Lo hei: tossing a raw-fish salad high with chopsticks, together |

## What to call the holiday

The same holiday goes by different names. Call it what your friend calls it: "Seollal" for a Korean friend, "Tết" for a Vietnamese friend, "Spring Festival" or "Chinese New Year" for a friend in China. "Lunar New Year" is a safe default in English, and "What do you call this holiday?" is a good question for a letter in itself.

## Example letter

> Happy Lunar New Year! My whole family gathered yesterday for tteokguk, rice cake soup. In Korea, eating it means you're officially a year older, so I aged a year overnight. What does your family eat on New Year's Eve? I'm also curious how much usually goes into a red envelope. Wishing you a wonderful Year of the Goat!

## Good to know

- **The Lunar New Year stamp reminder goes to people in ${holiday('p_ee020627').countries!.join(', ')}**, but anyone anywhere can earn the stamp.
- **Within Asia, letters usually arrive within hours.** From Seoul, Tokyo, Taipei and Manila are in the 3–6 hour band; Hanoi and Bangkok are 6–12 hours ([delivery time by distance](/en/blog/letter-delivery-time-by-distance)).
- **For January 1**, see [New Year letter to a pen pal](/en/blog/new-year-letter-to-a-pen-pal).

---

*After Lunar New Year comes the Valentine's Day stamp — see [a Valentine's letter to a friend](/en/blog/valentines-letter-to-a-friend). The full schedule is in the [2026–2027 holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'how-to-end-a-letter-to-a-pen-pal': {
        id: 'how-to-end-a-letter-to-a-pen-pal',
        title: '편지 마지막 문구·끝맺음 쓰는 법 — 상황별 끝인사·맺음말과 영어 표현',
        titleEn: 'How to end a letter to a pen pal: 25 sign-offs and how real letters end',
        seoTitle: '편지 마지막 문구·맺음말 예시 — 상황별 끝인사와 영어 표현',
        seoTitleEn: 'How to End a Letter to a Pen Pal: 25 Sign-offs',
        description: `편지 마지막 문구는 친구에겐 "또 편지할게! 민지가", 부모님께는 "늘 건강하세요. 딸 민지 올림"처럼 씁니다. 상황별 끝인사와 영어 마지막 문장 12개·맺음말 25개. 올림·드림 쓰는 법과 메일 맺음말도 있습니다. 레티 한글 편지 ${LETTER_ENDINGS.ko.n}통의 ${LETTER_ENDINGS.ko.none}%는 끝인사 없이 끝났습니다.`,
        descriptionEn: `${LETTER_ENDINGS.en.none}% of ${LETTER_ENDINGS.en.n} English letters on Lettie ended with no sign-off at all. How to close with three lines (a question, a warm line, a sign-off), 25 sign-offs by tone, and what to avoid.`,
        date: '2026-10-20',
        updated: '2026-12-28',
        updatedEn: '2026-10-20',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/app-letter.png',
        author: 'Lettie',
        keywords: ['편지 끝인사', '편지 맺음말', '맺음말', '끝인사', '편지 끝맺음', '편지 마지막 문구', '편지 마지막 이름', '영어 편지 끝인사', '영어 편지 맺음말 표현'],
        keywordsEn: ['how to end a letter to a pen pal', 'letter sign-offs', 'how to end a letter to a friend', 'letter closings', 'pen pal letter ending', 'friendly letter closing'],
        faq: [
            { q: '펜팔 편지는 어떻게 끝내면 좋나요?', a: '상대가 답할 질문 하나, 따뜻한 한 줄, 맺음말과 이름 — 이 세 줄이면 됩니다. 예: "너희 동네는 지금 무슨 계절이야? 오늘도 좋은 하루 보내. Take care, 민지"' },
            { q: '편지 마지막에 이름은 어떻게 쓰나요?', a: '부모님·선생님처럼 높여야 할 분께는 "민지 올림"이 가장 무난하고, "민지 드림"도 높임으로 널리 씁니다. 친구나 동생에게는 "민지가"나 "민지 씀"이라고 씁니다. 날짜는 이름 위나 아래에 적습니다.' },
            { q: '영어 편지 맺음말은 뭐가 무난한가요?', a: '펜팔에게는 Take care, Talk soon, Best wishes, Warm wishes가 무난합니다. Sincerely·Kind regards는 업무 편지 느낌이고, Love·Hugs는 친해진 뒤에 쓰는 편이 좋습니다.' },
            { q: '실제 편지는 어떻게 끝나나요?', a: `레티 편지 데이터(${LETTER_ENDINGS.asOf})로 영어 편지 ${LETTER_ENDINGS.en.n}통 중 ${LETTER_ENDINGS.en.none}%는 끝인사가 없었고, ${LETTER_ENDINGS.en.question}%는 질문으로, ${LETTER_ENDINGS.en.nameSign}%는 이름으로 끝났습니다.` },
        ],
        faqEn: [
            { q: 'How should I end a letter to a pen pal?', a: 'Three lines: a question for them to answer, one warm line, and a sign-off with your name. For example: "What season is it where you are now? Have a lovely week. Take care, Minji"' },
            { q: 'What sign-off works for a pen pal?', a: 'Take care, Talk soon, Best wishes and Warm wishes all work. Sincerely and Kind regards feel like work email; save Love and Hugs for once you know each other well.' },
            { q: 'How do real pen pal letters end?', a: `In Lettie letter data (${LETTER_ENDINGS.asOf}), ${LETTER_ENDINGS.en.none}% of ${LETTER_ENDINGS.en.n} English letters had no sign-off, ${LETTER_ENDINGS.en.question}% ended with a question and ${LETTER_ENDINGS.en.nameSign}% ended with the writer's name.` },
        ],
        content: `
# 편지 끝인사·맺음말 쓰는 법

편지 끝맺음은 **질문 하나 → 따뜻한 한 줄 → 맺음말과 이름**, 이 세 줄이면 됩니다. 받는 사람에 따라 말만 바꾸면 됩니다. 친구에게는 "또 편지할게! 민지가", 부모님께는 "늘 건강하세요. 딸 민지 올림"처럼 씁니다. 레티(Lettie) 편지를 세어 보니 끝인사를 쓰는 사람은 생각보다 적었습니다. 마지막 세 줄만 챙겨도 편지가 눈에 띄게 편지다워집니다.

## 상황별 편지 마지막 문구·끝인사 예시

| 받는 사람 | 끝인사·맺음말 예시 | 이름 쓰는 법 |
|---|---|---|
| 친구 | "또 편지할게!", "답장 기다릴게", "감기 조심하고 잘 지내" | 민지가 · 민지 씀 |
| 처음 편지하는 펜팔 | "천천히 답장해 주셔도 괜찮아요", "다음 편지에서 또 이야기 들려주세요" | 서울에서 민지 드림 |
| 부모님 | "늘 건강하세요", "사랑해요, 곧 찾아뵐게요" | 딸 민지 올림 |
| 선생님·윗사람 | "늘 건강하시고 행복하시길 바랍니다", "가르쳐 주셔서 감사합니다" | 제자 민지 올림 |
| 메일·격식 있는 편지 | "읽어 주셔서 감사합니다", "좋은 하루 보내시기 바랍니다" | 김민지 드림 |
| 감사 편지 | "다시 한번 진심으로 감사드립니다" | 민지 드림 |
| 생일 편지 | "다시 한번 생일 축하해!", "올해는 좋은 일만 가득하길" | 너의 친구 민지가 |
| 연인 | "오늘도 고마워", "보고 싶어" | 너의 민지가 |

계절 인사를 한 줄 더하면 편지다워집니다. 겨울엔 "추운 날씨에 감기 조심하세요", 여름엔 "더위 조심하세요"처럼 씁니다.

### 이름은 어떻게 쓰나요 — 올림·드림·씀·가

- **올림**: 부모님·선생님처럼 높여야 할 분께 가장 무난합니다. "딸 민지 올림", "제자 민지 올림"처럼 관계를 이름 앞에 둡니다.
- **드림**: 윗사람이나 처음 편지하는 사람에게 두루 쓰는 높임입니다. "민지 드림".
- **씀·가**: 친구나 동생처럼 편한 사이에 씁니다. "민지 씀", "민지가".
- **날짜**는 이름 위나 아래에 "2026년 11월 26일"처럼 적습니다.
- **영어 편지**에는 올림·드림에 딱 맞는 말이 없어서, 맺음말 다음 줄에 이름만 씁니다. 부모님께는 "Love,", 선생님께는 "Best wishes,"나 "With gratitude,", 격식 있는 편지에는 "Sincerely,"처럼 맺음말로 거리와 격식을 나타냅니다.

## 실제 편지는 어떻게 끝날까

레티 운영 데이터(${koDate(LETTER_ENDINGS.asOf)}, 사람이 쓴 40자 이상 편지의 마지막 80자)를 셌습니다.

| 끝맺음 | 영어 편지 ${LETTER_ENDINGS.en.n}통 | 한글 편지 ${LETTER_ENDINGS.ko.n}통 |
|---|---|---|
| 끝인사 없이 끝남 | ${LETTER_ENDINGS.en.none}% | ${LETTER_ENDINGS.ko.none}% |
| 질문으로 끝남 | ${LETTER_ENDINGS.en.question}% | ${LETTER_ENDINGS.ko.question}% |
| 답장 기다림 (looking forward… / 답장 기다릴게) | ${LETTER_ENDINGS.en.lookingForward}% | ${LETTER_ENDINGS.ko.askReply}% |
| 좋은 하루 보내 | ${LETTER_ENDINGS.en.niceDay}% | ${LETTER_ENDINGS.ko.niceDay}% |
| 고마워 | ${LETTER_ENDINGS.en.thanks}% | ${LETTER_ENDINGS.ko.thanks}% |
| Take care | ${LETTER_ENDINGS.en.takeCare}% | — |
| Best wishes·Regards 같은 맺음말 | ${LETTER_ENDINGS.en.regards}% | — |
| 이름으로 서명 | ${LETTER_ENDINGS.en.nameSign}% | ${LETTER_ENDINGS.ko.nameSign}% |

한 편지가 여러 갈래에 들 수 있어 합은 100%가 넘습니다. 영어 편지 10통 중 6통이 그냥 끝나고, 맺음말과 이름까지 쓴 편지는 열에 하나도 안 됩니다. 메신저처럼 쓰는 습관 때문일 겁니다.

## 마지막 세 줄

1. **질문 하나** — 상대가 답장을 시작할 자리를 남깁니다. "너희 동네는 지금 무슨 계절이야?"
2. **따뜻한 한 줄** — "오늘도 좋은 하루 보내", "감기 조심해".
3. **맺음말과 이름** — "Take care, 민지". 이름 한 단어가 편지를 편지로 만듭니다.

## 영어 편지 마지막 문구 12개

맺음말(아래 25개) 바로 앞에 쓰는 한 줄입니다. 레티 영어 편지 ${LETTER_ENDINGS.en.n}통에서 가장 많이 쓰인 마지막 인사는 답장을 기다린다는 말(looking forward·hear from you·write back 등, ${LETTER_ENDINGS.en.lookingForward}%)이었습니다.

| 영어 문장 | 뜻 | 쓰기 좋은 때 |
|---|---|---|
| I hope to hear from you soon. | 곧 소식 듣길 바라. | 답장을 부드럽게 청할 때 |
| Write back whenever you can. | 시간 날 때 답장해 줘. | 재촉하지 않고 |
| No rush, take your time. | 천천히 답해도 돼. | 상대가 바쁘다고 했을 때 |
| I can't wait to read your next letter. | 다음 편지가 벌써 기다려져. | 몇 통 주고받은 뒤 |
| Thanks again for your lovely letter. | 다정한 편지 다시 한번 고마워. | 답장 끝에 |
| Let me know what you think! | 네 생각도 알려 줘! | 질문을 던진 뒤 |
| Say hi to your family for me. | 가족들에게 안부 전해 줘. | 가족 이야기가 나왔을 때 |
| Take care of yourself. | 몸 잘 챙겨. | 언제나, 상대가 아팠다면 특히 |
| Stay warm! | 따뜻하게 지내! | 겨울 |
| Have a great weekend! | 즐거운 주말 보내! | 주말 앞 |
| Good luck with your exams! | 시험 잘 봐! | 상대가 말한 일정이 있을 때 |
| Happy New Year! | 새해 복 많이 받아! | 연말연시 — [새해 편지 예시](/blog/new-year-letter-to-a-pen-pal) |

예: "Good luck with your exams! I hope to hear from you soon. / Take care, / Minji"

## 영어 맺음말 25개

| 맺음말 | 느낌 |
|---|---|
| Take care, | 가장 무난 |
| Talk soon, | 가볍고 친근 |
| Write soon, | 답장을 기다린다는 뜻을 부드럽게 |
| Looking forward to your next letter, | 정성스럽게 |
| Can't wait to hear from you, | 반가움을 크게 |
| Until next time, | 다음 편지를 기약 |
| Best wishes, | 처음 편지에도 무난 |
| All the best, | 무난 |
| Warm wishes, | 따뜻하게 |
| Warmly, | 짧고 따뜻하게 |
| Cheers, | 영국·호주식 가벼운 인사 |
| Stay well, | 안부를 담아 |
| Stay warm, | 겨울에 |
| Have a lovely week, | 요일을 바꿔 쓰기 좋다 |
| Wishing you a great day, | 밝게 |
| Sending good vibes from Seoul, | 도시 이름만 바꿔 쓰기 |
| Greetings from Korea, | 나라 이름을 넣어 |
| Your friend from Busan, | 몇 통 주고받은 뒤 |
| Your pen pal, | 펜팔다운 서명 |
| Keep in touch, | 오래 이어 가자는 뜻 |
| With gratitude, | 고마운 일이 있었을 때 |
| Bye for now, | 아주 가볍게 |
| Hugs, | 친해진 뒤에 |
| Love, | 아주 친해진 뒤에 |
| Kind regards, | 격식 — 펜팔에겐 딱딱하게 느껴질 수 있다 |

## 피해야 할 것

- **처음 편지에 Love·Hugs** — 친해지기 전엔 부담스러울 수 있습니다.
- **"빨리 답장해 줘"** — 재촉으로 읽힙니다. "천천히 답해도 돼"가 낫습니다.
- **서명에 연락처 넣기** — 전화번호·메신저 아이디는 편지에 쓰지 마세요. [펜팔 안전 가이드](/blog/pen-pal-safety-guide)를 참고하세요.

## 예시

> …그래서 이번 주말엔 처음으로 김장을 도와 봤어. 너희 집에도 겨울을 준비하는 음식이 있어? 추워지는데 따뜻하게 지내.
> Take care,
> 민지

---

*편지 첫 줄은 [펜팔 첫 편지 쓰는 법](/blog/how-to-start-penpal)에, 무엇을 쓸지는 [펜팔에게 무엇을 쓸까](/blog/what-to-write-to-a-pen-pal)에 있습니다. 숫자는 [레티 편지 통계](/letter-stats)와 같은 기준(AI·운영자·시험 계정 제외)으로 셌고, 편지 내용은 공개하지 않습니다.*
`,
        contentEn: `
# How to end a letter to a pen pal

Close a pen pal letter with three lines: **a question → one warm line → a sign-off and your name**. When we counted how letters on Lettie actually end, far fewer people sign off than you might think, so those last three lines make a letter feel like a letter.

## How real letters end

We counted the last 80 characters of every human-written letter over 40 characters in Lettie's data (${enDate(LETTER_ENDINGS.asOf)}).

| Ending | ${LETTER_ENDINGS.en.n} English letters | ${LETTER_ENDINGS.ko.n} Korean letters |
|---|---|---|
| No sign-off at all | ${LETTER_ENDINGS.en.none}% | ${LETTER_ENDINGS.ko.none}% |
| Ends with a question | ${LETTER_ENDINGS.en.question}% | ${LETTER_ENDINGS.ko.question}% |
| Waiting for a reply ("looking forward…") | ${LETTER_ENDINGS.en.lookingForward}% | ${LETTER_ENDINGS.ko.askReply}% |
| "Have a nice day" | ${LETTER_ENDINGS.en.niceDay}% | ${LETTER_ENDINGS.ko.niceDay}% |
| Thanks | ${LETTER_ENDINGS.en.thanks}% | ${LETTER_ENDINGS.ko.thanks}% |
| Take care | ${LETTER_ENDINGS.en.takeCare}% | — |
| Best wishes, Regards and similar | ${LETTER_ENDINGS.en.regards}% | — |
| Signed with a name | ${LETTER_ENDINGS.en.nameSign}% | ${LETTER_ENDINGS.ko.nameSign}% |

A letter can fall into more than one row, so columns add up to more than 100%. Six in ten English letters simply stop, and fewer than one in ten signs off with a name. Messaging-app habits, probably.

## The last three lines

1. **One question** — it gives them a place to start their reply. "What season is it where you are?"
2. **One warm line** — "Have a lovely week." "Stay warm."
3. **A sign-off and your name** — "Take care, Minji." One word of name turns a message into a letter.

## 25 sign-offs

| Sign-off | Tone |
|---|---|
| Take care, | The safest choice |
| Talk soon, | Light and friendly |
| Write soon, | A gentle "please reply" |
| Looking forward to your next letter, | Thoughtful |
| Can't wait to hear from you, | Excited |
| Until next time, | Looking ahead |
| Best wishes, | Fine even for a first letter |
| All the best, | Neutral |
| Warm wishes, | Warm |
| Warmly, | Short and warm |
| Cheers, | Casual, British or Australian flavour |
| Stay well, | Caring |
| Stay warm, | For winter |
| Have a lovely week, | Swap in any day |
| Wishing you a great day, | Bright |
| Sending good vibes from Seoul, | Swap in your city |
| Greetings from Korea, | Swap in your country |
| Your friend from Busan, | After a few letters |
| Your pen pal, | Classic |
| Keep in touch, | For the long run |
| With gratitude, | When they did something kind |
| Bye for now, | Very casual |
| Hugs, | Once you're close |
| Love, | Once you're very close |
| Kind regards, | Formal; can feel stiff with a pen pal |

## What to avoid

- **Love or Hugs in a first letter** — it can feel like too much too soon.
- **"Reply ASAP"** — it reads as pressure. "No rush" works better.
- **Contact details in your signature** — keep phone numbers and messenger IDs out of letters. See our [pen pal safety guide](/en/blog/pen-pal-safety-guide).

## Example

> …so this weekend I helped make kimchi for the winter for the first time. Does your family make any food to get ready for winter? It's getting cold, so stay warm.
> Take care,
> Minji

---

*For opening lines, see [how to start a pen pal letter](/en/blog/how-to-start-penpal); for what to write, see [what to write to a pen pal](/en/blog/what-to-write-to-a-pen-pal). The numbers use the same rules as [Lettie letter statistics](/en/letter-stats) (AI, operator and test accounts excluded), and no letter text is published.*
`,
    },
    'what-language-do-pen-pals-write-in': {
        id: 'what-language-do-pen-pals-write-in',
        title: `펜팔은 어떤 말로 편지를 쓸까 — 영어 못해도 될까? 레티 편지 ${LETTER_LANGS.letters.toLocaleString('en-US')}통 데이터`,
        titleEn: `What language do pen pals write in? Do you need English? Data from ${LETTER_LANGS.letters.toLocaleString('en-US')} letters`,
        seoTitle: '펜팔은 어떤 말로 쓸까 — 영어 못해도 될까 (편지 데이터)',
        seoTitleEn: 'What Language Do Pen Pals Write In? Letter Data',
        description: `말이 다르고 둘 다 영어권이 아닌 두 사람 사이 편지 중 영어는 ${LETTER_LANGS.noEnglishPairs.english}%뿐, ${LETTER_LANGS.noEnglishPairs.own}%는 쓴 사람의 나라 말이었습니다. 레티 편지 ${LETTER_LANGS.letters.toLocaleString('en-US')}통(${LETTER_LANGS.countries}개 나라)의 언어를 셌습니다.`,
        descriptionEn: `Between two people who share no language and live outside English-speaking countries, only ${LETTER_LANGS.noEnglishPairs.english}% of letters were in English; ${LETTER_LANGS.noEnglishPairs.own}% were in the writer's own language. Lettie's own data from ${LETTER_LANGS.letters.toLocaleString('en-US')} letters, ${LETTER_LANGS.countries} countries.`,
        date: '2026-11-06',
        readTime: '4분',
        readTimeEn: '4 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/app-letter.png',
        author: 'Lettie',
        keywords: ['펜팔 영어 못해도', '외국인 펜팔 언어', '펜팔 어떤 언어로', '영어 못해도 외국인 친구', '번역 펜팔', '펜팔 편지 언어'],
        keywordsEn: ['what language do pen pals write in', 'do you need english for a pen pal', 'pen pal without english', 'pen pal in your own language', 'pen pal translation', 'international pen pal language'],
        faq: [
            { q: '영어를 못해도 외국인 펜팔을 할 수 있나요?', a: `네. 레티 편지 데이터(${koDate(LETTER_LANGS.asOf)})로 서로 말이 다르고 둘 다 영어권이 아닌 두 사람 사이 편지 ${LETTER_LANGS.noEnglishPairs.n}통 중 영어는 ${LETTER_LANGS.noEnglishPairs.english}%였고 ${LETTER_LANGS.noEnglishPairs.own}%는 쓴 사람의 나라 말이었습니다. 받는 사람은 자기 앱 언어로 번역해 읽습니다.` },
            { q: '펜팔 편지는 주로 어떤 언어로 쓰나요?', a: `레티 편지 ${LETTER_LANGS.letters.toLocaleString('en-US')}통 중 영어가 ${LETTER_LANGS.share.en}%, 중국어 ${LETTER_LANGS.share.zh}%, 한국어 ${LETTER_LANGS.share.ko}%였습니다. 영어가 많은 건 미국·인도·나이지리아처럼 영어를 쓰는 나라 사람이 많기 때문입니다.` },
            { q: '레티 번역은 무료인가요?', a: `편지 번역은 하루 ${FACTS.translateFreePerDay}번 무료이고 Lettie Plus는 무제한입니다. 같은 날 같은 편지를 다시 번역하면 세지 않습니다. 번역은 읽는 사람의 앱 언어(${FACTS.languagesRounded.replace('+', '개 넘는')} 언어)로 됩니다.` },
        ],
        faqEn: [
            { q: 'Can I have a pen pal if I don\'t speak English?', a: `Yes. In Lettie's letter data (${enDate(LETTER_LANGS.asOf)}), of ${LETTER_LANGS.noEnglishPairs.n} letters between two people who speak different languages and live outside English-speaking countries, ${LETTER_LANGS.noEnglishPairs.english}% were in English and ${LETTER_LANGS.noEnglishPairs.own}% were in the writer's own language. The reader translates them into their app language.` },
            { q: 'What language do most pen pals write in?', a: `Of ${LETTER_LANGS.letters.toLocaleString('en-US')} letters on Lettie, ${LETTER_LANGS.share.en}% were in English, ${LETTER_LANGS.share.zh}% Chinese and ${LETTER_LANGS.share.ko}% Korean. English leads because many writers live in English-speaking countries such as the US, India and Nigeria.` },
            { q: 'Is translation free on Lettie?', a: `Translating letters is free ${FACTS.translateFreePerDay} times a day and unlimited with Lettie Plus. Translating the same letter again on the same day doesn't count. Letters are translated into the reader's app language (${FACTS.languagesRounded} languages).` },
        ],
        content: `
# 펜팔은 어떤 말로 편지를 쓸까

**영어를 못해도 펜팔은 됩니다.** 말이 다르고 둘 다 영어권에 살지 않는 두 사람 사이 편지 중 영어로 쓴 것은 ${LETTER_LANGS.noEnglishPairs.english}%뿐이었습니다. ${LETTER_LANGS.noEnglishPairs.own}%는 쓴 사람이 자기 나라 말로 썼고, 받는 사람은 번역해 읽었습니다.

레티(Lettie)가 직접 센 숫자입니다. ${koDate(LETTER_LANGS.asOf)} 기준 사람이 쓴 편지 ${LETTER_LANGS.letters.toLocaleString('en-US')}통(${LETTER_LANGS.people}명, ${LETTER_LANGS.countries}개 나라)의 앞 100자로 어떤 말인지 가렸습니다. 편지 내용은 공개하지 않습니다.

## 전체로는 영어가 ${LETTER_LANGS.share.en}%

| 언어 | 편지 |
|---|---|
| 영어 | ${LETTER_LANGS.share.en}% |
| 중국어 | ${LETTER_LANGS.share.zh}% |
| 한국어 | ${LETTER_LANGS.share.ko}% |
| 키릴 문자(대부분 러시아어) | ${LETTER_LANGS.share.cyr}% |
| 튀르키예어 | ${LETTER_LANGS.share.tr}% |
| 독일어 | ${LETTER_LANGS.share.de}% |
| 스페인어·포르투갈어·이탈리아어·프랑스어·아랍 문자 | 각 ${LETTER_LANGS.share.es}% 안팎 |
| 가리지 못함 | ${LETTER_LANGS.unsure}% |

영어가 많은 이유는 쓰는 사람이 사는 나라입니다. 미국·인도·나이지리아·영국·우간다처럼 영어를 쓰는 나라에서 온 편지가 많습니다. 그래서 "펜팔은 영어로 한다"는 인상이 생기지만, 영어권 밖 사람들끼리만 떼어 보면 이야기가 달라집니다.

## 말이 다른 두 사람 사이

| 묶음 | 편지 (사람) | 영어 | 쓴 사람의 나라 말 | 받는 사람의 나라 말 | 그 밖 |
|---|---|---|---|---|---|
| 나라가 다른 두 사람 | ${LETTER_LANGS.cross.n}통 (${LETTER_LANGS.cross.people}명) | ${LETTER_LANGS.cross.english}% | ${LETTER_LANGS.cross.own}% | ${LETTER_LANGS.cross.theirs}% | ${LETTER_LANGS.cross.other}% |
| 둘 다 영어권이 아니고 말이 다름 | ${LETTER_LANGS.noEnglishPairs.n}통 (${LETTER_LANGS.noEnglishPairs.people}명) | **${LETTER_LANGS.noEnglishPairs.english}%** | **${LETTER_LANGS.noEnglishPairs.own}%** | ${LETTER_LANGS.noEnglishPairs.theirs}% | ${LETTER_LANGS.noEnglishPairs.other}% |
| 영어권이 아닌 나라 → 영어권(미국·영국 등) | ${LETTER_LANGS.toNativeEnglish.n}통 (${LETTER_LANGS.toNativeEnglish.people}명) | ${LETTER_LANGS.toNativeEnglish.english}% | ${LETTER_LANGS.toNativeEnglish.own}% | — | ${LETTER_LANGS.toNativeEnglish.other}% |

- 한국 사람이 튀르키예 사람에게 쓸 때처럼 공통어가 없는 경우, 넷 중 셋은 영어가 아니었습니다.
- 미국·영국·캐나다·호주·뉴질랜드·아일랜드에 사는 사람에게 보낼 때도 절반 가까이(${LETTER_LANGS.toNativeEnglish.own}%)는 자기 나라 말로 썼습니다.
- 상대의 말로 쓴 편지도 ${LETTER_LANGS.noEnglishPairs.theirs}% 있었습니다. 배우는 말로 한두 문장 써 보는 사람들입니다.

몇 사람이 편지를 많이 쓰면 숫자가 기울 수 있어 사람 기준으로도 셌습니다. 말이 다른 영어권 밖 두 사람 묶음에서 주로 자기 말로 쓴 사람은 ${LETTER_LANGS.noEnglishPairs.byPerson.own}%, 주로 영어로 쓴 사람은 ${LETTER_LANGS.noEnglishPairs.byPerson.english}%였습니다. 사람으로 세면 영어 쪽이 조금 늘지만, 그래도 자기 말이 더 많습니다.

## 나라별로 보면

영어권이 아닌 나라 중 나라 밖으로 30통 이상, 보낸 사람 5명 이상인 나라만 적었습니다.

| 보낸 사람의 나라 | 나라 밖으로 보낸 편지 | 보낸 사람 | 영어 | 자기 나라 말 |
|---|---|---|---|---|
${LETTER_LANGS.byCountry.map(([cc, n, p, en, own]) => `| ${({ KR: '한국', CN: '중국', TR: '튀르키예', BR: '브라질' } as Record<string, string>)[cc] ?? cc} | ${n}통 | ${p}명 | ${en}% | ${own}% |`).join('\n')}

한국에서 나라 밖으로 보낸 편지는 대부분 한국어였고, 영어는 ${LETTER_LANGS.byCountry[0][3]}%였습니다. 표본이 작은 나라(브라질 5명)는 몇 사람의 습관이 그대로 드러나니 가볍게 보세요.

## 처음 보는 사람에게도

하늘에 띄우는 공개 편지는 누가 읽을지 모르고 씁니다. 영어권이 아닌 나라 사람이 띄운 편지 ${LETTER_LANGS.publicNonEnglish.n}통(${LETTER_LANGS.publicNonEnglish.people}명) 중 영어는 ${LETTER_LANGS.publicNonEnglish.english}%였습니다. 나머지는 자기 말로 띄웠고, 주운 사람이 번역해 읽었습니다.

## 그래서, 영어가 필요할까

- **필요 없습니다.** 레티는 편지를 읽는 사람의 앱 언어(${FACTS.languagesRounded.replace('+', '개 넘는')} 언어)로 번역합니다. 「번역 보기」를 누르면 그 자리에서 번역으로 바뀌고, 「원문만 보기」로 되돌립니다.
- 편지 번역은 **하루 ${FACTS.translateFreePerDay}번 무료**, Lettie Plus는 무제한입니다. 같은 날 같은 편지를 다시 번역하면 세지 않습니다.
- 상대 말로 인사 한 줄을 써 보면 반가워합니다. 쓰는 요령은 [언어가 다른 사람에게 편지 쓰는 법](/blog/writing-across-languages)에 있습니다.
- 영어를 연습하고 싶다면 영어로 써도 됩니다. [펜팔로 언어 배우기](/blog/pen-pal-for-language-learning)를 참고하세요.

## 어떻게 셌나

- **대상:** 레티에서 사람이 쓴 편지(대화 편지와 공개로 띄운 편지). AI 계정·운영자·시험 계정은 뺐고, [레티 편지 통계](/letter-stats)와 같은 기준입니다.
- **언어 판별:** 편지 앞 100자. 한글·가나·한자·키릴·아랍·데바나가리·타이 문자는 문자로, 라틴 문자는 언어마다 자주 쓰는 낱말(the·and, que·hola, você·eu …)로 가렸습니다. 대략값이고 ${LETTER_LANGS.unsure}%는 가리지 못했습니다. 중국어는 간체와 번체를 합쳤습니다.
- **영어권:** 미국·영국·캐나다·호주·뉴질랜드·아일랜드, 그리고 인도·나이지리아·필리핀처럼 영어가 공용어인 나라. "둘 다 영어권이 아닌" 묶음에서는 이 나라를 모두 뺐습니다.
- 답장률 같은 대화 지표는 표본이 작아 공개하지 않습니다.
`,
        contentEn: `
# What language do pen pals write in?

**You don't need English to have a pen pal.** Between two people who speak different languages and both live outside English-speaking countries, only ${LETTER_LANGS.noEnglishPairs.english}% of letters were written in English. ${LETTER_LANGS.noEnglishPairs.own}% were written in the writer's own language, and the reader translated them.

These are Lettie's own numbers. As of ${enDate(LETTER_LANGS.asOf)}, we looked at the first 100 characters of ${LETTER_LANGS.letters.toLocaleString('en-US')} human-written letters (${LETTER_LANGS.people} people, ${LETTER_LANGS.countries} countries) to tell which language each was written in. We don't publish letter text.

## Overall, ${LETTER_LANGS.share.en}% are in English

| Language | Letters |
|---|---|
| English | ${LETTER_LANGS.share.en}% |
| Chinese | ${LETTER_LANGS.share.zh}% |
| Korean | ${LETTER_LANGS.share.ko}% |
| Cyrillic script (mostly Russian) | ${LETTER_LANGS.share.cyr}% |
| Turkish | ${LETTER_LANGS.share.tr}% |
| German | ${LETTER_LANGS.share.de}% |
| Spanish, Portuguese, Italian, French, Arabic script | about ${LETTER_LANGS.share.es}% each |
| Couldn't tell | ${LETTER_LANGS.unsure}% |

English leads because of where writers live: many letters come from English-speaking countries such as the US, India, Nigeria, the UK and Uganda. That's why pen pals seem to "happen in English". Look only at people outside the English-speaking world and the picture changes.

## Between people who don't share a language

| Group | Letters (people) | English | Writer's own language | Reader's language | Other |
|---|---|---|---|---|---|
| Two people in different countries | ${LETTER_LANGS.cross.n} (${LETTER_LANGS.cross.people}) | ${LETTER_LANGS.cross.english}% | ${LETTER_LANGS.cross.own}% | ${LETTER_LANGS.cross.theirs}% | ${LETTER_LANGS.cross.other}% |
| Neither in an English-speaking country, different languages | ${LETTER_LANGS.noEnglishPairs.n} (${LETTER_LANGS.noEnglishPairs.people}) | **${LETTER_LANGS.noEnglishPairs.english}%** | **${LETTER_LANGS.noEnglishPairs.own}%** | ${LETTER_LANGS.noEnglishPairs.theirs}% | ${LETTER_LANGS.noEnglishPairs.other}% |
| Non-English-speaking country → US, UK, Canada, Australia, NZ, Ireland | ${LETTER_LANGS.toNativeEnglish.n} (${LETTER_LANGS.toNativeEnglish.people}) | ${LETTER_LANGS.toNativeEnglish.english}% | ${LETTER_LANGS.toNativeEnglish.own}% | — | ${LETTER_LANGS.toNativeEnglish.other}% |

- When there's no shared language, say a writer in Korea writing to someone in Türkiye, three letters in four were not in English.
- Even letters to people in the US, UK, Canada, Australia, New Zealand and Ireland were almost half (${LETTER_LANGS.toNativeEnglish.own}%) in the writer's own language.
- ${LETTER_LANGS.noEnglishPairs.theirs}% were written in the reader's language — people trying a few sentences in the language they're learning.

A few prolific writers can tilt letter counts, so we also counted people. In the "no shared language, outside the English-speaking world" group, ${LETTER_LANGS.noEnglishPairs.byPerson.own}% of people wrote mostly in their own language and ${LETTER_LANGS.noEnglishPairs.byPerson.english}% mostly in English. Counting people nudges English up, but own-language writing still leads.

## By country

Countries outside the English-speaking world with at least 30 letters sent abroad and at least 5 writers.

| Writer's country | Letters sent abroad | Writers | English | Own language |
|---|---|---|---|---|
${LETTER_LANGS.byCountry.map(([cc, n, p, en, own]) => `| ${({ KR: 'South Korea', CN: 'China', TR: 'Türkiye', BR: 'Brazil' } as Record<string, string>)[cc] ?? cc} | ${n} | ${p} | ${en}% | ${own}% |`).join('\n')}

Letters sent abroad from Korea were mostly in Korean; ${LETTER_LANGS.byCountry[0][3]}% were in English. Small samples (5 writers in Brazil) mostly reflect a few people's habits, so read them lightly.

## Even to a stranger

Open letters released into the sky are written without knowing who will read them. Of ${LETTER_LANGS.publicNonEnglish.n} released by ${LETTER_LANGS.publicNonEnglish.people} people outside English-speaking countries, ${LETTER_LANGS.publicNonEnglish.english}% were in English. The rest went up in the writer's own language, and whoever picked them up translated them.

## So, do you need English?

- **No.** Lettie translates letters into the reader's app language (${FACTS.languagesRounded} languages). Tap "Show translation" and the letter turns into your language in place; "Show original only" switches back.
- Translating letters is **free ${FACTS.translateFreePerDay} times a day** and unlimited with Lettie Plus. Translating the same letter again on the same day doesn't count.
- A line of greeting in your pen pal's language goes a long way. See [how to write to someone who doesn't speak your language](/en/blog/writing-across-languages).
- If you want to practise English, write in English. See [using a pen pal to learn a language](/en/blog/pen-pal-for-language-learning).

## How we counted

- **Letters:** human-written letters on Lettie (conversation letters and open letters), excluding AI accounts, staff and test accounts — the same basis as [Lettie letter statistics](/en/letter-stats).
- **Language:** the first 100 characters of each letter. Hangul, kana, Chinese characters, Cyrillic, Arabic, Devanagari and Thai are told apart by script; Latin-script letters by common words in each language (the/and, que/hola, você/eu …). These are approximate, and ${LETTER_LANGS.unsure}% couldn't be told. Simplified and Traditional Chinese are combined.
- **English-speaking countries:** the US, UK, Canada, Australia, New Zealand and Ireland, plus countries where English is an official language such as India, Nigeria and the Philippines. All of them are excluded from the "neither in an English-speaking country" group.
- We don't publish conversation metrics such as reply rates; the samples are small.
`,
    },
    'valentines-letter-to-a-friend': {
        id: 'valentines-letter-to-a-friend',
        title: '친구에게 보내는 밸런타인 편지 — 2월 14일을 우정의 날로 쇠는 나라들과 예시',
        titleEn: "Valentine's letter to a friend: where February 14 is Friendship Day, plus an example",
        seoTitle: '친구에게 밸런타인 편지 — 우정의 날로 쇠는 나라와 예시',
        seoTitleEn: "Valentine's Letter to a Friend: Friendship Day Ideas",
        description: '밸런타인데이는 친구에게 고마움을 전하는 날이기도 합니다. 핀란드·에스토니아의 우정의 날, 멕시코의 사랑과 우정의 날, 일본의 친구 초콜릿, 친구에게 쓰는 편지 구조와 한·영 예시, 레티 밸런타인 우표.',
        descriptionEn: "Valentine's Day is also a day to thank a friend. Friendship Day in Finland and Estonia, Mexico's Day of Love and Friendship, Japan's friend chocolate, how to write a friendship letter and the Lettie stamp.",
        date: '2026-10-20',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/friendship-letter-hero.jpg',
        author: 'Lettie',
        keywords: ['밸런타인데이 친구 편지', '친구에게 밸런타인', '우정 편지', '밸런타인 우정의 날', '친구 초콜릿 편지', '밸런타인 편지 예시'],
        keywordsEn: ["Valentine's letter to a friend", "Valentine's message for a friend", 'friendship day February 14', "Galentine's Day letter", 'friendship letter example'],
        faq: [
            { q: '밸런타인데이에 친구에게 편지를 써도 되나요?', a: '네. 핀란드와 에스토니아는 2월 14일을 아예 「친구의 날」로 쇠고, 멕시코 등에서는 「사랑과 우정의 날」이라고 부릅니다. 일본에는 친구끼리 주고받는 초콜릿(토모초코)도 있습니다.' },
            { q: '친구에게 쓰는 밸런타인 편지에는 뭘 쓰나요?', a: '고마웠던 순간 하나, 상대의 좋은 점 하나, 앞으로 함께하고 싶은 것 하나면 충분합니다. 막 알게 된 펜팔에게는 사랑 고백처럼 읽히는 표현을 피하세요.' },
            { q: '레티 밸런타인 우표는 어떻게 받나요?', a: `${koKst(holiday('g_02145020').start)}부터 ${koKst(holiday('g_02145020').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: "Can I send a Valentine's letter to a friend?", a: "Yes. Finland and Estonia celebrate February 14 as Friend's Day, Mexico and other countries call it the Day of Love and Friendship, and in Japan friends swap “tomo-choco” (friend chocolate)." },
            { q: "What should a Valentine's letter to a friend say?", a: 'One moment you were grateful for, one thing you like about them, and one thing you want to do together. With a pen pal you just met, avoid lines that read like a love letter.' },
            { q: "How do I get the Lettie Valentine's stamp?", a: `Send one letter between ${enUtc(holiday('g_02145020').start)} and ${enUtc(holiday('g_02145020').end)} and a free stamp arrives.` },
        ],
        content: `
# 친구에게 보내는 밸런타인 편지

밸런타인데이는 **친구에게 고마움을 전하는 날**이기도 합니다. 핀란드와 에스토니아는 2월 14일을 아예 「친구의 날」로 쇱니다. 레티(Lettie)에서는 ${koKst(holiday('g_02145020').start)}부터 ${koKst(holiday('g_02145020').end)}까지(한국 시간) 편지 한 통을 보내면 밸런타인 우표(${holiday('g_02145020').artKo})를 무료로 받습니다.

## 2월 14일을 우정의 날로 쇠는 곳

| 어디 | 2월 14일 | 인사 |
|---|---|---|
| 핀란드 | 친구의 날(ystävänpäivä). 친구에게 카드를 보냅니다 | Hyvää ystävänpäivää! |
| 에스토니아 | 친구의 날(sõbrapäev) | Head sõbrapäeva! |
| 멕시코 등 중남미 | 사랑과 우정의 날(Día del Amor y la Amistad). 콜롬비아는 9월에 쇱니다 | ¡Feliz Día del Amor y la Amistad! |
| 일본 | 친구끼리 주고받는 토모초코(友チョコ). 답례는 3월 14일 화이트데이 | 友チョコどうぞ! |
| 미국 | 2월 13일을 친구끼리 챙기는 「갤런타인데이」라고 부르기도 합니다 | Happy Galentine's Day! |

모든 나라·집에서 밸런타인데이를 쇠는 것은 아닙니다. "너희는 2월 14일에 뭐 해?"라고 먼저 물어보세요.

## 친구에게 쓰는 세 줄

1. **고마웠던 순간 하나** — "지난달 내가 시험 때문에 힘들다고 했을 때 네가 보내 준 편지".
2. **상대의 좋은 점 하나** — "너는 늘 질문을 하나씩 남겨 줘서 답장 쓰기가 즐거워".
3. **함께하고 싶은 것 하나** — "올해는 서로 동네 사진을 한 장씩 보내 보자".

## 예시 편지

> 우정의 날 축하해! 핀란드에선 오늘이 친구의 날이래서 너에게 편지를 쓰고 싶었어. 지난달 내가 시험 때문에 힘들다고 했을 때 네가 보내 준 편지, 아직도 가끔 꺼내 읽어. 너는 늘 질문을 하나씩 남겨 줘서 답장 쓰는 게 즐거워. 올해는 서로 동네 사진을 한 장씩 보내 볼까?

영어로: *"Happy Friendship Day! In Finland today is Friend's Day, so I wanted to write to you. I still reread the letter you sent last month when I told you exams were wearing me down. You always leave me a question, which makes writing back a joy. Shall we swap a photo of our neighbourhoods this year?"*

## 조심할 점

- **막 알게 된 펜팔에게 사랑 고백처럼 읽히는 문장은 피하세요.** 번역을 거치면 더 진하게 읽힐 수 있습니다. "고마워", "네 편지가 좋아"면 충분합니다.
- **답례를 기대하지 마세요.** 편지는 선물이지 교환이 아닙니다.
- **화이트데이(3월 14일)에도 기념일 우표가 있습니다.** 안내 알림은 ${holiday('p_ee031427').countries!.join('·')} 사용자에게 갑니다.

---

*밸런타인 앞뒤 기념일은 [설날 편지](/blog/lunar-new-year-letter)와 [고양이의 날](/blog/cat-day-letter)입니다. 전체 일정은 [기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에, 고마운 마음을 담는 법은 [추수감사절 감사 편지](/blog/thanksgiving-letter-to-a-friend)에 있습니다.*
`,
        contentEn: `
# Valentine's letter to a friend

Valentine's Day is also **a day to thank a friend**. In Finland and Estonia, February 14 is officially Friend's Day. On Lettie, sending one letter between ${enUtc(holiday('g_02145020').start)} and ${enUtc(holiday('g_02145020').end)} earns a free Valentine's stamp (${holiday('g_02145020').artEn}).

## Where February 14 is about friendship

| Where | February 14 | Greeting |
|---|---|---|
| Finland | Friend's Day (ystävänpäivä); people send cards to friends | Hyvää ystävänpäivää! |
| Estonia | Friend's Day (sõbrapäev) | Head sõbrapäeva! |
| Mexico and much of Latin America | Day of Love and Friendship (Día del Amor y la Amistad); Colombia marks it in September | ¡Feliz Día del Amor y la Amistad! |
| Japan | Friends swap "tomo-choco" (友チョコ, friend chocolate); the return gift comes on White Day, March 14 | 友チョコどうぞ! |
| United States | Some celebrate February 13 as "Galentine's Day", a day for friends | Happy Galentine's Day! |

Not every country or family celebrates Valentine's Day. Ask first: "What do you do on February 14?"

## Three lines for a friend

1. **One moment you were grateful for** — "the letter you sent last month when exams were wearing me down".
2. **One thing you like about them** — "you always leave me a question, so writing back is fun".
3. **One thing to do together** — "let's each send a photo of our neighbourhood this year".

## Example letter

> Happy Friendship Day! In Finland today is Friend's Day, so I wanted to write to you. I still reread the letter you sent last month when I told you exams were wearing me down. You always leave me a question, which makes writing back a joy. Shall we swap a photo of our neighbourhoods this year?

## A few cautions

- **With a pen pal you just met, skip lines that read like a love letter.** Translation can make them sound stronger. "Thank you" and "I love your letters" are plenty.
- **Don't expect anything back.** A letter is a gift, not a trade.
- **White Day (March 14) has a holiday stamp too.** The reminder goes to people in ${holiday('p_ee031427').countries!.join(', ')}.

---

*The holidays around Valentine's are [Lunar New Year](/en/blog/lunar-new-year-letter) and [Cat Day](/en/blog/cat-day-letter). The full schedule is in the [holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026); for thank-you letters, see [Thanksgiving letter to a friend](/en/blog/thanksgiving-letter-to-a-friend).*
`,
    },
    'handwriting-day-letter': {
        id: 'handwriting-day-letter',
        title: '손글씨의 날(1월 23일) — 펜팔과 손글씨를 주고받는 5가지 방법',
        titleEn: 'National Handwriting Day (January 23): 5 ways to share handwriting with a pen pal',
        seoTitle: '손글씨의 날 1월 23일 — 펜팔과 손글씨 주고받는 법',
        seoTitleEn: 'National Handwriting Day (Jan 23): Ideas for Pen Pals',
        description: '1월 23일 손글씨의 날 — 유래, 나라마다 다른 글씨 문화(서예·書道·아랍 서예), 디지털 편지에 손글씨를 담는 5가지 방법(사진 동봉), 주소가 찍히지 않게 조심할 점, 레티 손글씨의 날 우표.',
        descriptionEn: 'National Handwriting Day is January 23: where it came from, handwriting traditions around the world, 5 ways to put handwriting into a digital letter with one enclosed photo, and the Lettie stamp.',
        date: '2026-10-20',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/handwriting-day-hero.jpg',
        author: 'Lettie',
        keywords: ['손글씨의 날', '1월 23일 손글씨의 날', '손편지', '펜팔 손글씨', '세계 서예', '손글씨 편지'],
        keywordsEn: ['National Handwriting Day', 'National Handwriting Day 2027', 'handwriting day activities', 'handwritten letter pen pal', 'handwriting around the world'],
        faq: [
            { q: '손글씨의 날은 언제, 왜 생겼나요?', a: '매년 1월 23일입니다. 미국 독립선언서에 크게 서명한 존 핸콕의 생일로, 1977년 미국 필기구 제조사 협회가 손글씨의 가치를 알리려고 정했습니다.' },
            { q: '디지털 편지로 손글씨를 어떻게 보내나요?', a: '손으로 쓴 짧은 글을 사진으로 찍어 동봉하면 됩니다. 레티 편지에는 사진을 한 장(5MB 이하) 넣을 수 있습니다. 주소·전화번호가 찍히지 않게 하세요.' },
            { q: '레티 손글씨의 날 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee012327').start)}부터 ${koKst(holiday('p_ee012327').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'When is National Handwriting Day and why?', a: 'Every January 23, the birthday of John Hancock, whose large signature on the US Declaration of Independence became famous. The Writing Instrument Manufacturers Association created the day in 1977.' },
            { q: 'How can I share handwriting in a digital letter?', a: 'Write a few lines by hand, take a photo and enclose it. Lettie letters can carry one photo (up to 5MB). Keep addresses and phone numbers out of the shot.' },
            { q: 'How do I get the Lettie Handwriting Day stamp?', a: `Send one letter between ${enUtc(holiday('p_ee012327').start)} and ${enUtc(holiday('p_ee012327').end)} and a free stamp arrives.` },
        ],
        content: `
# 손글씨의 날 — 펜팔과 손글씨를 주고받는 5가지 방법

**손글씨의 날은 매년 1월 23일**입니다. 미국 독립선언서에 큼직하게 서명한 존 핸콕의 생일로, 1977년 미국 필기구 제조사 협회가 정했습니다. 레티(Lettie) 편지는 화면으로 쓰지만, **손으로 쓴 몇 줄을 사진 한 장으로 동봉**하면 손편지의 온기를 그대로 보낼 수 있습니다. ${koKst(holiday('p_ee012327').start)}부터 ${koKst(holiday('p_ee012327').end)}까지(한국 시간) 편지 한 통을 보내면 손글씨의 날 우표(${holiday('p_ee012327').artKo})를 무료로 받습니다.

## 손글씨를 주고받는 5가지 방법

1. **내 이름을 내 글자로** — 한글, 한자, 아랍 문자, 데바나가리… 상대는 처음 보는 글자일 수 있습니다.
2. **서로의 글자로 "안녕" 써 보기** — 상대 글자로 인사를 따라 써서 보내고, 상대는 내 글자로. 획순이 틀려도 그게 재미입니다.
3. **숫자 1과 7 써 보기** — 유럽 대륙에서는 7에 가로줄을 긋고 1을 꺾어 쓰는 사람이 많습니다. 같은 숫자도 나라마다 다르게 생겼습니다.
4. **집에 있는 오래된 손글씨** — 할머니의 요리법 쪽지, 어릴 적 일기장의 한 줄.
5. **편지 한 통을 통째로 손으로** — 다 쓰고 사진을 찍어 동봉하고, 본문에는 같은 내용을 타자로 쳐 두면 상대가 번역해서 읽을 수 있습니다.

레티 편지에는 **사진을 한 장(5MB 이하)** 넣을 수 있습니다. ${koDate(LETTER_PHOTOS.since)} 이후 쓴 편지 ${LETTER_PHOTOS.letters}통 중 사진이 든 편지는 ${LETTER_PHOTOS.withPhoto}통(${Math.round((LETTER_PHOTOS.withPhoto / LETTER_PHOTOS.letters) * 100)}%)뿐이라, 손글씨 사진 한 장은 그것만으로 눈에 띕니다.

## 나라마다 다른 글씨 문화

| 어디 | 글씨 문화 |
|---|---|
| 한국 | 붓으로 쓰는 서예, 그리고 요즘의 캘리그라피 |
| 일본 | 서도(書道). 새해 첫 글씨를 쓰는 카키조메(書き初め) 풍습이 있습니다 |
| 중국 | 서법(书法). 설날 문에 붙이는 춘련(春联)도 본래 붓으로 씁니다 |
| 아랍권 | 아랍 서예. 글자를 그림처럼 엮어 씁니다 |
| 유럽·미주 | 펜으로 쓰는 캘리그라피, 이어 쓰는 필기체(cursive) |

일본 우체국은 매달 23일을 「편지의 날(ふみの日)」로 정해 두었습니다. 1월 23일은 손글씨의 날과 편지의 날이 겹치는 날입니다.

## 조심할 점

- **사진에 주소·전화번호·얼굴이 찍히지 않게** 하세요. 봉투나 공책 표지에 적힌 정보도 확인하세요. [펜팔 안전 가이드](/blog/pen-pal-safety-guide)
- **손글씨는 번역이 안 됩니다.** 본문에 같은 내용을 타자로 한 번 더 적어 두세요.

## 예시 편지

> 오늘은 손글씨의 날이래! 그래서 내 이름을 한글로 써서 사진으로 동봉했어. 왼쪽부터 "민", "지"야. 너도 네 이름을 네 글자로 써서 보내 줄래? 그리고 7에 가로줄 긋는 거, 너희 나라도 그래?

---

*레티 편지 한 통은 글자 수 중앙값이 ${LETTER_STATS.length.median}자로, 손으로 쓰면 엽서 한 장 정도입니다. 숫자는 [레티 편지 통계](/letter-stats)에 있습니다. 다른 기념일은 [기념일 우표 달력](/blog/lettie-holiday-stamps-2026)에서 보세요.*
`,
        contentEn: `
# National Handwriting Day: 5 ways to share handwriting with a pen pal

**National Handwriting Day is every January 23**, the birthday of John Hancock, whose large signature on the US Declaration of Independence became famous. The Writing Instrument Manufacturers Association created the day in 1977. Lettie letters are written on screen, but **a few handwritten lines enclosed as one photo** carry the warmth of a handwritten letter. Send one letter between ${enUtc(holiday('p_ee012327').start)} and ${enUtc(holiday('p_ee012327').end)} and a free Handwriting Day stamp (${holiday('p_ee012327').artEn}) arrives.

## 5 ways to share handwriting

1. **Your name in your own script** — Hangul, Chinese characters, Arabic, Devanagari… it may be a script they've never seen.
2. **Write "hello" in each other's script** — copy their greeting in their script, and they copy yours. Wrong stroke order is half the fun.
3. **Write the numbers 1 and 7** — in much of continental Europe, people cross the 7 and give the 1 a long upstroke. The same number looks different around the world.
4. **Old handwriting at home** — a grandparent's recipe card, a line from a childhood diary.
5. **A whole letter by hand** — photograph it and enclose it, and type the same text in the body so they can translate it.

Lettie letters can carry **one photo (up to 5MB)**. Of ${LETTER_PHOTOS.letters} letters written since ${enDate(LETTER_PHOTOS.since)}, only ${LETTER_PHOTOS.withPhoto} (${Math.round((LETTER_PHOTOS.withPhoto / LETTER_PHOTOS.letters) * 100)}%) had a photo, so a photo of your handwriting stands out on its own.

## Handwriting traditions

| Where | Tradition |
|---|---|
| Korea | Brush calligraphy (seoye) and modern lettering |
| Japan | Shodō (書道); kakizome (書き初め), the first calligraphy of the new year |
| China | Shūfǎ (书法); the couplets pasted on doors at Spring Festival are traditionally brush-written |
| Arabic-speaking world | Arabic calligraphy, letters woven together like art |
| Europe & the Americas | Pen calligraphy and cursive |

Japan Post marks the 23rd of every month as "letter day" (ふみの日, fumi no hi), so January 23 is both Handwriting Day and letter day there.

## A few cautions

- **Keep addresses, phone numbers and faces out of the photo**, including what's written on envelopes and notebook covers. See our [pen pal safety guide](/en/blog/pen-pal-safety-guide).
- **Handwriting can't be translated.** Type the same words in the body of the letter.

## Example letter

> It's Handwriting Day today! So I wrote my name in Hangul and enclosed a photo — from the left, it says "Min" and "ji". Would you write your name in your script for me? And do people cross their 7s where you live?

---

*The median Lettie letter is ${LETTER_STATS.length.median} characters, about one postcard by hand; the numbers are in [Lettie letter statistics](/en/letter-stats). Other holidays are in the [holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },
    'cat-day-letter': {
        id: 'cat-day-letter',
        title: '고양이의 날은 언제? 나라별 날짜와 펜팔에게 고양이 편지 쓰기',
        titleEn: 'When is Cat Day? Dates by country, and writing to a pen pal about your cat',
        seoTitle: '고양이의 날 언제? 나라별 날짜·여러 나라 말 "고양이"',
        seoTitleEn: 'When Is Cat Day? Dates by Country + Cat in 15 Languages',
        description: `고양이의 날은 나라마다 다릅니다 — 일본 2월 22일, 세계 고양이의 날 8월 8일, 미국 10월 29일, 러시아 3월 1일. 15개 언어 "고양이"와 울음소리, 레티 편지 ${LETTER_PETS.letters.toLocaleString('en-US')}통 속 고양이 vs 강아지, 고양이 소개 편지 예시.`,
        descriptionEn: `Cat Day depends on where you are: February 22 in Japan, August 8 worldwide, October 29 in the US, March 1 in Russia. "Cat" and "meow" in 15 languages, cats vs dogs in ${LETTER_PETS.letters.toLocaleString('en-US')} Lettie letters, and an example letter.`,
        date: '2026-10-20',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '편지 쓰기',
        categoryEn: 'Letter writing',
        image: '/v2/cat-day-hero.jpg',
        author: 'Lettie',
        keywords: ['고양이의 날', '고양이의 날 언제', '세계 고양이의 날', '일본 고양이의 날 2월 22일', '고양이 외국어', '고양이 울음소리 나라별'],
        keywordsEn: ['when is cat day', 'International Cat Day', 'Japan cat day February 22', 'National Cat Day', 'cat in different languages', 'meow in different languages'],
        faq: [
            { q: '고양이의 날은 언제인가요?', a: '나라마다 다릅니다. 세계 고양이의 날은 8월 8일, 일본은 2월 22일(냥냥냥), 미국은 10월 29일, 러시아는 3월 1일입니다.' },
            { q: '일본 고양이의 날이 2월 22일인 이유는?', a: '고양이 울음소리 「냥」이 일본어 숫자 2(니)와 비슷해 2·2·2를 「냥냥냥」으로 읽기 때문입니다. 1987년 정해졌습니다.' },
            { q: '레티 고양이의 날 우표는 어떻게 받나요?', a: `${koKst(holiday('p_ee022227').start)}부터 ${koKst(holiday('p_ee022227').end)}까지(한국 시간) 편지를 한 통 보내면 무료로 한 장 들어옵니다.` },
        ],
        faqEn: [
            { q: 'When is Cat Day?', a: 'It depends on the country: International Cat Day is August 8, Japan celebrates February 22, the US has National Cat Day on October 29, and Russia marks March 1.' },
            { q: 'Why is Japan’s Cat Day February 22?', a: 'In Japanese, 2 (ni) sounds like a cat’s “nyan”, so 2/22 reads as “nyan nyan nyan”. The day was set in 1987.' },
            { q: 'How do I get the Lettie Cat Day stamp?', a: `Send one letter between ${enUtc(holiday('p_ee022227').start)} and ${enUtc(holiday('p_ee022227').end)} and a free stamp arrives.` },
        ],
        content: `
# 고양이의 날은 언제? 나라별 날짜와 고양이 편지

고양이의 날은 **나라마다 다릅니다.** 세계 고양이의 날은 8월 8일, 일본은 2월 22일, 미국은 10월 29일, 러시아는 3월 1일입니다. 레티(Lettie) 고양이의 날 우표는 일본 날짜에 맞춰 ${koKst(holiday('p_ee022227').start)}부터 ${koKst(holiday('p_ee022227').end)}까지(한국 시간) 편지 한 통을 보내면 무료로 받습니다. 우표 그림은 ${holiday('p_ee022227').artKo}입니다.

## 나라별 고양이의 날

| 날짜 | 어디 | 유래 |
|---|---|---|
| 2월 22일 | 일본 | 숫자 2(니)가 울음소리 「냥」과 비슷해 「냥냥냥」. 1987년 정해졌습니다 |
| 3월 1일 | 러시아 | 봄이 오는 3월을 고양이의 달로 여겨서 |
| 8월 8일 | 세계 | 2002년 국제동물복지기금(IFAW)이 시작했습니다 |
| 10월 29일 | 미국 | 보호소 고양이 입양을 알리려고 2005년 시작했습니다 |

## 15개 언어 "고양이"와 울음소리

| 언어 | 고양이 | 야옹 |
|---|---|---|
| 한국어 | 고양이 | 야옹 |
| 영어 | cat | meow |
| 일본어 | 猫 (네코) | ニャー (냐) |
| 중국어 | 猫 (마오) | 喵 (먀오) |
| 스페인어 | gato | miau |
| 프랑스어 | chat | miaou |
| 독일어 | Katze | miau |
| 이탈리아어 | gatto | miao |
| 러시아어 | кошка (코시카) | мяу (먀우) |
| 튀르키예어 | kedi | miyav |
| 베트남어 | mèo | meo meo |
| 인도네시아어 | kucing | meong |
| 태국어 | แมว (매우) | เหมียว (미야우) |
| 힌디어 | बिल्ली (빌리) | म्याऊँ (먀운) |
| 아랍어 | قطة (낏따) | مواء (무와) — 울음소리를 부르는 말 |

## 레티 편지 속 고양이 vs 강아지

레티 편지 ${LETTER_PETS.letters.toLocaleString('ko-KR')}통(${koDate(LETTER_PETS.asOf)}, 사람이 쓴 편지)을 여러 언어 낱말로 세어 보니 **고양이 이야기가 나온 편지는 ${LETTER_PETS.cat}통, 강아지는 ${LETTER_PETS.dog}통**이었습니다. 편지 속에서는 고양이가 ${(LETTER_PETS.cat / LETTER_PETS.dog).toFixed(1)}배 더 자주 등장합니다. 낱말로 센 대략값입니다.

## 고양이 소개 편지 쓰는 법

1. **이름과 이름의 이유** — "치즈색이라 치즈야".
2. **하루 중 가장 좋아하는 자리** — 창턱, 노트북 위, 이불 속.
3. **사진 한 장 동봉** — 레티 편지에는 사진을 한 장(5MB 이하) 넣을 수 있습니다. 창밖 풍경이나 집 주소가 보이지 않게 찍으세요.
4. **상대에게 묻기** — "너희 동네엔 길고양이가 많아?", "너는 고양이파야, 강아지파야?"

> 고양이의 날이라서 우리 고양이를 소개할게! 이름은 치즈야. 털이 치즈색이라서. 하루 대부분을 창턱에서 자는데, 오늘 사진도 창턱에서 찍었어. 일본에선 오늘이 「냥냥냥」의 날이래. 너희 나라 말로는 고양이가 어떻게 울어? 너는 고양이파야, 강아지파야?

---

*고양이 다음 기념일 우표는 화이트데이입니다. 친구에게 보내는 [밸런타인 편지](/blog/valentines-letter-to-a-friend)와 전체 [기념일 우표 달력](/blog/lettie-holiday-stamps-2026)도 보세요.*
`,
        contentEn: `
# When is Cat Day? Dates by country, and a letter about your cat

Cat Day **depends on where you are**: International Cat Day is August 8, Japan celebrates February 22, the US has National Cat Day on October 29, and Russia marks March 1. Lettie's Cat Day stamp follows Japan's date: send one letter between ${enUtc(holiday('p_ee022227').start)} and ${enUtc(holiday('p_ee022227').end)} and a free stamp (${holiday('p_ee022227').artEn}) arrives.

## Cat Day by country

| Date | Where | Why |
|---|---|---|
| February 22 | Japan | 2 (ni) sounds like a cat's "nyan", so 2/22 is "nyan nyan nyan"; set in 1987 |
| March 1 | Russia | March, the start of spring, is thought of as the cats' month |
| August 8 | Worldwide | Started in 2002 by the International Fund for Animal Welfare (IFAW) |
| October 29 | United States | Started in 2005 to encourage adopting shelter cats |

## "Cat" and "meow" in 15 languages

| Language | Cat | Meow |
|---|---|---|
| Korean | 고양이 (goyangi) | 야옹 (yaong) |
| English | cat | meow |
| Japanese | 猫 (neko) | ニャー (nyā) |
| Chinese | 猫 (māo) | 喵 (miāo) |
| Spanish | gato | miau |
| French | chat | miaou |
| German | Katze | miau |
| Italian | gatto | miao |
| Russian | кошка (koshka) | мяу (myau) |
| Turkish | kedi | miyav |
| Vietnamese | mèo | meo meo |
| Indonesian | kucing | meong |
| Thai | แมว (maeo) | เหมียว (miao) |
| Hindi | बिल्ली (billi) | म्याऊँ (myaun) |
| Arabic | قطة (qitta) | مواء (muwa') — the word for a meow |

## Cats vs dogs in Lettie letters

Counting words in several languages across ${LETTER_PETS.letters.toLocaleString('en-US')} human-written Lettie letters (${enDate(LETTER_PETS.asOf)}), **${LETTER_PETS.cat} letters mentioned a cat and ${LETTER_PETS.dog} mentioned a dog**. In letters, cats come up ${(LETTER_PETS.cat / LETTER_PETS.dog).toFixed(1)} times as often. It's a rough word count.

## How to introduce your cat in a letter

1. **Their name, and why** — "she's called Cheese because she's cheese-coloured".
2. **Their favourite spot** — the windowsill, your laptop, under the blanket.
3. **Enclose one photo** — Lettie letters can carry one photo (up to 5MB). Keep the view from your window and your address out of the shot.
4. **Ask them back** — "Are there many street cats where you live?" "Cat person or dog person?"

> It's Cat Day, so let me introduce my cat! Her name is Cheese, because she's cheese-coloured. She sleeps on the windowsill most of the day, which is where I took the photo. In Japan today is "nyan nyan nyan" day. How does a cat meow in your language? Are you a cat person or a dog person?

---

*After Cat Day comes the White Day stamp. See also a [Valentine's letter to a friend](/en/blog/valentines-letter-to-a-friend) and the full [holiday stamp calendar](/en/blog/lettie-holiday-stamps-2026).*
`,
    },    'traditional-outfits-18-countries': {
        id: 'traditional-outfits-18-countries',
        title: '18개 나라 전통 의상 27벌: 갓·기모노·킬트·사리까지 이름과 이야기',
        titleEn: 'Traditional outfits from 18 countries: 27 names and stories',
        seoTitle: '세계 전통 의상 18개 나라 27벌 이름과 이야기',
        seoTitleEn: 'Traditional Outfits by Country: 27 Names and Stories',
        description: '한국의 갓과 도포, 일본 기모노, 인도 사리, 스코틀랜드 킬트, 나이지리아 아그바다까지. 18개 나라 전통 의상 27벌을 나라별 표와 한 줄 이야기로 정리했습니다.',
        descriptionEn: 'From the Korean gat and dopo to the kimono, the sari, the Scottish kilt and the Nigerian agbada: 27 traditional outfits from 18 countries, with a country table and a short note on each.',
        date: '2026-12-19',
        readTime: '5분',
        readTimeEn: '5 min',
        category: '문화',
        categoryEn: 'Culture',
        image: '/v2/traditional-outfits-hero.png',
        author: 'Lettie',
        keywords: ['세계 전통 의상', '나라별 전통 의상', '전통 의상 이름', '기모노', '킬트', '사리', '아오자이'],
        keywordsEn: ['traditional outfits by country', 'traditional clothing from around the world', 'names of traditional clothes', 'kimono', 'kilt', 'sari', 'ao dai', 'agbada'],
        faq: [
            { q: `몇 개 나라, 몇 벌인가요?`, a: `18개 나라, 전통 의상 27벌입니다.` },
            { q: `바롱 타갈로그는 어떤 옷인가요?`, a: `파인애플 잎 섬유로 짠 얇은 셔츠로, 필리핀 남성의 예복이에요. 속이 비칠 만큼 얇아 더운 날씨에 잘 맞아요.` },
            { q: `기모노는 무슨 뜻인가요?`, a: `"입는 것"이라는 뜻의 전통 옷이에요. 성인식이나 결혼식 같은 날 오비라는 넓은 띠를 매고 입어요.` },
            { q: `킬트는 어떤 옷인가요?`, a: `하이랜드 남성의 전통 치마예요. 가문마다 고유한 타탄 체크무늬가 있어요.` },
        ],
        faqEn: [
            { q: `How many countries and outfits are there?`, a: `18 countries and 27 traditional outfits.` },
            { q: `What is a barong tagalog?`, a: `A sheer formal shirt woven from pineapple-leaf fiber, worn by Filipino men. It is light enough to see through, perfect for hot weather.` },
            { q: `What does “kimono” mean?`, a: `Kimono means “thing to wear.” It is tied with a wide obi sash for days like Coming of Age Day and weddings.` },
            { q: `What is a kilt?`, a: `The traditional skirt of Highland men. Each clan has its own tartan.` },
        ],
        content: `
# 18개 나라 전통 의상 27벌: 이름과 이야기

한국의 갓과 도포부터 스코틀랜드 킬트, 나이지리아 아그바다, 멕시코 차로 정장까지. 18개 나라 전통 의상 27벌을 한 벌씩 짧게 소개합니다. 펜팔 앱 레티(Lettie, iOS·Android)에서는 내 도트 캐릭터에 이 옷들을 입힐 수 있습니다.

## 18개 나라

| 나라 | 옷 |
|---|---|
| 한국 | 갓과 도포, 족두리와 당의 |
| 일본 | 기모노 |
| 중국 | 탕좡, 한푸 |
| 베트남 | 아오자이와 논라 |
| 태국 | 춧타이 |
| 필리핀 | 바롱 타갈로그, 테르노 |
| 인도네시아 | 바틱과 페치, 크바야 |
| 말레이시아 | 바주 멀라유, 바주 쿠룽 |
| 인도 | 사리, 셰르와니 |
| 튀르키예 | 제이베크 |
| 이집트 | 갈라베야 |
| 모로코 | 젤라바와 페즈 |
| 나이지리아 | 아그바다와 필라, 겔레 |
| 영국 스코틀랜드 | 킬트 |
| 독일 | 레더호젠, 디른들 |
| 미국(하와이 포함) | 카우보이, 알로하와 레이 |
| 멕시코 | 차로와 솜브레로 |
| 브라질 | 가우초 |

## 동아시아

### 갓과 도포 (한국)

조선 선비가 외출할 때 쓰던 검은 갓과 넓은 소매의 겉옷 도포예요. 갓은 말총을 엮어 속이 비치게 만들었어요.

### 족두리와 당의 (한국)

당의는 궁중 여성들이 저고리 위에 입던 예복이고, 족두리는 혼례 때 신부가 쓰던 작은 관이에요.

### 기모노 (일본)

"입는 것"이라는 뜻의 전통 옷이에요. 성인식이나 결혼식 같은 날 오비라는 넓은 띠를 매고 입어요.

### 탕좡 (중국)

차이나 칼라와 매듭 단추가 달린 전통 재킷이에요. 춘절에 빨간색으로 많이 입어요.

### 한푸 (중국)

넓은 소매와 엇갈린 깃이 특징인 한족 전통 옷이에요. 요즘 젊은이들 사이에서 다시 인기예요.

## 동남아시아

### 아오자이와 논라 (베트남)

아오자이는 "긴 옷"이라는 뜻으로, 설(뗏)과 결혼식에 즐겨 입어요. 논라는 야자잎으로 엮은 원뿔 삿갓이에요.

### 춧타이 (태국)

한쪽 어깨에 비단 사바이를 두르고 긴 파신 치마를 입는 태국 전통 옷이에요.

### 바롱 타갈로그 (필리핀)

파인애플 잎 섬유로 짠 얇은 셔츠로, 필리핀 남성의 예복이에요. 속이 비칠 만큼 얇아 더운 날씨에 잘 맞아요.

### 테르노 (필리핀)

어깨에 나비 날개처럼 솟은 소매가 특징인 필리핀 여성 예복이에요.

### 바틱과 페치 (인도네시아)

바틱은 밀랍으로 무늬를 그려 물들이는 인도네시아 천으로, 유네스코 인류무형문화유산이에요. 검은 페치는 예복에 쓰는 모자예요.

### 크바야 (인도네시아)

얇은 천에 수를 놓은 블라우스로, 축제와 결혼식에 즐겨 입어요.

### 바주 멀라유 (말레이시아)

말레이시아 남성 전통 옷이에요. 허리에 송켓 천을 두르고 하리 라야 같은 명절에 입어요.

### 바주 쿠룽 (말레이시아)

헐렁한 긴 상의와 긴 치마로 된 여성 전통 옷이에요. 명절에도, 학교 교복으로도 입어요.

## 인도·튀르키예·아프리카

### 사리 (인도)

몇 미터나 되는 천 한 장을 몸에 둘러 입는 여성 옷이에요. 어깨에 걸치는 끝자락을 "팔루"라고 불러요.

### 셰르와니 (인도)

무릎까지 오는 긴 코트로, 결혼식 같은 큰 날에 입어요.

### 제이베크 (튀르키예)

제이베크는 에게 지방의 민속춤이에요. 춤출 때 짧은 조끼와 넓은 허리띠, 통 넓은 샬바르 바지를 입어요.

### 갈라베야 (이집트)

발목까지 오는 헐렁한 긴 옷으로, 더운 날씨에 시원하게 입는 일상복이에요.

### 젤라바와 페즈 (모로코)

젤라바는 모자 달린 긴 겉옷으로 일상에서도 입어요. 붉은 페즈는 모로코 도시 페스에서 이름이 왔다고 해요.

### 아그바다와 필라 (나이지리아)

아그바다는 요루바 남성의 넓고 긴 겉옷이에요. 필라 모자를 한쪽으로 접어 써요.

### 겔레 (나이지리아)

결혼식과 잔치 때 크게 틀어 올려 쓰는 여성 머리 장식이에요.

## 유럽·아메리카

### 킬트 (영국 스코틀랜드)

하이랜드 남성의 전통 치마예요. 가문마다 고유한 타탄 체크무늬가 있어요.

### 레더호젠 (독일)

바이에른 지방의 가죽 반바지예요. 멜빵과 깃털 모자를 갖추고 옥토버페스트에서 많이 입어요.

### 디른들 (독일)

바이에른과 알프스 지방의 여성 옷이에요. 앞치마 리본을 어느 쪽에 묶는지로 뜻을 나타낸다고 해요.

### 카우보이 (미국)

미국 서부 목장 사람들이 햇볕과 비를 막으려고 쓰던 넓은 챙 모자예요.

### 알로하와 레이 (미국 하와이)

알로하 셔츠는 하와이에서 생긴 꽃무늬 셔츠예요. 레이는 손님을 반길 때 목에 걸어 주는 꽃목걸이예요.

### 차로와 솜브레로 (멕시코)

차로는 목장 기수들의 옷에서 왔어요. 마리아치 악단도 이 옷에 큰 솜브레로를 쓰고 연주해요.

### 가우초 (브라질)

가우초는 브라질 남부 초원의 목동이에요. 넓은 챙 모자와 목에 두른 스카프가 상징이에요.

## 펜팔에게 물어볼 세 가지

이 나라 중 한 곳에 편지를 쓴다면, 큰 날에 어떤 옷을 입는지는 다음 편지에서 물어보기 좋은 이야기입니다.

1. 이런 옷이 있나요? 언제 입나요?
2. 일 년 중 가장 차려입는 날은 언제인가요?
3. 그 옷에서 가장 마음에 드는 부분은 어디인가요?

---

*18개 나라 전통 의상을 내 레티 캐릭터에게 입혀 보세요. [레티 iOS·Android 받기](/get?c=landing).*

`,
        contentEn: `
# Traditional outfits from 18 countries: names and stories

Here are 27 traditional outfits from 18 countries, from the Korean gat and dopo to the Scottish kilt, the Nigerian agbada and the Mexican charro suit. Each one comes with a short note on what it is. In Lettie, a pen pal app for iOS and Android, you can dress your Lettie character in them.

## The 18 countries

| Country | Outfits |
|---|---|
| South Korea | Gat & Dopo, Jokduri & Dangui |
| Japan | Kimono |
| China | Tangzhuang, Hanfu |
| Vietnam | Áo Dài & Nón Lá |
| Thailand | Chut Thai |
| Philippines | Barong Tagalog, Terno |
| Indonesia | Batik & Peci, Kebaya |
| Malaysia | Baju Melayu, Baju Kurung |
| India | Sari, Sherwani |
| Türkiye | Zeybek |
| Egypt | Galabeya |
| Morocco | Djellaba & Fez |
| Nigeria | Agbada & Fila, Gele |
| Scotland, UK | Kilt |
| Germany | Lederhosen, Dirndl |
| United States (including Hawaii) | Cowboy, Aloha & Lei |
| Mexico | Charro & Sombrero |
| Brazil | Gaúcho |

## East Asia

### Gat & Dopo (South Korea)

The black gat hat and wide-sleeved dopo robe Joseon scholars wore when they went out. The gat is woven from horsehair, so it is see-through.

### Jokduri & Dangui (South Korea)

The dangui is a formal jacket court women wore over their jeogori, and the jokduri is the small crown a bride wears at her wedding.

### Kimono (Japan)

Kimono means “thing to wear.” It is tied with a wide obi sash for days like Coming of Age Day and weddings.

### Tangzhuang (China)

A traditional jacket with a mandarin collar and knotted buttons, often worn in red for Spring Festival.

### Hanfu (China)

Traditional Han Chinese clothing with wide sleeves and a crossed collar, popular again with young people today.

## Southeast Asia

### Áo Dài & Nón Lá (Vietnam)

Áo dài means “long dress” and is a favorite for Tết and weddings. The nón lá is a conical hat woven from palm leaves.

### Chut Thai (Thailand)

Traditional Thai dress: a silk sabai draped over one shoulder with a long pha sin skirt.

### Barong Tagalog (Philippines)

A sheer formal shirt woven from pineapple-leaf fiber, worn by Filipino men. It is light enough to see through, perfect for hot weather.

### Terno (Philippines)

A Filipino women’s formal dress known for its butterfly sleeves that rise over the shoulders.

### Batik & Peci (Indonesia)

Batik is Indonesian cloth patterned with wax before dyeing, and it is on UNESCO’s Intangible Cultural Heritage list. The black peci is a cap worn with formal dress.

### Kebaya (Indonesia)

An embroidered blouse of fine fabric, loved for festivals and weddings.

### Baju Melayu (Malaysia)

Traditional Malay menswear, worn with a songket cloth around the waist on holidays like Hari Raya.

### Baju Kurung (Malaysia)

A loose long tunic with a long skirt, worn by women on holidays and even as a school uniform.

## India, Türkiye and Africa

### Sari (India)

A single cloth several meters long, draped around the body. The end that falls over the shoulder is called the pallu.

### Sherwani (India)

A knee-length coat worn on big days like weddings.

### Zeybek (Türkiye)

Zeybek is a folk dance from the Aegean region. Dancers wear a short vest, a wide sash and baggy şalvar trousers.

### Galabeya (Egypt)

A loose ankle-length robe, everyday wear that keeps you cool in the heat.

### Djellaba & Fez (Morocco)

The djellaba is a long hooded robe worn every day. The red fez is said to take its name from the Moroccan city of Fez.

### Agbada & Fila (Nigeria)

The agbada is a wide, flowing robe worn by Yoruba men, with the fila cap folded to one side.

### Gele (Nigeria)

A head wrap tied high and grand for weddings and celebrations.

## Europe and the Americas

### Kilt (Scotland, UK)

The traditional skirt of Highland men. Each clan has its own tartan.

### Lederhosen (Germany)

Leather shorts from Bavaria, worn with braces and a feathered hat, especially at Oktoberfest.

### Dirndl (Germany)

A women’s dress from Bavaria and the Alps. Which side the apron bow is tied on is said to carry a meaning.

### Cowboy (United States)

The wide-brimmed hat ranch workers in the American West wore to keep off sun and rain.

### Aloha & Lei (Hawaii, USA)

The aloha shirt is a floral shirt born in Hawaii. A lei is a flower garland placed around a guest’s neck to welcome them.

### Charro & Sombrero (Mexico)

The charro suit comes from ranch horsemen. Mariachi bands play in it, wearing big sombreros.

### Gaúcho (Brazil)

Gaúchos are the cowherds of southern Brazil’s grasslands. The wide-brimmed hat and neck scarf are their trademark.

## Three questions to ask a pen pal

If you write to someone in one of these countries, what people wear on big days is an easy thing to ask about in your next letter:

1. Do you have an outfit like this, and when do you wear it?
2. On which day of the year do you dress up the most?
3. What is your favorite detail on it?

---

*Dress your Lettie character in traditional outfits from 18 countries. Get [Lettie for iOS and Android](/get?c=landing).*

`,
    },
};
