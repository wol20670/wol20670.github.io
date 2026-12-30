# Room 리디자인 인수인계

2026-12-30 기준. 포트폴리오, 기술 블로그, GitHub 프로필 세 저장소를 함께 다룬다.
새 세션에서는 이 문서를 먼저 읽고 시작한다.

## 1. 현재 상태

| 폴더 | 저장소 | 주소 |
|---|---|---|
| `Portfolio` | wol20670/wol20670.github.io (React 19 + TypeScript + Vite, 해시 라우팅) | https://wol20670.github.io/ |
| `my-blog` | wol20670/my-blog (Jekyll + Chirpy 7.6.0, baseurl `/my-blog`) | https://wol20670.github.io/my-blog/ |
| `wol20670` | wol20670/wol20670 (프로필 README, `main`만 사용) | https://github.com/wol20670 |

- 세 저장소 모두 `main`만 쓴다. 리디자인 작업 브랜치는 병합한 뒤 지웠다(2026-12-30). **`main`에 푸시하면 바로 운영 배포된다.**
- 리디자인 전 `main`: Portfolio `f0d59aa`, my-blog `98a632a`. 되돌릴 때 기준으로 쓴다.
- 큰 구조와 애니메이션은 확정됐다. 지금은 세부를 다듬는 단계다.

## 2. 다음에 할 일

1. 화면별로 사용자가 캡처를 보내면 그 부분을 다듬는다.

### 끝난 일
- 태그 페이지에 태그 20개의 그림을 넣었다(2026-12-30, my-blog `68e1c1e`). 규칙은 6장의 블로그 항목에 있다.
- 블로그 홈의 Latest Posts를 2열 계단형으로 바꿨다(2026-12-30, my-blog `ad25219`). 글 목록은 이제 `Room-Handoff`의 `Home.png`가 아니라 6장의 설명을 기준으로 한다.
- 홈 대표 아이콘의 중복을 줄이고(이웃 중복 45번 → 20번) 크기를 통일했다(2026-12-30, my-blog `b9c2cdd`).
- 두 사이트의 색과 글꼴을 Midnight Developer 테마로 바꿨다(2026-12-30, my-blog `e5cea48`). 값과 규칙은 6장의 "색과 글꼴"에 있다. 바꾸기 전은 my-blog `b9c2cdd`, Portfolio `6df65dc`이다.
- GitHub 프로필의 배너, 버튼, 프로젝트 목록도 같은 테마로 다시 만들었다(2026-12-30, wol20670 `85dadc1`).
- 안정성 개선(2026-12-30): 장면 파일을 받지 못했을 때의 대체 동작, 잘못된 해시 처리, 검색 결과 발췌와 키보드 동작, 읽기 진행률 기준, 장면 소스 동기화 명령. 규칙은 6장, 검사 명령은 8장에 있다.

### 알려진 문제
- 상세 바닥 선이 시바견 왼쪽에서 살짝 꺾여 보임(원본 영상 문제, 재렌더링 필요)
- 32:9 라이트에서 그라데이션에 옅은 세로 띠가 보일 수 있음
- 고양이 대기 그림(`a-*-0.webp`)의 왼쪽 귀 끝에 세로로 잘린 자국이 있음. 포트폴리오 홈과 프로필 배너에 똑같이 보임(원본 그림 문제)
- 프로젝트 목록의 작은 그림 5종은 시안에서 오려 낸 것이라 고해상도에서 흐릴 수 있음
- 실제 Safari와 실제 휴대폰은 미검증. Firefox와 WebKit은 Playwright 엔진으로만 확인했다(2026-12-30)
- 블로그의 태그·카테고리 목록과 정보 페이지는 `og:type`이 `article`로, 공유 제목이 영어(Tags, About)로 나온다. `jekyll-seo-tag`가 탭의 날짜와 파일 이름을 쓰기 때문이고, 검색 노출이나 공유 미리보기에 문제는 없다

## 3. 지켜야 할 것

