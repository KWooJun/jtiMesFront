# JTI MES

### 기술 스택

**Next JS**
**TypeScript**
**Tailwind CSS**
**Tanstack Table1**
**SWR**
**prisma**

# 실행방법

### 1. 의존성 설치

```
npm install
```

### 2. DB 접속

```
npx prisma
```

```
npx prisma db pull
```

### 3. 개발 서버 실행

```
npm run dev
```

### prisma 재생성

```
npx prisma generate
```

### 그 외(선택사항) DB 데이터 확인

```
npx prisma studio
```

## MUST READ - App Router 폴더 구조

현재 app 라우터 사용중. app 안에 폴더구조가 라우터가 됨.

- `(folderName)` - Route Group (라우트 그룹)

  - URL 경로에 영향을 주지 않고 관련 라우트들을 그룹화
  - 예시: `app/(main)/dashboard` → 실제 URL은 `/dashboard`

- `_folderName` - Private Folder (프라이빗 폴더)

  - 라우팅 시스템에서 완전히 무시되는 폴더
  - 예시: `app/(main)/customer/_components` → `/customer/_components` 라우트 생성 안됨

- `@folderName` - Parallel Routes (병렬 라우트)

  - 동일한 레이아웃 내에서 하나 이상의 페이지를 동시에 렌더링
  - 예시: `app/(main)/customer/@modal` → modal slot 생성
  - 용도: 모달, 사이드바, 대시보드 위젯 등 복잡한 UI 구성
  - 참고: `default.tsx` 파일로 fallback UI 정의 가능

- `(.)`와 `(..)`- Intercepting Routes (라우트 가로채기)
  - `(.)` - 같은 레벨의 세그먼트 가로채기
  - `(..)` - 한 단계 상위 세그먼트 가로채기
  - `(..)(..)` - 두 단계 상위 세그먼트 가로채기
  - `(...)` - 루트 app 디렉토리부터 가로채기
  - 예시: `app/(main)/customer/@modal/(.)edit/[id]/page.tsx` → `/customer/edit/123` 접근 시 모달로 표시
  - 용도: 모달 다이얼로그, 갤러리 오버레이 등 컨텍스트 유지하며 라우트 변경

## API Routes

API는 `app/api` 디렉토리에 위치

- Next.js App Router의 Route Handler를 사용
- 예시: `app/api/master-data/customer/route.ts` → API 엔드포인트: `/api/master-data/customer`
- HTTP 메서드별 함수 export (GET, POST, PUT, DELETE 등)

