---
title: 스마트 믹스 플레이어
en: Smart Mix Player
summary: "턴테이블 없는 하모닉 믹스. 로컬 음원의 BPM·키·비트를 분석해 다음 곡을 고르고 마디에 맞춰 이어 준다."
problem: "디제잉을 해 보고 싶은데, 장비나 기술 없이 쉽게 하고 싶었다."
facts: ["BPM 오차 0.01 이하","3.3분 곡 5~6초 렌더"]
repo: https://github.com/lsj1137/smart-mixer
kind: tool
status: live
url: https://mix.stillim.dev
started: 2026-10-27
updated: 2026-12-06
stack: ["Python","librosa","FastAPI","Rubber Band","Web Audio"]
cover: /shots/smart-mix-player.png
shot: desktop
tone: "#2E4A8C"
order: 7
---

## 기능

- BPM, 키, 비트 그리드, 다운비트 분석
- 다음 곡 추천: 키 40%, BPM 35%, 장르 15%, 에너지 10%. 카멜롯 휠 기준
- 피치를 지킨 채 템포를 맞추고 4·8·16마디 단위로 크로스페이드
- Auto Mix, 전환 이펙트, 폰·태블릿 LAN 접속

## 기술적으로

- librosa가 124 BPM을 122.5로 읽는 양자화 문제를 온셋 주기로 다시 추정해 보정했다. 합성 음원 기준 BPM 오차 0.01 이하, 위상 오차 10ms 이내.
- 타임스트레치는 Rubber Band R3를 조각 단위로 병렬 처리한다. 3.3분 곡을 5~6초에 렌더링하고, 지속음 출렁임은 WSOLA(약 0dB)보다 훨씬 작다(-16~-18dB).
- 전환할 때 180Hz 아래 베이스만 먼저 바꿔서 두 곡의 저음이 겹치지 않게 한다.
- 최근 12시간 안에 들은 곡은 추천 뒤로 미룬다.
