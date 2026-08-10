# kschae — Developer Portfolio

`kschae`의 공개 GitHub 프로젝트를 바탕으로 만든 미니멀·모던·터미널 무드의 개발자 포트폴리오입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 빌드는 아래 명령으로 확인할 수 있습니다.

```bash
npm run build
npm run preview
```

## GitHub Pages 배포

1. 이 폴더를 GitHub 저장소의 `main` 브랜치에 푸시합니다.
2. 저장소의 **Settings → Pages**에서 Source를 **GitHub Actions**로 선택합니다.
3. `.github/workflows/deploy.yml` 워크플로가 빌드와 배포를 자동으로 진행합니다.

Vite의 `base`가 상대 경로(`./`)로 설정되어 있어 사용자 페이지와 프로젝트 페이지 양쪽에서 사용할 수 있습니다.

## 콘텐츠 수정

- 프로젝트와 기술: `src/data.ts`
- 본문과 링크: `src/App.tsx`
- 컬러와 레이아웃: `src/styles.css`

## 기술 스택

- React 19
- TypeScript
- Vite
- Lucide icons
- GitHub Actions / GitHub Pages
