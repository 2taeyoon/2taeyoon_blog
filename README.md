# 2taeyoon’s Portfolio & Blog

프론트엔드 개발자 이태윤의 포트폴리오와 기술 블로그입니다.
작업한 프로젝트를 소개하고, 공부하고 만들면서 배운 내용을 기록합니다.

**[www.2taeyoon.com](https://www.2taeyoon.com)** · [블로그](https://www.2taeyoon.com/blog) · [프로젝트](https://www.2taeyoon.com/projects)

[![2taeyoon](public/favicon/portfolio/main_meta_image.webp)](https://www.2taeyoon.com)

## 주요 기능

### 포트폴리오

- 마우스에 반응하는 3D 메인 화면과 스크롤에 따른 화면 전환
- 프로젝트 목록과 상세 페이지 (`/projects/<slug>`)
- 프로젝트별 역할, 기여도, 사용 기술, 스크린샷 소개

### 블로그

- Frontend, Backend, AI 카테고리
- 제목, 소개 문구, 해시태그 검색과 페이지 나누기
- 마크다운 본문, 코드 강조, 스크롤을 따라가는 목차
- 이전 글과 다음 글 이동
- 글과 프로젝트 데이터로 자동 생성되는 `sitemap.xml`

## 기술 스택

| 분류 | 사용 기술 |
| --- | --- |
| 프레임워크 | Next.js 15 (App Router), React 19, TypeScript |
| 3D · 애니메이션 | Three.js, React Three Fiber, GSAP |
| 상태 관리 | Zustand |
| 콘텐츠 | react-markdown, remark-gfm, rehype-highlight |
| 스타일 | CSS |
| 배포 · 측정 | Vercel, Vercel Analytics, Speed Insights |

## 실행 방법

Node.js 22를 기준으로 합니다.

```bash
git clone https://github.com/2taeyoon/2taeyoon_blog.git
cd 2taeyoon_blog
npm install
npm run dev
```

브라우저에서 <http://localhost:8751>을 엽니다.

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 (포트 8751) |
| `npm run lint` | 코드 검사 |
| `npm run build` | 타입 검사와 배포용 빌드 |
| `npm run start` | 빌드한 결과 실행 |

## 폴더 구조

```text
src/
├─ app/          페이지와 sitemap
├─ components/   화면 컴포넌트 (blog, portfolio)
├─ data/         글 카드와 프로젝트 데이터 (JSON)
├─ lib/          주소 생성, 목차, 3D 장면 등 공통 로직
├─ stores/       Zustand 상태
├─ styles/       CSS
└─ types/        타입 정의

public/images/
├─ blog/<카테고리>/<번호>/              블로그 글(.md)과 이미지
└─ portfolio/projects/<번호>/          프로젝트 글(.md)과 이미지
```

## 콘텐츠 추가

**블로그 글**

1. `public/images/blog/<카테고리>/<번호>/`에 `<번호>.md`와 `main_image.webp`를 넣습니다.
2. `src/data/blog/<카테고리>Data.json`의 `cards` 맨 위에 글 정보를 추가합니다.

글 주소는 제목으로 만들어지므로, 제목을 바꾸면 주소도 바뀝니다.

**프로젝트**

1. `public/images/portfolio/projects/<번호>/`에 `<번호>.md`와 `main_image.webp`를 넣습니다.
2. `src/data/portfolio/projectsData.json`에 프로젝트 정보를 추가합니다.

## 작업 방식

`dev` 브랜치에서 작업하고 `main`으로 PR을 올립니다. PR마다 린트와 빌드를 검사하고, Claude가 리뷰한 뒤 머지합니다.
