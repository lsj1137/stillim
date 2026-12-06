---
title: 마크다운 뷰어
en: MD Viewer
summary: "브라우저에서 연 .md 파일을 바로 읽기 좋게 그려 주는 Chrome·Edge 확장. Mermaid, KaTeX, 목차, 테마."
problem: "브라우저에서 .md 파일을 열면 플로우차트까지 제대로 보이길 바랐다."
facts: ["Chrome 웹스토어 등록 예정","8개 언어","외부 CDN 없음"]
kind: tool
status: building
repo: https://github.com/lsj1137/md-manager-extension
started: 2026-11-24
updated: 2026-11-24
stack: ["JavaScript","marked","Mermaid","KaTeX","Bun"]
featured: false
cover: /shots/md-manager.png
shot: desktop
tone: "#3C3A8F"
order: 11
---

## 기능

- Mermaid 다이어그램: 테마에 맞춰 다시 그리기, 확대·이동, SVG·PNG 저장
- 코드 하이라이트(190개 이상 언어), KaTeX 수식, 각주, front matter
- 자동 목차와 현재 위치 표시, 테마 4종, 글꼴·폭 조절, 읽던 위치 기억
- 폴더 열기: 상대 경로 이미지와 문서 간 링크가 동작하고, 저장할 때마다 다시 그린다
- 깨진 UTF-8 자동 복구, EUC-KR 지원, 한국어 단어 단위 줄바꿈
- 화면 문구 8개 언어

## 기술적으로

- 외부 CDN 없이 라이브러리를 모두 내장했고, 수집하는 데이터가 없다.
- 약 3MB인 Mermaid는 다이어그램이 있는 문서에만 넣는다.
- 웹에 있는 `.md`는 선택 권한으로 요청하고, 그때 콘텐츠 스크립트를 등록한다.
- DOMPurify로 XSS를 막고, 단위 테스트와 실제 브라우저 E2E 테스트를 둔다.