- 커밋, 푸시, PR, `main` 반영은 사용자가 요청할 때만 한다.
- 글 원문(`_posts`), 프로젝트 데이터(`src/data/projects`, `profile.ts`), URL, SEO, 피드, 배포 설정을 보존한다.
- 테마 gem을 직접 수정하지 않는다.
- 배치는 시안을 실제 이미지로 열어 보고 맞춘다. **색과 글꼴은 `Room-Handoff`의 시안이 아니라 6장의 "색과 글꼴"을 따른다.** 카드형 UI나 임의의 장식을 넣지 않는다.
- 영상의 속도·크기·동작을 바꾸거나 자르거나 늘리지 않는다. 캐릭터가 제목이나 메뉴와 겹치면 안 된다.
- `Room-Handoff`와 원본 ZIP은 수정하지 않는다.
- **my-blog는 스쿼시 병합을 하지 않는다.** 글 수정일을 git 기록에서 읽는데, 커밋이 뭉치면 `[skip lastmod]` 구분이 사라져 모든 글이 병합한 날 수정된 것으로 나온다.
- 글 내용과 무관하게 `_posts`를 한꺼번에 바꾸는 커밋에는 메시지에 `[skip lastmod]`를 넣는다.

## 4. 새 컴퓨터 준비

폴더 배치는 다음과 같다. 검사 도구가 상대 경로를 쓰므로 나란히 둔다.

```text
C:\project\me\
  Portfolio\              git
  my-blog\                git
  wol20670\               git. 프로필 README
  Room-Handoff\           직접 옮김. 디자인 원본(Screens = 시안 36장, Motion, Mouse, Artwork)
  Room-Claude-Start.md    직접 옮김. 처음 작업 지시서
  room-check\             직접 옮김. 검사 도구와 프로필 그림 도구(node_modules 제외)
  Tag-Art\                직접 옮김. GPT에서 받은 태그 그림 원본 11개. 그림을 다시 만들 때만 필요
```

필요한 것: Node.js 24, Ruby 3.4(DevKit 포함), Chrome.

```powershell
cd C:\project\me\Portfolio
git switch main; git pull --prune; npm ci
cd ..\my-blog
git switch main; git pull --prune; bundle install
cd ..
git clone https://github.com/wol20670/wol20670.git
```

로컬에서 두 사이트를 오가려면 커밋하지 않는 설정 파일 두 개를 만든다.

```powershell
Set-Content C:\project\me\Portfolio\.env.development.local 'VITE_BLOG_URL=http://localhost:4000/my-blog/'
Set-Content C:\project\me\my-blog\_config.local.yml 'portfolio_url: "http://localhost:5173/"'
Add-Content C:\project\me\Portfolio\.git\info\exclude '.env.development.local'
Add-Content C:\project\me\my-blog\.git\info\exclude '_config.local.yml'
```

## 5. 로컬 실행

각각 별도 터미널에서 실행한다.

```powershell
# 포트폴리오 http://localhost:5173/
cd C:\project\me\Portfolio; npm run dev

# 블로그 http://localhost:4000/my-blog/
$env:Path = "C:\Ruby34-x64\bin;$env:Path"
cd C:\project\me\my-blog
bundle exec jekyll serve --baseurl /my-blog --config _config.yml,_config.local.yml --destination "$env:TEMP\room-dev-blog"
```

- 블로그 개발 서버는 출력 폴더를 분리한다. `_site`를 운영 빌드와 함께 쓰면 링크 검사가 실패한다.
- `_config.yml`이나 `_plugins`를 바꾸면 블로그 서버를 다시 켠다.
- Ruby를 설치하지 않았다면 Docker로 운영 빌드와 링크 검사를 할 수 있다. 저장소는 읽기 전용으로 연결하고 결과는 임시 폴더에 나온다. PowerShell에서 `my-blog` 폴더에 들어가 실행한다.

  ```powershell
  docker run --rm -v "${PWD}:/src:ro" -v "$env:TEMP\room-blog:/out" alpine:3.23 sh -c "apk add -q ruby ruby-dev ruby-bundler build-base git curl-dev libffi-dev linux-headers && cp -r /src /blog && cd /blog && git config --global --add safe.directory '*' && bundle install --quiet && JEKYLL_ENV=production bundle exec jekyll build -d _site/my-blog && bundle exec htmlproofer _site --disable-external && cp -r _site/my-blog /out/"
  ```

  - 처음에 약 100MB를 받는다. `I/O error`나 `DNS` 오류로 멈추면 네트워크가 끊긴 것이니 다시 실행한다.
  - 알파인은 3.23을 쓴다. 3.25는 Ruby가 4.0이라 테마가 설치되지 않는다.
  - Docker Desktop을 켜면 자동 재시작으로 설정된 다른 프로젝트의 컨테이너도 함께 켜진다.
