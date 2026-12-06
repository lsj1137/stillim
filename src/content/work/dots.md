---
title: dots
en: dots
summary: "고정된 점 격자 하나가 파도, 비, 불빛, 시간, 음악으로 천천히 변하는 앰비언트 웹 작품. 이 사이트 첫 화면의 원본."
problem: "쓸모보다 아름다움이 먼저인 것을 하나 만들어 보고 싶었다."
facts: ["모드 7개","의존성 0개"]
url: https://dots.stillim.dev
repo: https://github.com/lsj1137/dots
kind: lab
status: live
started: 2026-07-19
updated: 2026-07-26
stack: ["Vanilla JS","Canvas 2D","Web Audio"]
cover: /shots/dots.png
shot: desktop
tone: "#161512"
order: 9
---

## 규칙

모든 장면이 하나의 디스플레이에서 나오는 것처럼. 점의 위치는 고정이고 바뀌는 건 밝기 하나뿐이다. 움직임은 밝기가 이웃 점으로 옮겨 가는 착시로 만든다.

## 모드

Waves, Rain, Ember, Leaf, Clock, Audio, Map(실제 해안선 위로 96초마다 낮과 밤이 지나간다). 첫 화면에서는 손전등처럼 비추면 숨은 모드 이름이 드러난다.

## 원칙

- 색은 두 곳만 예외로 쓴다. 시계의 시침과 메뉴 점.
- 랜덤 대신 연속 노이즈, 모든 변화는 보간. "클릭을 100번 해도 화면은 아름다워야 한다."
- 의존성 0개, 빌드 없음.
