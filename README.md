# 포트폴리오 (Vue 3 + Vite)

백엔드 · AI 개발자 포트폴리오 사이트입니다. `master` 브랜치에 push하면 GitHub Actions가 빌드해서 GitHub Pages에 배포합니다.

## 내용 수정

모든 문구와 프로젝트 정보는 `src/data/profile.js` 한 파일에 있습니다. `TODO` 표시된 값(이름, 이메일, 저장소 주소 등)을 채워 주세요.

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성
```

## 배포 설정 (최초 1회)

저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿔 주세요.