- 로컬에서는 포트가 달라 테마 선택이 두 사이트 사이에 이어지지 않는다(정상).

## 6. 구조

### 색과 글꼴: Midnight Developer
- 토큰은 포트폴리오 `src/styles.css`와 블로그 `assets/css/jekyll-theme-chirpy.scss`의 맨 위에 있고 이름과 값이 같다. 한쪽을 고치면 다른 쪽도 맞춘다.

  | 토큰 | 밤 | 낮 | 쓰는 곳 |
  |---|---|---|---|
  | `--bg` | #15151a | #fafafc | 배경 |
  | `--surface` | #1c1c24 | #f2f3f9 | 인용문, 칸 |
  | `--text` / `--text-2` / `--muted` | #f2f4fa / #d2d5e5 / #aaaec4 | #1e2132 / #383d52 / #656981 | 글자 |
  | `--accent` / `--accent-2` | #a5acff / #bec3ff | #5961bf / #454da8 | 포인트 / 링크 Hover |
  | `--line` / `--line-strong` | #37384a / #50516a | #d9dbea / #babed5 | 구분선 |
  | `--star` | #f8c989 | #bd883e | 별 장식에만 쓰는 금색 |
  | `--near` / `--far` | #302d50 / #191926 | #e0def5 / #f4f3fc | Hero 연결부 / 화면 끝 |

