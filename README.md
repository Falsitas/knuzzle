# KNUZZLE

밴드 너즐 웹사이트. 공연별 셋리스트·공연 후기 페이지를 포함합니다.
Next.js 16 (App Router) + PostgreSQL, 배포는 Vercel + Supabase.

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 홈: 로고 + 지난공연보기 버튼(`/shows`) + SNS 버튼 + 푸터. 오른쪽 위 햄버거 버튼으로 사이드 바 메뉴(홈·공연)를 여닫음 (모든 페이지 공통) |
| `/about` | 소개 (지금은 인사 문구만. 메뉴에서는 숨겨 둠, 주소로는 열림) |
| `/shows` | 공연 목록: 로고 + 전체 공연 카드 |
| `/shows/<공연>` | 공연 페이지: 공연 정보, 셋리스트·후기로 가는 링크 |
| `/shows/<공연>/setlist/1`, `/2` | 1부, 2부 셋리스트. 공연 data 의 `sections` 순서대로 만들어짐 |
| `/shows/<공연>/reviews` | 공연 후기. 이벤트 진행 중(`reviews: "open"`)이면 작성 폼 + 목록, 끝났으면(`"closed"`) 목록만. 목록은 SNS 게시 동의한 후기만, 최신순 |

`<공연>` 은 공연 번호(`id`)입니다. 1번부터 1씩 늘려 붙입니다 (예: 2026.12.05 공연은 `/shows/2`).

예전 셋리스트 사이트 주소(`/setlist/1`, `/reviews`)는 `next.config.ts` 의 `redirects` 로
2번 공연(2026.12.05) 페이지로 넘어갑니다 (이미 뿌린 QR 코드 대비).

## 구조

기능(feature) 단위로 나눕니다. `app/` 은 라우팅만, 실제 화면과 로직은 `features/` 에 둡니다.

```
db/
  schema.sql                 후기(comments) 테이블 생성 SQL (새 DB 용)
  migrations/                이미 있는 DB 를 바꿀 때 실행하는 변경 SQL (날짜순)
src/
  app/                       라우팅 (페이지는 features 를 조립만 함)
    layout.tsx               폰트, 메타데이터, 공통 사이드 바 메뉴·푸터
    globals.css              색 테마 (:root 의 shadcn 변수, 단색 검정 배경 + 주황)
    page.tsx                 /                                홈
    about/page.tsx           /about                           소개
    shows/page.tsx           /shows                           공연 목록
    shows/[show]/
      page.tsx               /shows/<공연>                    공연 페이지
      setlist/[part]/page.tsx  /shows/<공연>/setlist/1, /2    셋리스트
      reviews/page.tsx       /shows/<공연>/reviews            공연 후기
  features/
    shows/
      data/                  공연마다 번호로 된 파일 하나 (예: 2.ts) + index.ts 의 shows 목록
      queries.ts             공연 번호로 찾기, 주소 만들기 등
      types.ts
      components/show-list.tsx
    setlist/
      parts.ts               공연 sections → 1부·2부 페이지 정보 (번호, 주소), 곡 목록
      fonts.ts               셋리스트 전용 손글씨 폰트
      types.ts               Song, SetlistSection
      components/song-list.tsx, setlist-heading.tsx
    comments/                공연 후기 (DB 테이블 이름이 comments 라서 코드도 이 이름 유지)
      actions.ts             등록 Server Action ("use server")
      service.ts             DB 조회/저장 (server-only). 백엔드 분리 시 이 파일만 교체
      memory-store.ts        DATABASE_URL 없을 때 쓰는 로컬 개발용 저장소
      validation.ts          입력 규칙 (서버·클라이언트 공용)
      types.ts
      components/comment-list.tsx, comment-form.tsx, reviews-card.tsx
  components/                여러 페이지 공용 컴포넌트
    logo.tsx                 밴드 로고 (public/knuzzle_logo.png)
    nav-card.tsx             큰 이동 버튼
    site-nav.tsx             햄버거 버튼 + 사이드 바 메뉴 (메뉴 항목은 NAV_ITEMS)
    past-shows-button.tsx    홈의 강조 버튼 "지난공연보기" (/shows 로 이동)
    social-links.tsx         홈 SNS 버튼 (모양·색만, 주소는 config/social-links.ts)
    back-link.tsx            "처음으로" 등 뒤로 가기 링크
    site-footer.tsx          후원 계좌 푸터
    ui/                      shadcn/ui 컴포넌트 (Sera 스타일, 직접 수정 가능)
  config/
    social-links.ts          SNS 프로필 주소 (인스타그램·유튜브). 비우면 그 버튼이 안 보임
  lib/
    db.ts                    Postgres 연결
    utils.ts                 cn() 등 공용 유틸
```

