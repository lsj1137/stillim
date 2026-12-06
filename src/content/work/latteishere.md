---
title: 라떼는여기야
en: Latte Is Here
summary: "회원이 직접 남긴 평가만으로 매기는 전국 카페 순위. 광고와 외부 리뷰는 반영하지 않는다."
problem: "카페 순위에 광고와 출처 모를 리뷰가 섞여 있다."
facts: ["전국 카페 약 11만 곳","조작 방지 점수"]
repo: https://github.com/lsj1137/latte-here
kind: service
status: live
url: https://latteishere.stillim.dev
started: 2026-11-29
updated: 2026-12-06
stack: ["Node.js","Leaflet","OpenStreetMap"]
cover: /shots/latteishere.png
shot: desktop
tone: "#8C5A3C"
order: 5
---

## 기능

- 지도에서 보이는 범위로 카페 검색
- 커피, 디저트, 공간, 서비스, 가성비, 청결도 6개 항목 평가
- 평가자 등급 5단계(방문객 → 단골 → 탐방가 → 감별사 → 명인)
- 카페 150m 안에서만 할 수 있는 실시간 혼잡도·웨이팅 제보
- 카카오·네이버 로그인, 신고와 제재를 다루는 관리 화면

## 점수 알고리즘

리뷰 하나의 무게는 평가자 등급, 휴면 여부, 최신성(반감기 1년)으로 정한다. 후하게 주는 사람과 짜게 주는 사람을 보정하고 베이지안 평균을 낸다.

조작도 막는다. 한 사람의 몫은 20%까지, 새 평가는 25%까지만 반영하고, 짜고 몰아주는 패턴이 보이면 그 평가를 검토 대기로 뺀다.

## 기술적으로

- 외부 패키지 없이 Node 22 내장 기능만으로 만든 서버. 저장소와 지도는 어댑터로 갈아 끼울 수 있다.
- 소상공인 상가정보 기준 전국 카페 약 11만 곳.
