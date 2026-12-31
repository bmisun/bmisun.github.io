# portfolio-site

11ty(Eleventy) 기반 포트폴리오 사이트. 반응형 마크업과 GSAP 마이크로 인터랙션을 중심으로 직접 만든 컴포넌트 6개(아코디언/탭/모달/드롭다운/폼 검증/슬라이더)를 라이브러리 형태로 모아두고, 경력 소개와 프로젝트 단위 케이스 스터디(포트폴리오 사이트, LG U+ 정보보안포탈)도 함께 담고 있습니다.

## 시작하기

```bash
npm install
npm run dev
```

`npm run dev`로 로컬 서버를 띄우고 `http://localhost:8080`에서 확인. 배포용 정적 파일은 `npm run build`로 `_site/`에 생성됩니다.

스타일은 Sass(`src/assets/scss/*.scss`)로 작성하고, `npm run dev`/`npm run build` 둘 다 내부적으로
`sass`가 `src/assets/css/*.css`로 컴파일한 뒤 그 결과물을 11ty가 그대로 복사합니다. 즉
`src/assets/css/*.css`는 자동 생성 파일이라 직접 수정하면 다음 빌드 때 덮어써집니다. 스타일을
고치려면 항상 `.scss` 쪽을 수정하세요.

컴포넌트 6개의 Vue 버전은 `src/vue/`가 원본이고, Vite가 `src/assets/js/vue/`로 빌드합니다(자동 생성,
직접 수정 금지). 이 페이지들처럼 front matter에 `vueDemo`가 있는 페이지에서만 불러옵니다.

## 폴더 구조

```
portfolio-site/
├── .github/workflows/
│   └── deploy.yml            # GitHub Actions 배포 (main 푸시 → 빌드 → GitHub Pages)
├── .eleventy.js              # 11ty 설정 (입출력 폴더, 템플릿 엔진, syntax highlight 플러그인)
├── vite.config.mjs           # Vue 컴포넌트 빌드 설정
├── package.json
└── src/
    ├── _data/
    │   ├── site.js            # 이름/직함/이메일 등 전역 정보
    │   ├── career.js          # 경력 아코디언 데이터 (프리랜서/정규직/강의)
    │   ├── contact.js         # 소개 문단 + 연락 채널
    │   ├── designWorks.js    # 디자인 병행 작업 페이지 데이터 (2010~2020, 묶음별 카드)
    │   ├── components.js     # 컴포넌트 6개 메타데이터 (제목/슬러그/요약/태그)
    │   └── caseStudies.js    # 케이스 스터디 메타데이터 (포트폴리오 사이트, LG U+ 정보보안포탈)
    ├── _includes/
    │   ├── layouts/
    │   │   ├── base.njk          # 공통 뼈대 (헤더/네비/푸터, 다크모드 FOUC 방지, 메타 태그)
    │   │   ├── components.njk    # 컴포넌트 상세 페이지 템플릿 (레이아웃 체이닝으로 base 상속)
    │   │   ├── guide.njk         # UI 가이드 페이지 템플릿 (본문 + 목차, guide.css 로드)
    │   │   └── case-study.njk    # 케이스 스터디 상세 페이지 템플릿 (라이브 데모 없이 본문 위주)
    │   ├── demos/                 # 각 컴포넌트 데모 마크업. 상세 페이지 + 홈 미리보기 공용 (동작은 main.js가 초기화)
    │   └── partials/
    │       ├── header.njk
    │       ├── nav.njk
    │       └── footer.njk
    ├── assets/
    │   ├── scss/
    │   │   ├── base.scss               # 기본: 라이트/다크 디자인 토큰 + 리셋
    │   │   ├── component.scss          # 컴포넌트: 스타일 진입점 (components/*를 @use)
    │   │   ├── style.scss              # 사이트: 전용 레이아웃·블록 (BEM). 로드 순서 base → component → style
    │   │   ├── _shared.scss            # 컴포넌트 간 공유 placeholder (외곽선 등)
    │   │   ├── components/             # 컴포넌트별 스타일 (_btn, _accordion, _tabs, _modal, _dropdown, _slider, _form, _tag-list, _box, _table)
    │   │   ├── demo-components.scss    # 컴포넌트 데모 전용 스타일 원본
    │   │   ├── guide.scss              # UI 가이드 페이지 전용 (견본 배치)
    │   │   └── design.scss             # 디자인 작업 페이지 전용 (카드 그리드, 썸네일)
    │   ├── css/                # ↑ scss를 컴파일한 결과물 base/component/style/demo-components.css (자동 생성, 직접 수정 금지)
    │   ├── js/
    │   │   ├── vendor/         # 외부 라이브러리 파일 (GSAP 3.12.5, ScrollTrigger)
    │   │   ├── main.js         # 컴포넌트 초기화, 히어로 인트로, 스크롤 등장, 목차(TOC), 다크모드 토글, 헤더 높이 보정
    │   │   └── components/     # 컴포넌트 6개 모듈 (setupAccordion*, setupTabs, setupModal, setupDropdown, setupSlider, setupFormValidation)
    │   └── images/            # 파비콘, design/(디자인 작업 이미지)
    ├── vue/                  # Vue 버전 원본. 폴더마다 컴포넌트, App.vue(사용 예시), main.js(시작 파일)
    │   ├── accordion/        # 아코디언 (AccordionGroup.vue)
    │   ├── dropdown/         # 드롭다운 (DropdownSelect.vue)
    │   ├── form-validation/  # 폼 검증 (FormInput.vue)
    │   ├── tabs/             # 탭 (TabGroup.vue)
    │   ├── modal/            # 모달 (ModalDialog.vue)
    │   └── slider/           # 슬라이더 (SlideGroup.vue, SlidePager.vue, useAutoplay.js)
    ├── components/          # 컴포넌트 원고 (마크다운, components.njk 레이아웃 사용)
    │   │                       # 디렉터리 데이터 파일(components.11tydata.js)로 URL을
    │   │                       # /components/<slug>/ 로 통일한다.
    │   ├── accordion.md
    │   ├── tabs.md
    │   ├── modal.md
    │   ├── dropdown.md
    │   ├── form-validation.md
    │   └── slider.md
    ├── case-studies/         # 케이스 스터디 원고 (프로젝트 단위, case-study.njk 레이아웃 사용)
    │   │                       # index.njk가 목록 페이지(/case-studies/), 나머지 .md가 각 상세 페이지
    │   ├── portfolio-site.md  # 이 포트폴리오 사이트 자체에 대한 케이스 스터디
    │   └── lgu-security-portal.md  # LG U+ 정보보안포탈 추가 구축
    ├── design/index.njk       # 디자인 병행 작업 (/design/): 메뉴에 없음, 홈 경력의 정규직 이력 아래 링크로만 연결
    ├── guide/index.md         # UI 가이드 (/guide/): 토큰, 타이포 역할, 공통 요소(버튼·박스·표·태그), 조립 예시
    └── index.njk              # 홈 (히어로 + 컴포넌트 라이브러리 카드 목록 + 경력 + 소개)
```

## 배포

GitHub Pages로 배포합니다. `main` 브랜치에 푸시하면 GitHub Actions가 자동으로 빌드해 배포합니다.
