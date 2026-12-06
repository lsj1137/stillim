---
title: 데덴찌
en: Dedenjji
summary: "\"데덴찌\"로 팀을 나누던 그 방식을 그대로 옮긴 팀 나누기·미니게임 웹 서비스."
problem: "모일 때마다 팀 나누기가 번거롭다."
facts: ["데덴찌 · 제비뽑기 · 가위바위보"]
url: https://dedenjji.stillim.dev
repo: https://github.com/lsj1137/dedenjji
kind: service
status: live
started: 2025-05-08
updated: 2026-11-22
stack: ["Next.js","TypeScript","Zustand","Socket.IO"]
cover: /shots/dedenjji.png
shot: mobile
tone: "#E3A21A"
order: 8
---

## 만든 이유

친구나 동료끼리 팀을 나눌 때마다 생기는 번거로움을 줄이고, 그 과정 자체를 재밌게 만들고 싶었다.

## 기능

- 데덴찌: 지역마다 다른 구호와 인원에 맞춰 팀 나누기
- 자동 팀 나누기, 제비뽑기, 가위바위보
- QR 코드로 들어오는 대기실

## 기술적으로

GitHub Actions에서 standalone 빌드 → 홈 서버(Ubuntu)로 전송 → PM2·Nginx로 배포한다.
