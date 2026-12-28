# 2taeyoon 블로그 · 포트폴리오

Next.js 15(App Router) 사이트입니다. 블로그 글과 포트폴리오 프로젝트를 보여 줍니다.
글과 리뷰는 모두 한국어로 씁니다.

## 실행

- 개발 서버: `npm run dev` (포트 8751)
- 검사: `npm run lint`, `npm run build` (빌드가 타입 검사와 정적 페이지 생성까지 함께 확인합니다)

## 블로그 글 구조

- 카테고리: `ai`, `frontend`, `backend`
  - `design`은 숨겨 두었습니다. 화면은 `src/app/blog/_design`, 데이터는 `designData.json`에 파일만 보존하며 사이트에서 읽지 않습니다.
- 글 본문: `public/images/blog/<카테고리>/<번호>/<번호>.md`
  - 대표 이미지: 같은 폴더의 `main_image.webp` (200KB 이하)
  - 본문 이미지: 같은 폴더에 두고 `<img src="/images/blog/<카테고리>/<번호>/<파일>"/>`로 넣습니다.
  - 제목은 `## 🦮`, 소제목은 `### 🦄`로 씁니다.
- 글 카드: `src/data/blog/<카테고리>Data.json`의 `cards` 맨 위에 새 글을 넣습니다(최신이 위).
  - `mdFile`, `image`, `sortDate`, `title`, `subTitle`, `hashs`
  - 글 주소는 `title`에서 만들어집니다(`src/lib/blog/slug.ts`). 제목을 바꾸면 주소도 바뀝니다.
  - 날짜가 같은 카드는 JSON 순서대로 나옵니다.

## 포트폴리오

- 프로젝트 목록: `src/data/portfolio/projectsData.json` (필드 정의는 `src/data/portfolio/projects.ts`의 `Project`)
  - `id`·`slug`는 프로젝트마다 달라야 합니다. 상세 주소는 `/projects/<slug>`입니다.
  - `context`는 `ProjectContext` 값 중 하나, `contribution`은 0~100입니다.
  - `skills`는 `src/data/portfolio/skills.ts`의 `skillBadges` 키만 씁니다. 그 밖의 이름은 `libraries`에 적습니다.
  - `links[].type`은 `site`·`github`·`other` 중 하나입니다.
- 프로젝트 상세 글·이미지: `public/images/portfolio/projects/<번호>/<번호>.md`와 같은 폴더의 이미지
  - 대표 이미지는 `main_image.webp`입니다.
- 화면 컴포넌트: `src/components/portfolio/`

## 지킬 것

- SVG에서 `class`가 붙은 요소의 색은 `stroke=`·`fill=` 속성이 아니라 `style="..."`로 줍니다. 속성으로 주면 `<style>`의 클래스 규칙에 덮여 보이지 않습니다.
- 토큰·비밀번호·남의 개인정보를 커밋하지 않습니다.
- 효과(useEffect) 안에서 setState를 바로 부르지 않습니다.
- 브랜치: 작업은 `dev`에서 하고 `dev → main` PR로 올립니다. 머지는 클로드 리뷰 워크플로가 합니다. 머지 뒤 dev는 main과 같은 커밋으로 맞춰집니다. `.github/workflows`를 고친 PR만은 클로드가 건너뛰므로 사람이 머지합니다.
- `.github/`와 이 파일(`CLAUDE.md`)은 사람이 바꿉니다.
- 리뷰·머지 봇 모델은 `claude-haiku-5-5`이고, 머지 커밋 작성자는 `claude[bot]`입니다.
