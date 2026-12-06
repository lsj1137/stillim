# stillim

https://stillim.dev — 서비스 허브 · 포트폴리오 · 블로그. Astro 정적 사이트.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
```

## 콘텐츠 추가

- 작업: `src/content/work/<slug>.md` 하나 추가. frontmatter 스키마는 `src/content.config.ts`
  - `kind`: service | tool | lab, `status`: live | building | local | private | archived
  - `tone`: 그 작업의 색. 목록 미리보기, 상세 표지, 첫 화면 점에 쓰인다
- 기록: `src/content/log/<slug>.md`. `work: ["dots"]`처럼 작업 slug를 적으면 그 작업 페이지에 일지로 붙는다

## 디자인 규칙

- 종이(#eeece6) + 먹(#161512) 두 색. 작업마다 `tone` 외에 포인트 색 없음
- 제목은 Geist(한글은 Pretendard), 메타 정보는 Geist Mono
- 첫 화면 점은 dots 규칙을 따른다: 점은 고정, 밝기만 변한다
- 카드·그라데이션·글래스 효과는 쓰지 않는다. 구분은 선으로
- 설명 문구는 꼭 필요한 곳(블로그 본문, 작업 설명)에만 쓴다. 상태 표시·카운트·안내 문구는 넣지 않는다

## BGM

`src/scripts/bgm.ts`에서 Web Audio로 직접 합성한다(음원 파일 없음, 122 BPM 딥하우스, 32마디 반복).
상단 `BGM` 버튼으로 켜고 끈다. 페이지를 옮겨도 끊기지 않도록 Astro `ClientRouter` + `transition:persist`를 쓴다.
그래서 페이지 스크립트는 `astro:page-load`에서 초기화하고 `astro:before-swap`에서 정리해야 한다.
킥이 칠 때 `bgm:beat` 이벤트가 나가고, 첫 화면 점들이 그 박자에 맞춰 밝아진다.

## 글 쓰기

```bash
npm run new -- "글 제목"                        # src/content/log/날짜-글-제목.md 생성
npm run new -- "글 제목" --slug my-post         # 주소를 /log/my-post 로
npm run new -- "글 제목" --work puppeteer,dots  # 관련 작업 태그
```

만들어진 파일은 `draft: true` 상태라 사이트에 안 보인다. 다 쓰면 `false`로 바꾼다.
이미지는 `public/log/`에 넣고 `![설명](/log/파일.png)`로 건다.

## 소개 사진

`public/me.jpg`(또는 png, webp)를 넣으면 소개 페이지에 흑백으로 나오고, 마우스를 올리면 컬러가 된다.

## 서버 (기록 쓰기·방명록)

기록 목록·글·방명록·홈은 요청 때 서버가 그린다(Astro node 어댑터, SQLite). 나머지 페이지는 빌드 때 HTML로 만든다.

- 글쓰기: `/admin`에서 로그인 → `/log`의 "새 글 쓰기" 또는 `/log/write`. 이미지는 끌어다 놓기·붙여넣기. `Ctrl+S` 저장
- 방명록: `/guestbook`. 관리자로 로그인하면 글마다 "숨기기"가 보인다
- 개발 서버(`npm run dev`)의 관리자 비밀번호는 `dev`
- 기존 파일 글(`src/content/log/*.md`)과 `npm run new`도 그대로 쓸 수 있다

배포(다른 서비스와 같은 홈 서버, pm2 + nginx). 커밋하고 push 한 뒤:

```bash
bash deploy/deploy.sh   # 서버에서 git pull → 빌드 → pm2 재시작 → 주요 페이지 확인
```

서버 처음 설정은 `.env.example`을 `.env`로 복사해 채우고 `pm2 start dist/server/entry.mjs --name stillim --time --node-args="--env-file=.env"`.

nginx는 `stillim.dev`를 `127.0.0.1:3280`으로 넘기면 된다. `DATA_DIR`(DB, 업로드 이미지)를 백업한다.
