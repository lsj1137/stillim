---
title: 미니마인드
en: Mini Mind
summary: "설치 없이 브라우저에서 바로 쓰는 가벼운 마인드맵. 외부 라이브러리 없이 직접 구현했다."
problem: "기획 단계에서 머릿속 생각을 빠르게 마인드맵으로 펼치고 싶었다."
facts: ["라이브러리 없이 직접 구현"]
kind: tool
status: live
url: https://lsj1137.github.io/minimind/
repo: https://github.com/lsj1137/minimind
started: 2025-12-17
updated: 2025-12-18
stack: ["React","TypeScript","Vite"]
featured: false
cover: /shots/minimind.png
shot: desktop
tone: "#C7577A"
order: 10
---

## 기능

- 클릭으로 노드 추가, 드래그로 배치, 더블클릭으로 편집
- <kbd>Shift</kbd> + 드래그로 노드 연결
- 중심 노드에서 어느 방향에 있는지에 따라 색이 자동으로 정해진다
- 브라우저 자동 저장, JSON 내보내기·불러오기

## 기술적으로

마인드맵 라이브러리 없이 React만으로 만들었다. 노드·연결·드래그 로직은 훅 하나에 모았다.

## 단축키

<kbd>C</kbd> 노드 추가 · <kbd>Ctrl</kbd>+<kbd>S</kbd> 저장 · <kbd>Ctrl</kbd>+<kbd>E</kbd> 내보내기 · <kbd>Ctrl</kbd>+<kbd>I</kbd> 불러오기
