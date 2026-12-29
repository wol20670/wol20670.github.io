# Portfolio

React + TypeScript + Vite 정적 사이트. 서버·DB·인증 없음.

```bash
npm install
npm run dev      # 로컬 개발
npm run build    # 타입 검사 + dist/ 생성
```

## 구조

```
src/data/types.ts           프로젝트 데이터 스키마
src/data/profile.ts         소개 · 역량과 근거 링크 · 기술 · 이력
src/data/projects/*.ts      프로젝트 한 개 = 파일 한 개
src/data/projects/index.ts  등록 · 정렬(order) · 대표 여부(featured)
src/data/room.ts            상세 첫 화면의 짧은 요약. projects/*.ts 와 값이 같아야 한다
src/components/             Home, ProjectPage, RoomScene, 공통 부품(이미지 · 갤러리 · 구조도)
src/room/                   방 장면 플레이어, 본편 재생 조건, 테마, 블로그 주소
public/room/                방 장면 영상 · 포즈 · 일러스트
public/img/                 화면 캡처 (1440px JPEG)
```

## 프로젝트 추가

1. `src/data/projects/새프로젝트.ts`를 만들고 `Project` 타입을 채운다. `slug`는 영문 소문자·숫자·하이픈만 쓴다. URL `#slug`로 쓰이기 때문이다.
2. `index.ts` 배열에 추가하고 `src/data/room.ts`에 요약을 넣는다. `public/room/`에는 목록 그림 `spot-<slug>-day|night.webp`와 상세 그림 `art-<slug>.webp`가 필요하다. 대표로 올리려면 `featured: true`로 두고 `order`로 순서를 정한다.
3. 캡처는 `public/img/`에 넣고 `shots`에 등록한다. `kind`에는 실제 화면이면 `real`, mock 데이터 화면이면 `demo`를 쓴다.
4. 구조도는 `architecture.lanes`에 적는다. 노드 앞에 `!`를 붙이면 직접 담당한 영역으로 강조된다.
5. 수치를 넣을 때는 측정 조건을 같은 문장에 함께 적는다. 근거가 없는 수치는 넣지 않는다.

## 방 장면과 블로그 연결

홈은 A, 상세는 C 장면을 쓴다. 본편은 블로그에서 건너왔을 때와 탭에서 처음 열었을 때 한 번 재생하고 대기로 이어진다. `src/room/scene.ts`는 블로그 저장소의 `assets/js/room-scene.js`와 같은 로직이라 함께 고친다.

테마는 블로그와 같은 `localStorage`의 `theme` 값을 쓰고, 고른 적이 없으면 시스템 설정을 따른다.

블로그 링크는 `profile.ts`의 운영 주소를 쓴다. 로컬에서는 `.env.development.local`에 `VITE_BLOG_URL=http://localhost:4000/my-blog/`를 넣어 바꾼다.

## 라우팅

해시 라우팅(`#gravit`)을 쓴다. 그래서 GitHub Pages 하위 경로에서도 상세 페이지 새로고침과 직접 접근이 404 없이 동작한다. `vite.config.ts`의 `base: './'`로 자산 경로도 상대 경로로 맞춰 두었다.

## 독립 저장소로 이전

1. 이 폴더를 새 저장소에 push한다. `_internal/`(분석 원본)은 `.gitignore` 대상이라 올라가지 않는다.
2. GitHub Pages는 Settings → Pages → Source를 GitHub Actions로 바꾸면 된다. `.github/workflows/deploy.yml`이 빌드하고 배포한다.
3. Vercel은 프레임워크 Vite, 출력 폴더 `dist`로 설정한다. 별도 rewrite는 필요 없다.
4. 공유 썸네일: `public/og.png`(1200×630)를 만든 뒤 `index.html`에 `og:image`를 추가한다. 이 값은 절대 URL이어야 해서 배포 주소가 정해진 뒤에 넣는다.
5. 폰트는 Google Fonts CDN(Source Serif 4, Noto Serif KR, Noto Sans KR, Jost)을 쓴다. 오프라인 빌드가 필요하면 `@fontsource`로 바꾼다.
