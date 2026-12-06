---
title: 퍼피티어
en: Puppeteer
summary: "여러 프로젝트의 Claude Code·Codex 세션을 한 화면에서 돌리고, 권한과 결과를 직접 통제하는 데스크톱 앱."
problem: "프로젝트마다 터미널을 띄우면, 어디서 뭐가 도는지와 승인 요청을 놓친다."
facts: ["v0.7.5 릴리스","Claude Code · Codex","Windows · WSL · macOS"]
repo: https://github.com/lsj1137/puppeteer
kind: tool
status: local
started: 2026-07-30
updated: 2026-12-04
stack: ["Electron","React","TypeScript","node:sqlite","node-pty"]
cover: /shots/puppeteer.png
shot: desktop
tone: "#16171B"
order: 1
featured: true
---

## 문제

프로젝트가 여러 개면 터미널도 여러 개가 된다. 어느 창에서 뭐가 도는지 기억해야 하고, 승인 요청은 스크롤에 묻히고, 지난 지시를 찾으려면 기록을 뒤져야 하고, 코드 블록은 대화에 섞여 흘러간다.

## 해결

- **한 화면에서 세션 관리**: Claude Code와 Codex를 Windows·WSL·POSIX 환경에서 자동으로 찾아 실행한다. Ollama가 켜져 있으면 로컬 모델도 쓸 수 있다.
- **권한 가로채기**: 도구 실행 전에 끼어들어 허용·이번만·거부를 고른다. 거부 사유를 에이전트에게 돌려줘서 세션이 끊기지 않는다.
- **Artifact 패널**: 새 파일은 코드로, 수정은 diff로, 긴 출력은 로그로 대화와 분리해 보여 준다.
- **에이전트 라이브러리와 Skills**: 지시에 맞는 에이전트를 골라 제안한다. 자동으로 실행하지는 않는다.
- 여러 세션이 같은 파일을 고칠 때 경고, Git 스냅샷 diff, 사용량·비용 표시.

## 기술적으로

- WSL2는 NAT라서 승인 요청과 응답을 파일로 주고받는다.
- 네이티브 모듈 빌드가 막혀 Node 내장 `node:sqlite`로 우회했다. 코드 하이라이터의 WASM이 CSP에 막혀 JS 정규식 엔진으로 바꿨다.
- 원칙은 "조용한 폴백을 만들지 않는다". 테스트는 단위·스모크·가짜 CLI를 쓰는 E2E로 나눴다.
- v0.1.0부터 v0.7.5까지 릴리스.
