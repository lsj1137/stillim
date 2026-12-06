---
title: 마이리틀 스마트팜
en: ML-Farm
summary: "\"농장의 주인이 되는 가장 가벼운 방법\". 스마트팜 수익권을 토큰 증권(STO)으로 나눠 소액으로 투자하고 거래하는 플랫폼."
problem: "스마트팜 투자는 큰돈이 들고, 소액 투자자에게는 문이 닫혀 있다."
facts: ["6인 팀 팀장","팀 내 커밋 1위","팀 최우수상"]
kind: service
status: live
repo: https://github.com/lsj1137/ml-farm
video: https://www.youtube.com/watch?v=yCeqjWOhzlw
started: 2026-01-09
updated: 2026-03-15
stack: ["Java", "Spring Batch", "PostgreSQL", "Redis", "AWS"]
cover: /shots/ml-farm.jpg
shot: desktop
tone: "#4C7A34"
order: 2
featured: true
---

## 개요

신한DS 금융 SW 아카데미 6기 팀 프로젝트. 6명 팀의 **팀장**을 맡았고, 세 도메인(프로젝트·토큰·회원/탄소) 중 프로젝트 도메인을 책임졌다. 기획·디자인부터 프론트엔드, 백엔드, CI/CD까지 걸쳐 일했고, 팀에서 커밋을 가장 많이 했다.

나는 과정 도중에 먼저 나왔고, 남은 팀원들이 끝까지 완성해 **최우수상**을 받았다.

## 화면

<div class="screens">
  <img src="/shots/ml-farm/project.jpg" alt="프로젝트 상세: 투자 정보와 토큰 거래 바로가기" />
  <img src="/shots/ml-farm/exchange.jpg" alt="토큰 거래소: 차트와 호가, 매수·매도 주문" />
  <img src="/shots/ml-farm/carbon.jpg" alt="탄소배출권 마켓" />
</div>

## 기능

- **프로젝트 생애주기 자동화**: 청약 → 마감 → 배당 → 종료를 Spring Batch와 스케줄러가 처리한다.
- **GIS 대시보드**: 카카오맵으로 전국 스마트팜 위치를 보고 청약한다.
- **토큰 거래소**: 매수·매도 주문, 체결 엔진, Redis로 맞춘 실시간 호가와 차트.
- **탄소배출권 마켓**: 기업 회원 대상, PortOne 결제.
- **관리자 백오피스**: 외부 API 장애 이력, 수동 재처리, 배치 재시작.

## 맡아서 만든 것

- **외부 API 재시도 시스템**: 실패한 호출은 별도 트랜잭션으로 DB 큐에 남기고, 스케줄러가 지수 백오프로 최대 5번 다시 시도한다. 멱등성 키로 같은 요청이 두 번 처리되지 않게 하고, 처리 중 상태로 바꿔 중복 실행을 막는다. DB에 남기는 것조차 실패하면 파일 로그로, 끝내 실패하면 Slack으로 알린다.
- **배당·종료 정산 배치**: 배당 계산이 끝나야 메일 발송으로 넘어가는 Chunk 기반 배치. 실패하면 멈춘 지점부터 다시 시작한다.
- 프로젝트 등록·조회, 청약 취소, 배당금 지급, 종료·소각. 레이아웃, 프로젝트 목록, 마이페이지, 어드민 화면.

## 인프라

AWS EC2·RDS·S3, Docker, GitHub Actions.
