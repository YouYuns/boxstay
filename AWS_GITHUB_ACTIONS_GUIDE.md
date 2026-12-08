# BoxStay AWS EC2 + GitHub Actions 자동 배포 가이드

이 문서는 **GitHub Actions를 처음 써보는 분**도 그대로 따라 하면 `git push origin main` 한 번으로 AWS EC2 서버에 박스스테이(Spring Boot + React)가 자동 배포되도록 정리한 가이드입니다.

---

## 전체 동작 구조

```text
내 PC에서 git push origin main
        │
        ▼
[GitHub Actions] (.github/workflows/deploy.yml)
  1) verify: Spring Boot & React 빌드 검증
  2) deploy: AWS EC2에 SSH 접속 → git pull → docker compose up -d --build
        │
        ▼
[AWS EC2 서버]
  - boxstay-web (Nginx, 포트 80): React 화면 서빙 + /api, /uploads 프록시
  - boxstay-api (Spring Boot, 포트 8091): REST API + 파일 업로드
```

---

## 1단계: AWS EC2 인스턴스 생성

1. AWS 콘솔 → **EC2** → **인스턴스 시작** (리전: **서울 `ap-northeast-2`**)
2. **OS 이미지:** `Ubuntu Server 24.04 LTS`
3. **인스턴스 유형:** `t3.small` (RAM 2GB 권장)
   - 무료 프리티어 `t3.micro`(1GB)를 쓰실 경우 아래 2단계의 **Swap 메모리 2GB 설정**을 반드시 실행하세요.
4. **키 페어:** 새로 생성 후 `.pem` 파일 다운로드 (잘 보관하세요!)
5. **보안 그룹(방화벽) 인바운드 규칙:**
   - `SSH (22)` — 내 IP (GitHub Actions 사용 시 `0.0.0.0/0` 허용)
   - `HTTP (80)` — `0.0.0.0/0`
   - `HTTPS (443)` — `0.0.0.0/0` (추후 도메인 연결 시)
6. **스토리지:** 20GB~30GB (Docker 빌드 여유 공간 확보)

---

## 2단계: EC2 최초 1회 세팅 (SSH 접속 후 복사/붙여넣기)

터미널(PowerShell)에서 EC2 접속:
```bash
ssh -i "다운받은키.pem" ubuntu@<EC2-퍼블릭-IP>
```

### ① (t3.micro 1GB 사용자만 필수) Swap 메모리 2GB 추가
```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### ② Docker & Docker Compose 설치
```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl git
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker ubuntu
# 그룹 적용을 위해 로그아웃 후 다시 SSH 접속하세요!
exit
```

다시 SSH 접속한 뒤 확인:
```bash
docker compose version
```

### ③ GitHub 저장소 클론 및 `.env` 생성
*(먼저 내 PC의 `boxstay` 폴더를 본인 GitHub 저장소에 push해 두세요)*
```bash
cd ~
git clone https://github.com/<내아이디>/<저장소이름>.git boxstay
cd ~/boxstay
cp .env.example .env
nano .env   # JWT_SECRET 등 필요한 값 수정 후 Ctrl+O, Enter, Ctrl+X
```

> **Private 저장소라면?** GitHub Settings → Developer settings → Personal access tokens (Fine-grained)에서 읽기 전용 토큰을 발급받아 `git clone https://<토큰>@github.com/<아이디>/<저장소>.git boxstay`로 클론하면 EC2에서 `git pull`이 비밀번호 없이 자동 실행됩니다.

### ④ 최초 1회 수동 실행 테스트
```bash
docker compose up -d --build
docker compose ps
```
브라우저에서 `http://<EC2-퍼블릭-IP>` 로 접속해서 박스스테이 화면이 뜨면 성공입니다!

---

## 3단계: GitHub Actions Secrets 등록

GitHub 저장소 페이지 → **Settings** → **Secrets and variables** → **Actions** → **New repository secret** 에서 아래 **3개**를 추가합니다.

| Secret 이름 | 넣을 값 |
| --- | --- |
| `EC2_HOST` | EC2 퍼블릭 IP (예: `3.35.123.45`) |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | 1단계에서 다운받은 `.pem` 파일의 **전체 내용** (`-----BEGIN RSA PRIVATE KEY-----` 부터 `-----END...` 까지 통째로 복사) |

---

## 4단계: 자동 배포 테스트

이제 내 PC에서 코드를 조금 수정한 뒤 `main` 브랜치로 push 해보세요:
```bash
git add .
git commit -m "test: auto deploy"
git push origin main
```
1. GitHub 저장소 상단 **Actions** 탭을 열면 `Build & Deploy BoxStay to AWS EC2` 워크플로우가 자동 실행됩니다.
2. `verify` (Spring Boot + React 빌드 체크) → `deploy` (EC2 자동 반영) 순으로 초록 체크가 뜨면 완료!

---

## 5단계: (선택) 나중에 실서비스용 AWS RDS + S3로 전환하기

코드 수정 없이 EC2의 `~/boxstay/.env` 파일만 아래처럼 수정하고 `docker compose up -d`만 실행하면 됩니다.

```env
SPRING_PROFILES_ACTIVE=prd
DB_URL=jdbc:postgresql://<RDS-엔드포인트>:5432/boxstay
DB_USERNAME=postgres
DB_PASSWORD=<RDS-비밀번호>

STORAGE_TYPE=s3
AWS_S3_BUCKET=<버킷이름>
AWS_REGION=ap-northeast-2
AWS_ACCESS_KEY_ID=<IAM-액세스키>
AWS_SECRET_ACCESS_KEY=<IAM-시크릿키>
```
