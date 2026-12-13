---
title: LG U+ 정보보안포탈 추가 구축
summary: 테두리 안쪽만 스크롤되는 레이아웃에서 반복되던 스크롤 문제를 바로잡고, 모달 안 부분 스크롤을 공통 구조로 만든 추가 구축 프로젝트
tags: [SCSS]
layout: layouts/case-study.njk
extraStyles: demo-lgu.css
---

## 의도

2025년 8월부터 11월까지 LG U+ 정보보안포탈 추가 구축에 프리랜서로 참여했다. 1차 구축 이후의 추가 차수에 단독 퍼블리셔로 투입되어 신청·승인 폼, 팝업, 툴팁, 대시보드 등 추가되는 화면 전체를 맡았다.

보안 프로젝트라 실제 화면과 코드는 싣지 않았다. 이 글의 예시와 데모는 당시 구조를 일반적인 형태로 다시 만든 것이다.

이 사이트는 전체 화면에 테두리가 있고 그 안쪽 영역만 스크롤되는 레이아웃이었다. 이런 구조에서는 스크롤이 생기지 않거나 엉뚱한 영역이 스크롤되는 문제가 자주 생겼는데, flex 레이아웃 안에서 스크롤을 잡지 못해 손대지 못한 채 남아 있던 상태였다.

### 구현 과제

1. 테두리 안쪽 영역만 스크롤되도록 전체 레이아웃 바로잡기
2. 모달 안 복잡한 레이아웃에서 일부 영역만 스크롤되는 구조를 공통으로 만들기
3. hover로 배경색이 생기는 버튼의 글자가 묻히지 않게 하기
4. 색만 다른 아이콘 이미지가 계속 늘어나는 문제 줄이기

## 구현 과정

### 전체 레이아웃의 내부 스크롤 바로잡기

flex 자식 요소는 기본값이 `min-height: auto`라서 내용보다 작게 줄어들지 않는다. 그래서 `overflow: auto`를 줘도 영역이 내용만큼 늘어나 버려 스크롤이 생기지 않는다. 스크롤이 필요한 영역과 그 사이의 flex 자식에 `min-height: 0`을 주어 영역이 화면 높이 안에 머물고, 넘치는 부분만 스크롤되도록 바로잡았다.

{% include "demos/lgu/frame-scroll.njk" %}

```css
.scroll-frame { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }
.scroll-frame__body { flex: 1; display: flex; min-height: 0; } /* 이 한 줄이 없으면 내용만큼 늘어남 */
.scroll-frame__main { flex: 1; overflow-y: auto; }
```

### 모달 안 복잡한 레이아웃의 부분 스크롤

모달 안에는 T자형이나 세 영역 이상으로 나뉜 레이아웃이 있었고, 그중 일부 영역만 스크롤되어야 했다. 화면마다 따로 맞추면 같은 문제가 반복되기 때문에 이 구조를 공통으로 쓸 수 있게 만들고, 사용 방법을 가이드 문서로 정리했다.

예시에서는 위 영역(`split__top`)은 고정하고, 아래 줄(`split__row`)이 남은 높이를 차지하게 한 뒤 스크롤할 칸에만 `split__pane--scroll`을 붙인다. 화면마다 스크롤할 칸만 고르면 된다.

{% include "demos/lgu/split-scroll.njk" %}

```css
.split-dialog__body { flex: 1; min-height: 0; display: flex; }
.split { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.split__row { flex: 1; min-height: 0; display: flex; } /* 중첩된 flex마다 min-height: 0이 이어져야 함 */
.split__pane--scroll { overflow-y: auto; }
```

### hover 배경에 따른 글자색 반전

버튼에 hover하면 배경색이 생기는데, 배경색에 따라 글자가 잘 보이지 않는 경우가 있었다. SCSS 함수로 배경색의 명도를 판단해, 글자색이 밝은색 또는 어두운색으로 바뀌도록 했다.

{% include "demos/lgu/tone-button.njk" %}

```scss
@function text-on($bg, $threshold: 60%) {
  @if color.channel($bg, "lightness", $space: hsl) > $threshold {
    @return $text-on-light; // 밝은 배경에는 어두운 글자
  }
  @return $text-on-dark; // 어두운 배경에는 밝은 글자
}

.tone-btn--navy:hover {
  background: $navy;
  color: text-on($navy);
}
```

### 아이콘 SVG 전환

색만 달라도 이미지 파일을 새로 만들어야 했던 아이콘을 SVG로 바꾸고, 색을 변수로 지정했다. 색상별 클래스를 따로 두는 대신 아이콘이 놓인 위치에 따라 맞는 색이 적용되도록 했다.

{% include "demos/lgu/svg-icon.njk" %}

```css
.svg-icon { fill: var(--icon-color, currentColor); }
.icon-toolbar { --icon-color: var(--color-text-muted); }
.icon-menu__item--active { --icon-color: #ffffff; }
```

## 결과

- 스크롤 구조 공통화와 가이드 문서로, 이후 화면도 같은 방식으로 만들 수 있게 했다.
- 철수 후 추가 화면 요청이 오더라도 개발자가 기존 화면 요소를 조립해 만들 수 있도록, 사용법과 조합 방법을 담은 가이드 문서를 꼼꼼하게 정리해 두었다.
- CSS 작업에 SCSS를 도입하면서 사용법 문서를 만들어 공유했고, 철수할 때 후속 작업자를 위해 다시 정리해 남겼다.
- 프로젝트 후반에 다크모드 요건이 추가되어 개발팀이 대응 방법을 고민하던 때, 앞서 SCSS로 전환하며 색상을 역할별 변수로 세분화해 둔 덕분에 큰 수정 없이 한 번에 대응할 수 있었다.
- 먼저 철수하게 되어 이후에 쓸 수 있는 아이콘을 미리 여러 개 만들어 두었다.

요청받은 작업만 고치기보다 비슷한 경우까지 함께 해결되도록 코드를 짜서, 같은 수정을 여러 번 요청하지 않아도 되게 하려 했다. 1차 퍼블리셔와의 협업을 맡았던 개발자에게서 "한 번 요청하면 비슷한 경우까지 해결돼 있어 좋았다"는 말을 들었을 때, 이 방향이 맞았다고 느꼈다.
