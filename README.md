# AI Chat Frontend

React + Next.js 기반 AI 채팅 프론트엔드

## 기술 스택

- **Next.js 16** - React 프레임워크
- **TypeScript** - 타입 안정성
- **TailwindCSS 4** - 스타일링
- **TanStack Query (React Query v5)** - 서버 상태 관리
- **Axios** - HTTP 클라이언트
- **Zustand** - 클라이언트 상태 관리

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일 생성:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3001](http://localhost:3001) 접속

## 프로젝트 구조

```
llm-chat-front/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 페이지
│   ├── layout.tsx         # 레이아웃
│   └── globals.css        # 전역 스타일
├── components/
│   └── chat-interface.tsx # 채팅 UI 컴포넌트
├── lib/
│   ├── api.ts             # Axios 인스턴스
│   └── providers.tsx      # React Query Provider
└── types/
    └── chat.ts            # TypeScript 타입
```

## 백엔드 연동

이 프론트엔드는 NestJS 백엔드(`llm-chat-nest`)와 연동됩니다:
- 백엔드를 먼저 실행해야 합니다 (`npm run start:dev`)
- API 엔드포인트: `POST /openai/chat`

## 빌드

```bash
npm run build
npm run start
```