- 낮 Hero의 작은 글자는 라벤더 배경에서 대비 4.5:1이 나오도록 `--hero-accent`(#525ab4), `--hero-muted`(#5d6179)를 따로 쓴다.
- 포트폴리오 구조도의 `--mine`은 노란색을 유지한다. 프로젝트 설명이 "노란 칸"이라고 부른다.
- 블로그 코드 블록의 색은 `--code`, `--c-*`이고, 방명록 색은 `assets/css/giscus-dark.css`와 `giscus-light.css`에 따로 있다. 방명록은 배포한 뒤에만 확인할 수 있다.
- 글꼴은 Pretendard(가변, 필요한 글자만 받음)이고, 영문 대제목만 Source Serif 4(`--serif`)를 쓴다. 한글에는 `--serif`를 쓰지 않는다.
- Pretendard 주소는 포트폴리오 `index.html`과 블로그 `_data/origin/cors.yml`에 있다. `Pretendard Fallback`은 글꼴이 늦게 와도 줄이 밀리지 않게 맑은 고딕의 폭을 맞춘 것이다.
- Pretendard 웹 글꼴에는 마이너스 기호(−, U+2212)가 없어서 포트폴리오는 `Segoe UI`로 보충한다.

### 장면과 공통
- 포트폴리오 홈 = A, 블로그 홈 = B(좌우 반대), 프로젝트 상세 = C.
- PC 대기는 WebP 포즈 17장, 모바일과 C는 반복 영상.
- 장면 파일을 받지 못하면 다음 순서로 물러난다. 어느 경우에도 본문과 메뉴는 그대로 쓸 수 있다.
  - 포즈: 실패한 장만 0.5초, 1.5초 뒤에 다시 받는다(한 장에 최대 3번). 그래도 안 되면 반복 영상으로 대기하고, 반복 영상도 안 되면 정지 그림으로 멈춘다.
  - 반복 영상: 재생 도중 깨지면 바로 정지 그림으로 바꾸고 버튼을 "재생"으로 돌린다. 그림도 받지 못하면 보이던 그림을 남긴다.
  - 본편: 바로 대기로 넘어간다. 18초 앞발 동작은 본편 영상을 쓰므로 함께 쉰다.
  - 블로그에서 플레이어 파일 자체를 받지 못하거나 시작하지 못하면 `room.js`가 `.scene.fallback`을 붙인다. PC는 대기 그림(`--pose`)을 같은 자리에 깔고 모바일은 `.scene-still`이 그대로 보인다. 재생 버튼은 숨긴다. `--pose`는 이때만 받는다.
  - 테마를 바꿀 때 새 그림을 받지 못하면 이전 그림을 그대로 둔다.
  - 스스로 다시 시도하는 것은 여기까지다. 테마를 바꾸거나 멈춘 장면을 직접 재생하면 처음부터 다시 받는다.
- 본편은 상대 사이트에서 건너왔을 때와 탭에서 처음 열었을 때만 재생한다. 새로고침하면 대기부터. C는 상세에 들어갈 때마다 재생한다.
- Hero는 16:9 영상을 한쪽에 붙이고 남는 벽을 선형 그라데이션 하나로 잇는다(`.scene-shade`의 far, near 색). 그림의 벽과 색이 달라서 경계는 S자로 옅어지게 하고, 폭은 `--soft`(홈 0.125)로 정한다. 블로그는 방향이 반대다.
- C 영상 왼쪽 24%에는 원본부터 늘어난 벽이 있어 `--bleed` 값으로 덮는다.
- PC 크기 단위는 `--u`(시안 1351px의 1px), 상세는 `--d`. 모바일 기준은 390px이고 767px 이하에서 px을 쓴다.
- 테마는 두 사이트가 localStorage의 `theme` 키를 공유한다. 선택이 없으면 시스템 설정을 따른다.

### SEO와 링크 공유
- 대표 그림은 포트폴리오 `public/og.jpg`, 블로그 `assets/room/og.jpg`(1200x630)이다. `room-check\tools`에서 `node og.cjs`로 두 장을 함께 다시 만든다. 밤 본편 영상의 한 장면에 글자를 얹은 것이고 원본은 읽기만 한다.
- 같은 이름으로 그림을 바꾸면 카카오톡, 디스코드, Slack에는 한동안 이전 그림이 보인다. 서비스의 공유 디버거로 새로 읽게 한다.
- 포트폴리오의 정보는 `index.html`에 직접 적는다. 크롤러는 해시(`#gravit`)를 읽지 않으므로 상세 주소를 공유해도 대표 정보가 나온다. 제목을 바꾸면 `App.tsx`의 `document.title`도 맞춘다.
- 블로그는 `jekyll-seo-tag`와 Chirpy가 자동으로 만든다. 대표 그림은 `_config.yml`의 `social_preview_image`, 크기와 설명은 `metadata-hook.html`에 있다. 글에 `image`를 적으면 그 글은 그 그림을 쓴다.
- 탭 페이지의 설명은 `_tabs/*.md`의 `description`에 있다.
- `_plugins/seo-plain-text.rb`: 제목과 설명의 `|`와 `<T>`가 공유 정보에서 사라지지 않게 한다.

### 포트폴리오
- `src/styles.css`: 전체 스타일. 맨 위에 낮·밤 색 토큰.
- `src/room/scene.ts`: 장면 플레이어. **두 사이트의 단일 원본이다.** 블로그의 `assets/js/room-scene.js`는 여기서 만들어지므로 직접 고치지 않는다.
  1. `scene.ts`를 고치고 `npm test`로 확인한다. 블로그에서 단독으로 쓰므로 다른 파일을 import 하지 않는다.
  2. `npm run room:sync`로 블로그 파일을 새로 쓴다. 블로그 폴더가 옆에 없으면 `npm run room:sync -- <폴더>`로 알려 준다.
  3. 두 저장소를 각각 확인하고 커밋한다. 맞는지만 볼 때는 `npm run room:check`를 쓴다.
  - 블로그 파일을 직접 고친 채 커밋하지 않았으면 덮어쓰지 않고 멈춘다. 버려도 되면 `--force`를 붙인다.
  - TypeScript 버전을 올리면 출력 모양이 달라져 `room:check`가 실패할 수 있다. 이때도 `room:sync`로 맞춘다.
  - 일반 빌드와 배포는 상대 저장소가 없어도 된다. 두 저장소가 실제로 같은지는 로컬의 `room:check`로만 확인한다.
- `src/hash.ts`: 주소의 해시를 읽는다. `#100%`처럼 해석할 수 없는 값은 홈으로 처리한다. 해시는 라우팅에 쓰므로 페이지 안에서 이동하는 링크는 해시를 바꾸지 않게 한다(`App.tsx`의 `toMain`, `ProjectPage.tsx`의 `jump`).
- `src/room/`: arrival(본편 재생 조건), theme, links.
- `src/components/`: Home, ProjectPage, RoomScene, parts, icons.
- `src/data/room.ts`: 상세 첫 화면 요약과 기술 로고 연결. 값은 `projects/*.ts`와 같아야 한다. 새 기술을 넣으면 `logos`에도 추가한다.
- `projects/*.ts`의 `stack`(전체 기술과 버전)은 데이터만 남아 있고 화면에는 나오지 않는다.
- 갤러리 높이는 현재 그림에 맞춰 바뀐다. 비율이 다른 그림으로 넘기면 아래 내용이 조금 움직인다(사용자가 선택한 동작).

### 블로그
- `assets/css/jekyll-theme-chirpy.scss`: 전체 스타일. 위쪽 front matter와 `@use`는 지우면 안 된다.
- `assets/js/room.js`: 테마, 메뉴, 목차, 홈 장면, 다이어그램 크기. 장면 플레이어는 홈에서만 받는다(`metadata-hook.html`의 `modulepreload`와 짝이다).
- `assets/js/progress.js`: 읽기 진행률. `.content`의 첫머리가 상단 메뉴 바로 아래에 오면 0%, 끝이 화면 아래에 닿으면 100%이다. 관련 글과 푸터는 세지 않고, 한 화면에 다 보이는 짧은 글은 100%이다.
- `assets/js/search.js`: 검색 결과 모양, 발췌, 검색창 키보드 동작. 찾는 일은 Simple-Jekyll-Search가 그대로 맡는다.
  - 색인(gzip 약 270KB)은 검색을 처음 열 때 한 번 받는다. 받는 중에 여닫아도 요청과 초기화는 한 번이고(`once`), 그동안 입력한 검색어는 도착하면 바로 찾는다. 0.3초 넘게 걸리면 안내를, 실패하면(30초 넘게 걸려도) "다시 시도"를 보여 준다. 스스로 되풀이하지는 않는다. 한 번도 검색하지 않은 브라우저에서는 오프라인 검색이 되지 않는다.
  - 발췌는 약 200자이고 검색어 24자 앞에서 시작한다. 여러 단어는 이어서 나온 곳, 없으면 가장 많이 모인 곳을 고른다. 제목이나 태그에서만 찾은 글은 본문 앞부분을 보여 준다.
  - 라이브러리가 결과를 `innerHTML`로 넣으므로 `fill()`에서 모든 값을 이스케이프한다. 새 항목을 넣을 때도 지킨다.
  - 링크는 제목에만 있고 `::after`로 결과 전체를 누를 수 있게 넓혔다.
  - Esc는 검색어를 지우고, 비어 있으면 검색을 닫는다. 닫으면 검색 버튼으로 포커스가 돌아간다.
- `_layouts/default.html`의 맨 앞 스크립트는 브라우저가 사이트 저장소를 막았을 때 임시 저장소를 준다. 없으면 Chirpy의 `theme.min.js`가 멈추고 검색, 메뉴, 테마도 함께 멈춘다.
- 저장소 루트의 문서(`CLAUDE.md`, `BLOG_POLICY.md`)는 `_config.yml`의 `exclude`로 배포에서 뺀다. 루트에 새 문서를 두면 여기에도 추가한다.
- `assets/js/data/search.json`: 테마의 검색 색인을 덮어쓴 것이다. 글 전체를 담는 것은 같고, `&lt;` 같은 표기를 글자로 되돌려 `List<String>`도 찾을 수 있다. 다이어그램 원문은 `⟦ ⟧`로 감싸 찾을 수는 있지만 발췌에는 나오지 않는다. 글에는 이 괄호를 쓰지 않는다.
- Chirpy를 올릴 때는 덮어쓴 파일(`search-loader.html`, `search-results.html`, `search.json` 등)이 새 버전과 맞는지 확인한다.
- HTML은 한 줄로 압축되므로 인라인 스크립트에 `//` 주석을 쓰지 않는다.
- `--pad`는 페이지 여백 변수라 다른 용도로 쓰지 않는다.
- Chirpy 스크립트가 `#sidebar`, `#sidebar-trigger`, `#mask`, `#topbar-title`, `#search-*`와 `#main-wrapper > .container > .row` 구조를 찾으므로 유지한다.
- Mermaid는 SVG 안에 `#id`로 색을 넣어서 `!important`로 덮는다. 글꼴을 바꾸면 칸 크기와 어긋나니 색만 바꾼다. 읽을 수 있는 최소 너비는 `room.js`가 정하고, 넘치면 옆으로 넘겨 본다.
- Mermaid 화살표 글자에 `@`가 있으면 `-->|"@Async"|`처럼 따옴표로 감싼다.
- `_includes/room-title.html`: `앞: 뒤`와 `앞 — 뒤` 제목의 뒷부분을 부제로 보여 준다.
- 태그는 20개다. 새 글에는 이 안에서 1~3개를 고른다.
  - java, javascript, typescript, react, html-css, spring, spring-mvc, jpa, sql, transaction
  - concurrency, asynchronous, performance, exception, security, architecture, observability, deploy, test, git
- 태그 그림은 `assets/room/tag-<태그 이름>.webp`이고 `_layouts/tags.html`이 이름으로 찾는다. 파일이 없으면 그림 자리가 비므로 **태그를 새로 만들면 그림도 함께 넣는다.**
  - 240x240 투명 WebP. 직접 만든 그림은 거의 꽉 채우고(1024px 원본의 가운데 840px), 공식 로고는 가운데 180px 안에 넣는다.
  - 로고를 쓰는 태그는 git, java, javascript, typescript, react, spring, html-css(HTML5), sql(MySQL), jpa(Hibernate)이다. git, javascript, spring, html-css, jpa는 Devicon v2.16.0, 나머지는 포트폴리오의 `public/room/logo-*`에서 가져왔다.
  - 밤에는 sql과 java 로고를 CSS로 밝힌다. 값은 포트폴리오의 `.sum-stack`과 같다.
  - 본문의 `<img>`에는 Chirpy가 확대 보기 링크를 붙이므로 배경 그림으로 넣는다.
- 홈 글 목록(Latest Posts)은 2열 계단형이고 폭은 최대 1080px이다. 홀수 글이 왼쪽, 짝수 글이 오른쪽이다.
  - 1200px 이상은 열 간격 72px에 오른쪽을 56px 내리고, 900~1199px은 42px에 40px, 899px 이하는 1열이다. 값은 `.posts`의 `--col-gap`, `--step`, `--gutter`로 바꾼다.
  - 계단 간격은 `li`의 `top`으로, 등장과 마우스 효과는 안쪽 요소의 `translate`, `transform`으로 준다. 섞으면 서로 덮어쓴다.
  - 처음 보이는 글은 CSS(`posts-in`)가, 아래쪽 글은 `room.js`가 화면에 들어올 때 한 번만 띄운다.
  - 글 오른쪽 위 그림은 `_plugins/post-icons.rb`가 빌드할 때 정한다. 글의 `icon`(예: `icon: performance`) → 그림이 있는 태그 순서이고, `spring`과 `java`는 뒤로 미룬다. 후보가 여럿이면 직전 글과 다른 것을 쓰고, 하나뿐이면 겹쳐도 쓴다.
  - 오래된 글부터 정하므로 새 글을 올려도 기존 글의 그림은 바뀌지 않는다. 태그가 하나뿐인 글끼리 이어지면 같은 그림이 이어진다. 바꾸려면 글에 `icon`을 적는다.
  - 그림 크기는 `.posts-art`의 `--art`(실제로 보이는 긴 변)와 `--fit`(파일 안쪽 여백 보정)으로 정한다. 새 태그에 공식 로고를 쓰면 `--fit: 1.333` 목록에 `data-icon`을 추가한다.
- 없앤 태그의 주소는 `_data/tag_aliases.yml`과 `_plugins/tag-aliases.rb`가 합쳐진 태그로 넘긴다.

## 7. 태그 그림 요청문

그림 11개는 이미 만들어 넣었다. 아래는 처음 요청문이고, 1번의 "나무 블록으로 쌓은 작은 집"은 장난감처럼 나와서 기둥이 있는 건축 모형으로, 9번의 나무 이정표는 금속 이정표로 바꿨다. 새 그림을 만들 때는 `Tag-Art`의 완성된 그림을 함께 첨부해 화풍을 맞춘다.

`Room-Handoff\Artwork\GRAVIT-and-FDS.png`를 함께 첨부한다.

```text
첨부한 그림과 같은 화풍으로 기술 블로그의 태그 아이콘 11개를 그려 줘.
한 장에 모으지 말고, 아이콘마다 별도의 이미지로 만들어 줘.

[공통 조건]
- 1024x1024 정사각형 PNG, 배경은 완전히 투명
- 첨부 그림처럼 따뜻한 손그림 수채화 느낌, 짙은 남보라색 외곽선
- 주요 색: 라벤더, 남보라, 따뜻한 금색, 크림색. 포인트로 잎사귀 초록
- 사물은 1개, 많아도 2개. 화면 가운데에 두고 캔버스의 80% 정도를 채울 것
- 48px로 줄여도 알아볼 수 있게 윤곽을 크고 단순하게
- 어두운 배경(#15151a)과 밝은 배경(#fafafc) 양쪽에서 잘 보일 것
- 글자, 숫자, 브랜드 로고, 사람, 동물, 바닥 그림자, 주변 반짝이는 넣지 말 것
- 11개의 시점, 선 굵기, 크기, 빛 방향을 통일할 것

[아이콘 목록: 파일 이름 - 그릴 것]
1. architecture - 나무 블록으로 쌓은 작은 집
2. asynchronous - 모래시계와 그 둘레를 도는 화살표 하나
3. concurrency - 실타래 두 개의 실이 서로 엮이는 모습
4. deploy - 이륙하는 작은 로켓
5. exception - 느낌표 대신 금이 간 종 모양의 경고등
6. observability - 별을 보는 망원경
7. performance - 바늘이 높은 쪽을 가리키는 속도계
8. security - 자물쇠가 달린 방패
9. spring-mvc - 갈림길 화살표가 세 개 달린 나무 이정표
10. test - 체크 표시가 있는 클립보드와 시험관
11. transaction - 양쪽 접시에 동전이 똑같이 놓인 저울

먼저 1번만 그려서 보여 줘. 내가 확인하면 같은 스타일로 나머지를 이어서 그려 줘.
```

## 8. 검증

수정한 뒤에는 낮·밤, PC·모바일을 실제 브라우저 스크린샷으로 확인한다.

설치할 것 없이 Node만으로 도는 작은 테스트가 저장소마다 있고, 배포할 때도 빌드 전에 실행된다. 실패하면 배포되지 않는다.

```powershell
cd C:\project\me\Portfolio; npm test; npm run room:check     # 해시, 장면 파일 실패, 테마 전환 경쟁, 공유 정보, 동기화
cd ..\my-blog; node --test tools/test/blog.test.mjs          # 검색, 진행률, 공개 글 계산, 배포 제외, room-scene.js 를 직접 고쳤는지
```

```powershell
cd C:\project\me\Portfolio; npm run build
cd C:\project\me\room-check\tools
npm ci                      # 처음 한 번
.\bb.ps1 proof              # 블로그 운영 빌드와 링크 검사
node serve.cjs              # 별도 터미널. 두 빌드를 4173 포트에서 운영과 같은 주소로 제공
```

`serve.cjs`를 켜 둔 채 `room-check\tools`에서 실행한다.

| 명령 | 내용 |
|---|---|
| `node tp.cjs` | 포트폴리오 동작 |
| `node tb.cjs` | 블로그와 두 사이트 왕복. 글 목록의 기대값은 `my-blog/tools/posts.mjs`가 `_posts` 원문에서 계산하므로 글이 늘어도 고치지 않는다 |
| `node wide.cjs` | 너비 9종 |
| `node contrast.cjs` | Hero 글자 대비 |
| `node keep.cjs` | 리디자인 전과 주소·메타·피드 비교. 태그를 정리해서 태그 페이지, 검색 색인, 사이트맵은 다르게 나온다(정상) |
| `node detail.cjs` | 상세 5개 × 너비 10종 배치 |
| `node gallery.cjs` | 갤러리 넘기기와 그림·설명 간격 |
| `node posts.cjs a audit` | 공개 글 전체 × PC·모바일 넘침. 결과는 `room-check\shots\a-audit.txt` |
| `node mermaid.cjs` | 다이어그램 전체의 색과 크기 |

`tp.cjs`는 다른 검사와 동시에 돌리면 시간 초과로 실패할 수 있다. 실패하면 `node tp.cjs intro ctl`처럼 묶음(intro, tap, ctl, route, back, calm, mob)을 나눠 다시 돌린다.

## 9. GitHub 프로필 README

배너, `Portfolio`·`Blog` 버튼, 한국어·영어 소개, 움직이는 프로젝트 목록, 기술 배지로 되어 있다. 2026-12-30에 사용자가 현재 모습으로 확정했다.

- 프로젝트 목록은 글자까지 그림이다. 글자를 복사할 수 있는 안도 만들었지만, 사용자가 글꼴이 예쁜 현재 방식을 골랐다. 복사되는 안은 `room-check\preview\preview-text.html`에 있다.
- 배지를 누르면 각 기술의 공식 오픈소스 저장소로 간다. New-Academy는 공개 저장소가 없어 자물쇠 버튼이 포트폴리오 상세로 간다.

### 고치는 방법

`README.md`를 직접 고치지 말고 `room-check\tools\readme.cjs`를 고친 뒤 실행한다. README를 새로 쓰고 `room-check\shots\readme.html`에 미리보기를 만든다.

| 도구 (`room-check` 기준) | 만드는 것 |
|---|---|
| `tools\readme.cjs` | README와 미리보기 |
| `tools\og.cjs` | 두 사이트의 링크 공유용 대표 그림(6장) |
| `tools\banner.cjs` | 움직이는 배너. `serve.cjs`를 켜 둔 채 실행 |
| `tools\buttons.cjs` | `Portfolio`·`Blog` 버튼. 아이콘은 `tools\lucide`(Lucide, ISC) |
| `tools\badges.cjs` | 기술 배지. 아이콘은 `tools\brand` |
| `preview\rows.cjs` | 움직이는 프로젝트 줄. `preview\assets\row-*`를 `wol20670\assets`로 복사해 쓴다 |

`buttons.cjs`는 README에서 쓰지 않는 `btn-code-*`, `btn-private-*`도 만드니 커밋에서 뺀다.

- 도구의 색은 6장의 "색과 글꼴"과 같은 값이고 글꼴은 Pretendard이다. 기술 배지는 브랜드 색을 쓴다.
- 배너는 GitHub에서 절반 크기로 보여서 `banner.cjs`가 작은 글자 두 곳만 키운다.
- `room-check`는 git에 없다. **2026-12-30에 노트북에서 도구를 고쳤으니 다른 컴퓨터에는 그 폴더를 복사해서 쓴다.** 예전 도구로 만들면 갈색으로 돌아간다.

### GitHub README의 제약

- CSS와 JavaScript를 쓸 수 없다. 움직임은 WebP 그림으로만 넣는다. `srcset`에 여러 크기를 적거나 `sizes`를 써도 지워진다.
- 낮·밤과 PC·폰 그림은 `<picture>`의 `media`로 나눈다. **PC용 밤 그림을 첫 번째에 둔다.** GitHub는 테마를 직접 `Dark`로 고른 사람에게 첫 번째 `prefers-color-scheme: dark` 그림을 너비와 무관하게 보여 준다. 그래서 이 설정으로 폰 브라우저에서 보면 PC용 그림이 작게 나온다(막을 수 없음).
- 같은 이름으로 그림을 바꾸면 최대 5분쯤 이전 그림이 보인다.
