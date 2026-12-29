# Karini Tutoring 카리니 튜터링

만 2세 유아부터 초등학생까지 영어·한글·미술·음악·체육·레벨테스트·국제학교 과외를 한 곳에서
상담하고 연결하는 프리미엄 방문교육 플랫폼 홈페이지입니다.

React + TypeScript + Vite + Tailwind CSS v4로 제작되었습니다.

## 시작하기

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
npm run preview
```

## 상담폼 (Formspree) 설정

상담 신청 폼은 [Formspree](https://formspree.io)를 통해 접수됩니다. 프론트엔드 코드에는
Formspree Form Endpoint만 사용하며, 실제 수신 이메일 주소는 Formspree 대시보드에서만
설정합니다(코드에 하드코딩하지 않습니다).

현재 기본 엔드포인트(`https://formspree.io/f/mwleaakp`)가 `ContactForm` 컴포넌트에 이미
연결되어 있어 별도 설정 없이도 바로 동작합니다. 다른 Formspree Form을 사용하려면:

1. Formspree에서 새 Form을 만들고, 알림을 받을 이메일 주소를 Formspree 대시보드에서 등록합니다.
2. 발급받은 Form Endpoint(`https://formspree.io/f/xxxxabcd` 형태)를 복사합니다.
3. 프로젝트 루트에 `.env` 파일을 만들고(`.env.example` 참고) 아래와 같이 설정합니다.

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxabcd
```

4. 개발 서버를 재시작(또는 재배포)하면 상담폼이 해당 엔드포인트로 제출됩니다.

`.env` 파일은 `.gitignore`에 포함되어 있어 저장소에 커밋되지 않습니다.

## 배포 (Cloudflare Workers)

`wrangler.toml`에 정적 사이트를 서빙하는 Cloudflare Worker로 설정되어 있으며(서버 코드는 아이폰 영상
재생을 위해 `/video/*`의 구간 요청을 처리하는 `worker/index.js`뿐입니다), `www.karinitutoring.com` 커스텀 도메인으로 서비스됩니다.

Cloudflare 대시보드(Workers & Pages → 해당 프로젝트 → Settings → Build)에서 Git 연동으로
자동 배포되도록 구성되어 있다면 아래 두 값을 설정하세요.

- **Build command**: `npm run build`
- **Root directory**: `/`

배포/버전 명령은 기본값(`npx wrangler deploy`, `npx wrangler versions upload`)을 그대로
사용하면 됩니다. `wrangler.toml`이 `./dist`를 정적 애셋 디렉터리로 지정하고 있으므로,
먼저 `dist/`가 만들어져야 합니다. `wrangler.toml`의 `[build]` 설정이 배포 직전에
`npm run build`를 실행하므로, 대시보드의 Build command가 비어 있어도 배포됩니다.

로컬에서 수동 배포하려면:

```bash
npm run build
npx wrangler login   # 최초 1회
npm run deploy
```

## 프로젝트 구조

```text
src/
  components/       # Header, Hero, Ages, Subjects, ContactForm 등 섹션 컴포넌트
  components/art/   # 신발, 현관, 과목별 그림 등 SVG 일러스트
  data/             # 프로그램, 연령대, FAQ, 후기, 지역, 폼 옵션 등 콘텐츠 데이터
```

후기(Reviews)는 `src/data/reviews.ts`의 배열로 관리되어, 추후 CMS나 API 연동으로 손쉽게
교체할 수 있습니다.
