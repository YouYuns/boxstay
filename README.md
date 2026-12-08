# BoxStay (박스스테이) 프로토타입

가정의 빈 공간(팬트리, 드레스룸, 베란다, 창고 등)을 **규격 박스(S/M/L)** 단위로 안전하게 공유·대여하는 에어비앤비 스타일 보관 플랫폼 프로토타입입니다.

기존 `fse-platform-api` / `fse-platform-react`의 익숙한 코드 구조(`BaseController` / `ResponseService` / `ApiEnvelope` / `apiClient` / Zustand / Vite + SCSS)를 그대로 따르되, 프로토타입에 불필요한 엔터프라이즈 기능(Kendo UI, Tableau, MyBatis, Redis 등)은 모두 걷어내고 경량화했습니다.

## 프로젝트 구조

```text
boxstay/
├── boxstay-api/                  # Spring Boot 3.4 (Java 17, JPA, JWT, S3/Local Storage)
├── boxstay-react/                # React 19 + Vite + TypeScript + Zustand + SCSS
├── .github/workflows/deploy.yml  # GitHub Actions (빌드 검증 + AWS EC2 자동 배포)
├── docker-compose.yml            # Nginx(React) + Spring Boot 컨테이너 실행
├── .env.example                  # AWS EC2 환경변수 템플릿 (H2/RDS, Local/S3 전환)
└── AWS_GITHUB_ACTIONS_GUIDE.md   # AWS EC2 + GitHub Actions 처음 세팅 가이드
```

## 로컬 실행 방법

### 1) 백엔드 실행 (포트 `8091`)
```powershell
cd boxstay-api
.\gradlew.bat bootRun
```
- 별도 DB 설치 없이 내장 H2 파일 DB(`./data/boxstaydb`)로 즉시 실행됩니다.
- 최초 실행 시 시연용 더미 데이터(공간 8개, 게스트/호스트 계정, 샘플 예약 2건)가 자동 등록됩니다.
- Swagger API 문서: `http://localhost:8091/swagger-ui/index.html`

### 2) 프론트엔드 실행 (포트 `8080`)
```powershell
cd boxstay-react
npm install
npm run dev
```
- 브라우저에서 `http://localhost:8080` 접속

## 시연용 1초 체험 계정

로그인 모달에서 버튼 한 번으로 로그인하거나 아래 계정으로 로그인할 수 있습니다:
- **게스트 체험:** `guest@boxstay.kr` / `1234` (예약 신청 및 내 보관 예약 확인)
- **호스트 체험:** `host@boxstay.kr` / `1234` (공간 등록 및 들어온 예약 승인/거절)

## AWS + GitHub Actions 배포

자세한 단계별 설정 방법은 [AWS_GITHUB_ACTIONS_GUIDE.md](./AWS_GITHUB_ACTIONS_GUIDE.md)를 참고하세요.
