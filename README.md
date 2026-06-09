# YOUCHI Web2

`web2`는 실제 사용자가 조작하는 형태의 정적 프론트엔드 데모입니다. API 서버 없이 브라우저 내부 Mock Repository 데이터로 동작합니다.

## 사용자 트랙

- 크리에이터: 홈, 내 채널, 가치 분석, 제안함, 마켓 등록, MY
- 파트너: 홈, 광고 매칭, 투자 검토, 채널 매매, 관심 채널, MY

파트너는 기존 광고주와 투자자를 합친 트랙입니다. 브랜드 기업, 광고 대행사, 투자사, MCN, 콘텐츠 비즈니스 운영 기업을 포함합니다.

## 주요 기능

### 크리에이터

- 본인 채널 KPI 조회
- 광고 제안 현황 조회 및 상태 필터
- CIV 기반 가치 분석
- 성장 개선 가이드 확인
- 채널 마켓 등록 화면

### 파트너

- 최근 광고 매칭 및 투자 검토 리스트 조회
- 전체, 진행중, 협의중, 완료 상태 필터
- 제품명, 광고 예산, 카테고리, 플랫폼 유형 기반 유튜버 추천
- 섹터, 구독자 규모, 성장성, 플랫폼 유형 기반 투자 검토 대상 조회
- 채널 유형, 카테고리, 구독자 규모 기반 매매 후보 조회
- 상세 모달, 관심 채널 저장, 요청 전송처럼 보이는 데모 흐름

## 제외 범위

- 실제 로그인
- 실제 결제
- YouTube API
- DB 연동
- 서버 API 호출

## 로컬 실행

```powershell
cd web2
python -m http.server 8082
```

브라우저에서 `http://127.0.0.1:8082`를 엽니다.

## GitHub Pages 배포

저장소 `https://github.com/PNWATOrigin/youchi_web2`의 루트에 `web2` 내부 파일을 올리면 됩니다.

권장 설정:

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/root`

## 파일 구조

```text
web2/
  index.html
  styles.css
  script.js
  README.md
  .nojekyll
```
