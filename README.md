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

1. Formspree에서 새 Form을 만들고, 알림을 받을 이메일 주소를 Formspree 대시보드에서 등록합니다.
2. 발급받은 Form Endpoint(`https://formspree.io/f/xxxxabcd` 형태)를 복사합니다.
3. 프로젝트 루트에 `.env` 파일을 만들고(`.env.example` 참고) 아래와 같이 설정합니다.

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxabcd
```

4. 개발 서버를 재시작하면 상담폼이 해당 엔드포인트로 제출됩니다. 값이 설정되지 않은 경우
   `YOUR_FORMSPREE_ENDPOINT`로 대체되며, 실제 배포 전에는 반드시 값을 채워야 합니다.

`.env` 파일은 `.gitignore`에 포함되어 있어 저장소에 커밋되지 않습니다.

## 프로젝트 구조

```text
src/
  components/       # Header, Hero, ProgramGrid, AgePrograms, ContactForm 등 섹션 컴포넌트
  components/icons/ # 손그림 스타일 SVG 아이콘 세트
  components/decor/ # Hero용 플로팅 장식 요소
  data/             # 프로그램, 연령대, FAQ, 후기, 지역, 폼 옵션 등 콘텐츠 데이터
```

후기(Reviews)는 `src/data/reviews.ts`의 배열로 관리되어, 추후 CMS나 API 연동으로 손쉽게
교체할 수 있습니다.
