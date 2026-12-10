// slug는 src/components/<slug>.md 파일명과 일치해야 함
// 홈 카드 목록과 상세 페이지 하단 "다른 컴포넌트" 목록에서 사용. summary/tags는 각 md front matter와 같게 유지
module.exports = [
  {
    slug: "accordion",
    title: "아코디언",
    summary: "버튼 + ARIA, grid-template-rows 트랜지션, single/multiple 오픈 모드, 이벤트 위임/Map 캐싱 최적화",
    tags: ["접근성", "성능 최적화"],
  },
  {
    slug: "tabs",
    title: "탭",
    summary: "role=tablist 등 ARIA, 키보드 화살표 순환, 슬라이딩 인디케이터",
    tags: ["접근성", "GSAP"],
  },
  {
    slug: "modal",
    title: "모달",
    summary: "포커스 트랩, ESC/배경 클릭 닫기, 트리거로 포커스 복귀, z-index 스택 컨텍스트 관리",
    tags: ["접근성", "GSAP"],
  },
  {
    slug: "dropdown",
    title: "드롭다운",
    summary: "aria-haspopup/listbox, roving 포커스, 방향키 순환, 커밋/취소 구조",
    tags: ["접근성", "GSAP"],
  },
  {
    slug: "form-validation",
    title: "폼 검증",
    summary: "HTML5 내장 검증 + 커스텀 규칙 하이브리드, 필드 자동 수집, 크로스필드 검증",
    tags: ["폼", "접근성"],
  },
  {
    slug: "slider",
    title: "슬라이더 / 캐러셀",
    summary: "좌측정렬 무한루프/페이지 단위 핑퐁/중앙정렬 무한루프 3가지 타입, 클론 기반 무한 루프, 자동재생+hover 일시정지, 키보드 지원",
    tags: ["성능 최적화", "GSAP"],
  },
];
