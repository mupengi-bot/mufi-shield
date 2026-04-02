# MUFI Shield — AI Agent Security Monitoring Platform

## 컨셉
AI 에이전트가 조직 내에서 수행하는 모든 액션을 추적·감사·통제하는 보안 플랫폼.
"AI 직원을 깔아드립니다" (무펭이즘) + "그 직원이 뭘 하는지 감시합니다" (Shield)

## 핵심 기능

### 1. Agent Execution Tracing
- 에이전트별 액션 타임라인 (tool call, API 호출, 파일 접근)
- 세션 단위 실행 경로 시각화
- 크로스 시스템 체인 추적 (Discord → DB → 외부 API)

### 2. Risk Detection
- PII 접근 탐지 (이름, 전화번호, 이메일, 주민번호 등)
- 비정상 행동 패턴 (대량 삭제, 비인가 채널 메시지, 권한 밖 접근)
- 위험도 등급: low / medium / high / critical
- 실시간 알림 (Discord webhook, 이메일)

### 3. Audit Trail
- 모든 에이전트 액션 로그 (identity, tool, timestamp, input/output)
- 검색·필터·내보내기
- 컴플라이언스 리포트 자동 생성

### 4. Policy Engine
- 에이전트별 허용/차단 액션 정의
- 민감 데이터 접근 정책 (마스킹, 차단, 승인 필요)
- 시간대별 제한 (근무시간 외 차단 등)

### 5. Dashboard
- 전체 에이전트 상태 한눈에
- 위험 이벤트 타임라인
- 에이전트별 신뢰도 스코어
- 일/주/월 리포트

## 기술 스택
- Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Supabase (DB + Auth + Realtime)
- recharts (차트)
- 다크모드 기본 (보안 도구답게)
- 한국어 + 영어 지원

## 페이지 구조
1. `/` — 랜딩 페이지 (제품 소개)
2. `/dashboard` — 메인 대시보드
3. `/dashboard/agents` — 에이전트 목록 & 상세
4. `/dashboard/events` — 이벤트 타임라인
5. `/dashboard/policies` — 정책 관리
6. `/dashboard/reports` — 리포트

## 디자인 방향
- 다크 사이버 보안 느낌 (검정 #0a0a0f 베이스)
- 액센트: 사이버 그린 #00ff88 + 레드 #ff3b30 (위험)
- 모노스페이스 + 산세리프 혼합
- 터미널 느낌의 UI 요소
- Pinta보다 실제로 동작하는 대시보드 보여주기
