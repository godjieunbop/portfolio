# Developer Portfolio

Next.js App Router 기반 개인 개발자 포트폴리오입니다. 현재 저장소에는 기본 실행 환경만 구성되어 있으며, 화면 디자인과 포트폴리오 콘텐츠는 `PORTFOLIO_PLAN.md`와 `PROJECT_CONTEXT.md`를 기준으로 다음 단계에서 작업합니다.

## 시작하기

`.node-version`에 지정된 Node.js 버전을 사용한 뒤 의존성을 설치하고 개발 서버를 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 주요 명령

```bash
npm run dev    # 개발 서버
npm run lint   # ESLint
npm run build  # 프로덕션 빌드
```

## 구조

- `src/app/` — App Router 페이지, 레이아웃, 전역 스타일
- `PROJECT_CONTEXT.md` — 경력 및 프로젝트 정보의 기준 문서
- `PORTFOLIO_PLAN.md` — 웹사이트와 PDF 구성 계획
- `TASK_LOG.md` — 작업 기록