### 규칙

- **새 기능**은 `src/features/<기능>/` 폴더를 만들고 같은 구성(actions, service, types, components)을 따릅니다.
- **페이지**(`app/**/page.tsx`)에는 로직을 넣지 않고 features 의 컴포넌트를 조립만 합니다.
- **DB 접근**은 각 기능의 `service.ts` 에서만 합니다 (`import "server-only"`).
- **여러 기능이 같이 쓰는 것**만 `src/components`, `src/lib` 로 올립니다.
- 파일 이름은 shadcn 과 맞춰 **kebab-case** (`comment-form.tsx`), 컴포넌트 이름은 PascalCase.

## 공연 추가하기

1. `src/features/shows/data/2.ts` 를 복사해 다음 번호로 새 파일을 만듭니다 (예: `3.ts`).
2. `id`(파일 이름과 같은 번호), 제목, 일시, 장소, `sections`(1부·2부 곡) 를 바꿉니다. `commentsSlug` 줄은 지웁니다.
   `reviews` 는 후기 상태입니다.
   - `"open"`: 후기 이벤트 진행 중. "공연 후기 EVENT" 버튼, 작성 폼 + 남겨진 후기 목록
   - `"closed"`: 이벤트가 끝남. "공연 후기 보기" 버튼, 남겨진 후기 목록만 (새 후기는 서버에서도 거절)
   - `"none"`: 후기 이벤트가 없던 공연. 후기 페이지와 버튼이 없음
   이벤트가 끝나면 `"open"` 을 `"closed"` 로 바꿔 다시 배포하세요.
3. `src/features/shows/data/index.ts` 에서 import 하고 `allShows` 에 추가합니다. 목록은 번호가 큰 공연부터 자동으로 정렬됩니다.
   번호가 겹치거나 1 미만이면 빌드·개발 서버가 에러로 알려줍니다.

빌드하면 `/shows/<id>` 아래 공연·셋리스트·후기 페이지가 만들어지고, 후기는 공연별로 따로 저장됩니다
(DB `comments.page_slug` = `show-<id>`, 예: `show-3`).

> 2번 공연(2026.12.05)은 사이트를 합치기 전부터 후기가 `page_slug = 'main'` 으로 저장돼 있어서
> data 에 `commentsSlug: "main"` 을 두었습니다. DB 를 바꿀 필요는 없습니다.

## UI

- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) **Sera** 스타일 (Radix 기반, `components.json`)
- 컴포넌트 추가: `npx shadcn@latest add <이름>` (예: `dialog`, `sonner`)
- 사이트 기본 폰트는 **Noto Sans KR** 하나 (제목·본문·버튼, 영문·숫자 포함). `src/app/layout.tsx`
- 셋리스트 페이지만 포스터와 비슷한 손글씨 폰트를 씁니다 (`src/features/setlist/fonts.ts`)
  - 곡 제목·번호: Yeon Sung / 아티스트·메모: Gaegu / "SETLIST": Permanent Marker
  - Tailwind 클래스: `font-setlist-title`, `font-setlist-note`, `font-setlist-display`
- 모든 폰트는 `next/font` 로 빌드 시 내려받아 사이트에 함께 배포됩니다 (`/_next/static/media`).
- 배경의 크리스마스 소품 패턴은 `globals.css` 의 `body` 에 사이트 전체로 걸려 있습니다.

