# 경쟁사 상세페이지 분석 대시보드

내 광고주와 경쟁사 상품 URL을 넣고 **분석 시작**을 누르면, GitHub Actions가 각 페이지를 열어 분석하고 결과를 대시보드에 반영합니다.

## 파일
- `index.html` — 대시보드 화면 (URL 등록·분석 시작 포함)
- `data.js` — 분석 결과 (자동 생성, 직접 수정 X)
- `targets.json` — 분석 대상 URL (분석 시작 시 자동 저장)
- `analyzer/analyze.py` — 수집·분석 스크립트 (Playwright + Claude)
- `analyzer/catalog.json` — 점수 항목, 탐지할 추적툴·플랫폼 패턴
- `.github/workflows/analyze.yml` — 분석 실행 워크플로

## 처음 한 번 설정
1. Settings → Pages → main / (root)
2. Settings → Secrets and variables → Actions → `ANTHROPIC_API_KEY` 등록 (없으면 호스팅·추적툴·SEO만 분석)
3. 대시보드 URL 등록 탭 → GitHub 연결 설정에 Fine-grained 토큰 저장 (이 저장소, Contents·Actions Read and write)
