# vanillawork 개발 문서 (MVP+확장)

> 프론트엔드: **Nuxt 3** (Pinia, VueUse) + **shadcn-vue**  
> 백엔드: **NestJS** (Node.js)  
> DB: **PostgreSQL**  
> 인프라: **Docker / docker-compose** (monorepo: `/frontend`, `/backend`, `/db`)

---

## 0. 문서 목적
이 문서는 **vanillawork**(근태/연차/추가근무 관리 서비스)를 **Codex/Claude Code로 바로 구현**할 수 있도록, **요구사항, 도메인 규칙, 데이터 모델, API 명세, 배치(Job), 권한(RBAC), 배포/인프라(도커)**까지 개발 친화적으로 정리한다.

---

## 1. 서비스 개요

### 1.1 핵심 기능
- Google OAuth로 회원가입/로그인
- 회사(그룹) 생성 및 멤버십(입사 신청/관리자 초대)
- 근태(일 단위) 자동 생성/기록 및 열람
- 연차/휴가 정책(법정 기본 + 회사 커스텀)
- 연차 신청/승인(워크플로우) 및 캘린더 대시보드
- 관리자 연차 조정/부여(개인/부서/회사)
- 자동 부여/초기화(근속/월 개근/연초 등 회사 설정)
- 추가근무 신청/승인
- **연차 사용 불가 일정(블랙아웃) 등록 → 신청 차단/경고**
- 감사 로그(누가/언제/무엇을)

### 1.2 용어
- **회사(Company)**: 그룹(테넌트)
- **멤버십(Membership)**: 회사-사용자 소속/역할/상태
- **근태(AttendanceDaily)**: 일별 근무 기록
- **휴가 타입(LeaveType)**: 연차/병가/경조 등
- **원장(LeaveLedger)**: 부여/사용/조정/소멸 내역(잔여는 합산으로 계산)
- **블랙아웃(LeaveBlackoutRule)**: 연차 신청 금지/제한 기간
- **공용 캘린더(Event Summary)**: 회사 전체가 보는 “요약 일정” 피드

---

## 2. 사용자/권한(RBAC)

### 2.1 역할
- **PLATFORM_ADMIN**: vanillawork 전체 관리자(법정 기준 강제 일괄 적용)
- **OWNER**: 회사 생성자(대표). 회사 내 최상위 권한
- **ADMIN**: HR/관리자. 회사 전체 조회 및 승인, 정책 일부 변경
- **MANAGER**: 팀장. 팀 단위 승인/조회(옵션)
- **EMPLOYEE**: 본인 신청/열람

### 2.2 접근 규칙(요약)
- EMPLOYEE는 타인의 **상세(원장/사유/첨부/근태 상세)**를 볼 수 없음
- MANAGER는 자기 범위(팀/지정 조직)만 상세 열람/승인 가능
- ADMIN/OWNER는 회사 전체 상세 열람/승인 가능
- **회사 공용 캘린더는 전체 구성원에게 “요약 일정”만 공개**(민감정보 제외)

---

## 3. 주요 유저 플로우 / 4. 도메인 규칙 / 5. 데이터 모델 / 6. API / 7. 블랙아웃
본 문서의 기능/규칙/스키마/API는 이전 버전과 동일하며, 인프라만 NestJS+PostgreSQL+Docker로 변경한다.

---

## 8. 배치(Job) 설계
- NestJS 스케줄러(@nestjs/schedule) 또는 BullMQ/Agenda 등으로 구현
- 운영 환경에서 Cron은 컨테이너 내부 스케줄러 + 단일 인스턴스 락(예: pg_advisory_lock) 권장

---

## 9. 레포 구조(도커 기반 모노레포)

```
vanillawork/
  docker-compose.yml
  .env.example
  README.md
  vanillawork_spec.md
  frontend/
    Dockerfile
    ...
  backend/
    Dockerfile
    ...
  db/
    init/
      001_init.sql
```

---

## 10. docker-compose (개발환경 기준)
- frontend: Nuxt dev server (3000)
- backend: Nest dev server (4000)
- db: Postgres (5432)

---

