---
title: 피드한줌
en: Feedhanjum
summary: "피드백 주고받기를 어려워하는 대학생 팀이 건설적인 피드백을 쓰고 나누도록 돕는 PWA."
problem: "팀 프로젝트에서 피드백을 주고받는 일은 어렵고 어색하다."
facts: ["우수 소프티어상","PWA · 웹 푸시"]
kind: service
status: archived
repo: https://github.com/lsj1137/Team5-EQUUS-N
started: 2025-01-24
updated: 2025-02-28
stack: ["React", "TanStack Query", "Tailwind", "PWA", "Spring Boot"]
featured: false
cover: /shots/feedhanjum.jpg
shot: mobile
tone: "#9DC43C"
order: 4
---

## 개요

현대자동차그룹 소프티어 부트캠프 5기 최종 프로젝트. 5조 EQUUS N, 백엔드 2명·프론트엔드 2명에 기획자와 디자이너가 함께했다. **우수 소프티어상**을 받았다.

## 화면

<div class="phones">
  <img src="/shots/feedhanjum/main.jpg" alt="메인: 새 피드백 알림과 다음 일정" />
  <img src="/shots/feedhanjum/received.jpg" alt="받은 피드백" />
  <img src="/shots/feedhanjum/report.jpg" alt="피드백 리포트" />
  <img src="/shots/feedhanjum/calendar.jpg" alt="일정" />
</div>

## 기능

피드백 요청·보내기(AI로 다듬기), 일정 관리, 피드백 리포트, 회고, 팀 스페이스, 선호하는 피드백 방식 설정, 웹 푸시 알림.

## 맡은 부분 (프론트엔드)

- 회원가입·로그인, 비밀번호 초기화
- 일정, 팀 스페이스 만들기·관리
- 받은·보낸 피드백 조회, 회고 조회
- **PWA와 웹 푸시**

## 푸시 알림을 붙이며

피드백은 자주 다시 들어와야 의미가 있어서 푸시 알림이 필요했고, 그래서 PWA로 만들었다.

- 배포하고 나니 푸시가 오지 않았다. VitePWA가 자동으로 만든 서비스 워커가 직접 쓴 서비스 워커를 덮어쓰고 있었다. injectManifest 방식으로 바꿔 해결했다.
- iOS Safari는 홈 화면에 설치하고 사용자가 직접 권한을 허락해야 푸시를 받는다. 그래서 알림 컴포넌트를 훅으로 바꿔, 필요한 순간에 권한을 요청하게 했다.