## 로컬 실행

```powershell
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. `DATABASE_URL` 이 없으면 메모리 저장소를 써서 DB 없이도 동작하고, 서버를 재시작하면 후기가 사라집니다.

실제 DB로 테스트하려면 `.env.example` 을 `.env.local` 로 복사하고 `DATABASE_URL` 을 채우세요.

### 환경변수

| 이름 | 용도 | 비워두면 |
|---|---|---|
| `DATABASE_URL` | Supabase Postgres 연결 문자열 | 개발: 메모리 저장소 / 배포: 에러 |
| `DONATION_ACCOUNT` | 모든 페이지 하단 푸터의 후원 계좌 한 줄 (예: `OO은행 000-0000-0000 (예금주 OOO)`) | 푸터가 나오지 않음 (개발 중에는 자리 안내만 표시) |

- 둘 다 `.env` / `.env.local` (git 에 올라가지 않음) 과 Vercel 환경변수에만 넣습니다.
- `DONATION_ACCOUNT` 는 페이지에 그대로 표시되는 값이라 방문자에게는 보입니다. 저장소에 남기지 않기 위해 환경변수로 둔 것입니다.
- 페이지는 빌드 때 미리 만들어지므로 `DONATION_ACCOUNT` 를 바꾸면 다시 빌드(배포)해야 반영됩니다.

## 배포

### 1. Supabase

1. 프로젝트를 만듭니다 (Region: Northeast Asia (Seoul) 권장). 셋리스트 사이트에서 쓰던 DB 를 그대로 써도 됩니다.
2. **SQL Editor** 에서 `db/schema.sql` 내용을 실행합니다.
   - 이미 테이블이 있는 DB 라면 `schema.sql` 대신 `db/migrations/` 의 파일 중 아직 실행하지 않은 것을 날짜순으로 실행합니다.
   - DB 변경이 있는 코드를 배포할 때는 **마이그레이션을 먼저 실행한 뒤** 배포하세요.
3. **Connect** 버튼 → **Transaction pooler** 연결 문자열(포트 `6543`)을 복사하고, `[YOUR-PASSWORD]` 를 DB 비밀번호로 바꿉니다.

### 2. Vercel

1. 이 저장소를 GitHub 에 올리고 Vercel 에서 Import 합니다.
2. **Environment Variables** 에 `DATABASE_URL`, `DONATION_ACCOUNT` 를 추가합니다.
3. Deploy.

프로덕션에서 `DATABASE_URL` 이 없으면 메모리 저장소로 넘어가지 않고 에러가 납니다 (후기가 조용히 사라지는 것을 막기 위함).

## 후기 관련 현재 상태

- 현재 공연별 상태: 1번 `none`(후기 없음), 2번 `closed`(이벤트 끝남, 목록만 공개)
- 로그인 없이 작성하는 이벤트 폼 (4문항, `open` 인 공연만): 이름/닉네임(필수, 20자), 기억에 남는 곡(선택, 100자, 셋리스트 곡 추천), 후기(필수, 1000자), SNS 게시 동의(필수)
- 폼은 숨김 필드로 공연 번호를 함께 보내고, 서버는 data 에 있는 공연만 받습니다.
- 목록 공개 규칙 (`features/comments/service.ts` 의 `listPublicComments`)
  - **게시 원하지 않음**: DB 에만 저장되고 페이지에는 나오지 않음
  - **익명**: 닉네임 대신 "익명"으로 표시 (닉네임은 페이지로 아예 보내지 않음)
  - **닉네임과 함께**: 닉네임으로 표시
- 당첨자 추첨·SNS 게시용 전체 데이터는 Supabase 대시보드 Table Editor 에서 확인 (`page_slug` 로 공연, `sns_consent` 로 동의 여부 구분)
- 스팸 방지는 숨김 필드(honeypot)만 있음. 스팸이 늘면 Cloudflare Turnstile 이나 요청 횟수 제한을 추가하세요.
- 삭제/수정 기능 없음. 지금은 Supabase 대시보드 Table Editor 에서 직접 지웁니다.
