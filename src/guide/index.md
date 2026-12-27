---
title: UI 가이드
summary: 이 사이트의 공통 UI를 정리한 가이드. 기초값과 공통 요소의 사용 기준, 클래스명, 피할 조합을 담아, 기존 요소를 조립해 새 화면을 만들 수 있게 했다.
layout: layouts/guide.njk
permalink: /guide/
colors:
  - { name: "--color-bg", role: "페이지 기본 배경" }
  - { name: "--color-bg-subtle", role: "보조 배경 (박스·데모 영역)" }
  - { name: "--color-bg-elevated", role: "떠 있는 면 (모달·드롭다운)" }
  - { name: "--color-bg-hover", role: "마우스를 올린 상태 (아이콘 버튼·목록 항목)" }
  - { name: "--color-text", role: "본문 글자" }
  - { name: "--color-text-muted", role: "보조 글자 (요약·라벨)" }
  - { name: "--color-border", role: "테두리·구분선" }
  - { name: "--color-border-strong", role: "영역이 바뀌는 경계 (표 머리글 아래)" }
  - { name: "--color-accent", role: "주 동작·선택" }
  - { name: "--color-accent-contrast", role: "accent 배경 위 글자" }
  - { name: "--color-accent-subtle", role: "옅은 강조 배경 (태그)" }
  - { name: "--color-success", role: "성공 글자 (폼 검증)" }
  - { name: "--color-success-bg", role: "성공 배경" }
  - { name: "--color-danger", role: "오류 글자 (폼 검증)" }
  - { name: "--color-danger-bg", role: "오류 배경" }
---

## 이 가이드에 대해

이 사이트에서 여러 화면이 같이 쓰는 기초값(색·간격·글자 크기)과 공통 요소(버튼·박스·표·태그)를 정리했다. 동작이 있는 컴포넌트 6개(아코디언, 탭, 모달, 드롭다운, 폼 검증, 슬라이더)는 [컴포넌트 목록](/#components)의 각 페이지에 따로 정리되어 있다.

미리보기는 그림이 아니라 사이트의 실제 클래스로 그린 것이어서, 오른쪽 위에서 테마를 바꾸면 다크 모드 값도 바로 확인할 수 있다.

### 항목 읽는 법

공통 요소는 모두 같은 순서로 적었다.

1. **미리보기**: 실제 클래스로 그린 견본
2. **명세 표**: 언제 쓰나, 변형(modifier), 피할 조합, 사이트 안 사용처
3. **마크업**: 그대로 복사해 쓸 수 있는 클래스 조합

### 클래스 이름 규칙

모든 클래스는 BEM(`block`, `block__element`, `block--modifier`, `block__element--modifier`)을 따른다. 상태를 나타내는 `is-`, `has-` 클래스(`is-active`, `is-collapsed`)만 이 형태의 예외다.

한 요소에 여러 블록을 함께 붙이는 것은 허용한다. 예를 들어 `class="component-card box box--lg"`는 카드 블록이 박스 블록의 모양을 빌려 쓰는 조합이다. 다만 modifier는 항상 자기 블록 클래스와 함께 쓴다(`box--lg`만 단독으로 쓰지 않는다).

### CSS 구조

CSS는 세 파일로 나뉘고, 불러오는 순서가 곧 우선순위다. 같은 우선순위의 선택자는 나중에 불러온 쪽이 이기므로, 컴포넌트가 기본값을 정하고 사이트 스타일이 자리별로 덮어쓴다.

<table class="guide-spec table table--row-head box box--subtle">
  <thead class="table__header">
    <tr class="table__row">
      <th class="table__head" scope="col">구분</th>
      <th class="table__head" scope="col">파일</th>
      <th class="table__head" scope="col">담는 것</th>
    </tr>
  </thead>
  <tbody>
    <tr class="table__row">
      <th class="table__head" scope="row">기본</th>
      <td class="table__cell"><code>base.scss</code></td>
      <td class="table__cell">디자인 토큰(색·간격·글자 크기·모서리), 리셋</td>
    </tr>
    <tr class="table__row">
      <th class="table__head" scope="row">컴포넌트</th>
      <td class="table__cell"><code>component.scss</code></td>
      <td class="table__cell">여러 곳에서 재사용하는 요소의 기본 모양 (버튼, 박스, 표, 태그, 컴포넌트 6개)</td>
    </tr>
    <tr class="table__row">
      <th class="table__head" scope="row">사이트</th>
      <td class="table__cell"><code>style.scss</code></td>
      <td class="table__cell">이 사이트에만 있는 레이아웃과 블록, 자리별 덮어쓰기</td>
    </tr>
  </tbody>
</table>

새 스타일을 쓸 때는 "다른 화면에서도 같은 모양으로 쓰일까"로 파일을 고른다. 쓰일 것이면 `component.scss`에 요소로 만들고, 한 자리에서만 달라지는 값이면 `style.scss`에서 덮어쓴다. 한 자리의 사정을 맞추려고 `component.scss`를 고치지 않는다.

### @extend와 mixin을 고르는 기준

`@extend`는 스타일을 복사하지 않고, 대상 선택자가 쓰인 모든 자리에 내 선택자를 덧붙인다. 그래서 일반 클래스를 extend하면 그 클래스가 중첩이나 조합(`.nav .btn`, `.btn:hover`)으로 쓰인 자리마다 새 선택자가 생겨 CSS가 불어난다.

- extend 대상은 일반 클래스가 아니라 placeholder(`%`)로 만든다. placeholder는 그 자체로는 CSS에 나오지 않는다.
- 관계가 고정된 공통 스타일(같이 바뀌어야 하는 모양)은 placeholder를 extend한다. 예: `%btn-base`, `%box`
- 쓰는 곳마다 값이 갈리거나 인자가 필요하면 mixin을 쓴다. mixin은 쓰는 곳마다 선언을 복사하므로, 값이 같은 스타일을 mixin으로 여러 번 넣지 않는다.

```scss
// 박스 디자인이 바뀔 때 같이 바뀌어야 하는 요소만 extend
%box {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.accordion__item {
  @extend %box;
}
```

## 기초값

색, 간격, 글자 크기는 값을 직접 쓰지 않고 `base.scss`의 토큰 이름으로 쓴다. 다크 모드에서는 이름은 그대로 두고 값만 바뀐다.

### 색

이름은 색상이 아니라 역할로 붙였다. 탭으로 테마를 고르면 견본 영역에만 그 테마가 적용되고, 처음에는 지금 보고 있는 테마가 선택되어 있다. 탭은 사이트의 [탭 컴포넌트](/components/tabs/)를 그대로 썼고, 값은 화면에 실제로 적용된 값을 읽어 표시하므로 `base.scss`만 고치면 따라 바뀐다.

<div class="tabs guide-theme-tabs">
  <div class="tabs__list" role="tablist" aria-label="색 견본 테마">
    <button class="tabs__tab" role="tab" aria-selected="true" aria-controls="swatch-panel-light" id="swatch-tab-light" data-swatch-theme="light">라이트</button>
    <button class="tabs__tab" role="tab" aria-selected="false" aria-controls="swatch-panel-dark" id="swatch-tab-dark" data-swatch-theme="dark">다크</button>
  </div>
{%- for mode in ["light", "dark"] %}
  <div class="tabs__panel guide-swatch-panel" id="swatch-panel-{{ mode }}" role="tabpanel" aria-labelledby="swatch-tab-{{ mode }}" data-theme="{{ mode }}"{% if mode == "dark" %} hidden{% endif %}>
    <div class="guide-swatch-list">
    {%- for color in colors %}
      <div class="guide-swatch"><span class="guide-swatch__chip" style="background: var({{ color.name }})"></span><span class="guide-swatch__name">{{ color.name }}</span><span class="guide-swatch__role">{{ color.role }}</span><span class="guide-swatch__value" data-swatch-token="{{ color.name }}"></span></div>
    {%- endfor %}
    </div>
  </div>
{%- endfor %}
</div>

- accent는 "누를 수 있다, 선택됐다"는 뜻으로만 쓴다. 장식용 강조에 쓰면 이 뜻이 흐려진다.
- 코드블록은 라이트 모드에서도 어두운 배경을 쓰므로 `--code-*` 토큰을 따로 둔다. 일반 화면에는 쓰지 않는다.

### 간격

가까운 내용끼리는 좁게, 다른 내용과는 넓게 둔다. margin과 gap 모두 같은 단계를 쓴다.

<div class="guide-scale">
  <span class="guide-scale__name">--space-1 · 4</span><span class="guide-scale__bar" style="width: var(--space-1)"></span>
  <span class="guide-scale__name">--space-2 · 8</span><span class="guide-scale__bar" style="width: var(--space-2)"></span>
  <span class="guide-scale__name">--space-3 · 12</span><span class="guide-scale__bar" style="width: var(--space-3)"></span>
  <span class="guide-scale__name">--space-4 · 16</span><span class="guide-scale__bar" style="width: var(--space-4)"></span>
  <span class="guide-scale__name">--space-6 · 24</span><span class="guide-scale__bar" style="width: var(--space-6)"></span>
  <span class="guide-scale__name">--space-8 · 32</span><span class="guide-scale__bar" style="width: var(--space-8)"></span>
  <span class="guide-scale__name">--space-12 · 48</span><span class="guide-scale__bar" style="width: var(--space-12)"></span>
  <span class="guide-scale__name">--space-16 · 64</span><span class="guide-scale__bar" style="width: var(--space-16)"></span>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">1~2</th><td class="table__cell">같은 시각 단위 안의 최소 간격 (아이콘과 라벨, 태그 안쪽 여백)</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">3~4</th><td class="table__cell">같은 컴포넌트 안 형제 요소 사이 (문단 간격, 목록 항목)</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">6</th><td class="table__cell">제목에서 본문처럼 확실히 다음 덩어리로 넘어갈 때, 카드 그리드 gap</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">8</th><td class="table__cell">그룹 경계 (그룹 안 항목 간격보다 한 단계 이상 크게)</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">12~16</th><td class="table__cell">페이지 안 완전히 다른 섹션 사이. 컴포넌트 안에는 쓰지 않는다</td></tr>
  </tbody>
</table>

### 글자 크기

5단계만 쓴다. 새 크기가 필요해 보이면 먼저 가까운 단계에 맞출 수 있는지 본다.

<div class="guide-scale">
  <span class="guide-scale__name">--text-xl · 28</span><span class="guide-scale__text" style="font-size: var(--text-xl)">페이지 제목</span>
  <span class="guide-scale__name">--text-lg · 20</span><span class="guide-scale__text" style="font-size: var(--text-lg)">섹션 제목, 본문 안 h2</span>
  <span class="guide-scale__name">--text-md · 17.6</span><span class="guide-scale__text" style="font-size: var(--text-md)">카드·작은 섹션 제목</span>
  <span class="guide-scale__name">--text-sm · 14</span><span class="guide-scale__text" style="font-size: var(--text-sm)">보조 본문 (카드 요약, 내비, 기간, 목차)</span>
  <span class="guide-scale__name">--text-xs · 12</span><span class="guide-scale__text" style="font-size: var(--text-xs)">태그·라벨 같은 최소 보조 글자</span>
</div>

예외는 세 곳뿐이다. 화면 폭에 따라 커지는 히어로 제목(`clamp`), 둘러싼 글자에 맞추는 코드(`em`), 슬라이더 버튼의 아이콘 글리프.

### 모서리, 그림자, 버튼 높이, 쌓임 순서

<div class="guide-preview">
  <span class="guide-sample" style="border-radius: var(--radius-sm)">radius-sm</span>
  <span class="guide-sample" style="border-radius: var(--radius-md)">radius-md</span>
  <span class="guide-sample" style="border-radius: var(--radius-lg)">radius-lg</span>
  <span class="guide-sample" style="border-radius: var(--radius-md); box-shadow: var(--shadow-sm)">shadow-sm</span>
  <span class="guide-sample" style="border-radius: var(--radius-md); box-shadow: var(--shadow-md)">shadow-md</span>
</div>

- 모서리: `sm`은 인라인 코드, 폼 입력, 탭, 드롭다운 목록 같은 작은 요소, `md`는 버튼과 기본 박스, `lg`는 목록의 대표 카드와 모달
- 그림자: 화면 위에 떠 있는 것에만 쓴다. `sm`은 드롭다운 목록, `md`는 모달과 hover로 떠오른 카드. 평소 상태의 카드에는 그림자 대신 테두리를 쓴다
- `--btn-height`(36px): `.btn`과 `.icon-btn`이 함께 참조해서, 나란히 놓여도 세로로 어긋나지 않는다
- 쌓임 순서: 페이지 전체에서 겹치는 요소는 변수로만 정한다. `--z-header`(100)는 상단 메뉴, `--z-overlay`(200)는 모달. 컴포넌트 안에서만 앞뒤를 정할 때는 0~2의 작은 숫자를 직접 쓴다

## 타이포그래피 역할

글자 크기 토큰이 "얼마나 큰가"라면, 역할은 "무엇으로 쓰이는가"다. 역할마다 크기와 아래 간격을 묶어 SCSS placeholder로 두었다.

<div class="guide-preview guide-preview--stack">
  <span class="guide-type guide-type--page-title">페이지 제목</span>
  <span class="guide-type guide-type--section-title">섹션 제목</span>
  <span class="guide-type guide-type--item-title">카드·목록 항목 제목</span>
  <span class="guide-type guide-type--label">Label · 라벨</span>
  <span class="guide-type guide-type--summary">요약 문구. 카드와 목록 항목의 보조 설명에 쓰는 글자다.</span>
</div>

<div class="guide-spec table-scroll box box--subtle">
  <table class="table table--row-head table-scroll__table">
    <thead class="table__header">
      <tr class="table__row">
        <th class="table__head" scope="col">역할</th>
        <th class="table__head" scope="col">placeholder</th>
        <th class="table__head" scope="col">크기·굵기</th>
        <th class="table__head" scope="col">아래 간격</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table__row"><th class="table__head" scope="row">페이지 제목</th><td class="table__cell"><code>%text-page-title</code></td><td class="table__cell">xl · 700</td><td class="table__cell">space-3 (리드 문구가 바로 붙음)</td></tr>
      <tr class="table__row"><th class="table__head" scope="row">섹션 제목</th><td class="table__cell"><code>%text-section-title</code></td><td class="table__cell">lg · 700</td><td class="table__cell">space-6. 리드 문구가 붙으면 space-3으로 덮어씀</td></tr>
      <tr class="table__row"><th class="table__head" scope="row">라벨</th><td class="table__cell"><code>%text-label</code></td><td class="table__cell">xs · 600 · 대문자 · 자간 0.04em</td><td class="table__cell">쓰는 쪽에서 정함</td></tr>
      <tr class="table__row"><th class="table__head" scope="row">요약 문구</th><td class="table__cell"><code>%text-summary</code></td><td class="table__cell">sm · muted · 줄간격 1.5</td><td class="table__cell">쓰는 쪽에서 정함</td></tr>
    </tbody>
  </table>
</div>

- 굵기: 페이지·섹션 제목은 700, 카드·목록 항목 제목과 라벨은 600
- 줄간격: 본문 1.6, 요약 1.5, 히어로 제목 1.12
- 역할은 클래스가 아니라 placeholder라서 마크업에는 블록 클래스만 붙고, SCSS에서 역할을 연결한다

```scss
.career__heading {
  @extend %text-section-title;
}

// 리드 문구가 바로 붙는 자리는 간격만 덮어씀
.contact__heading {
  @extend %text-section-title;
  margin-bottom: var(--space-3);
}
```

## 공통 요소

### 버튼

<div class="guide-preview">
  <button class="btn" type="button">확인</button>
  <button class="btn btn--secondary" type="button">팝업 열기</button>
  <button class="btn btn--outline" type="button">취소</button>
  <button class="icon-btn" type="button" aria-label="닫기"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">언제 쓰나</th><td class="table__cell"><code>.btn</code>: 그 영역의 주 동작 하나 (확인, 승인)<br><code>.icon-btn</code>: 아이콘만으로 뜻이 통하는 도구 동작 (테마 전환, 닫기)</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">변형</th><td class="table__cell"><code>.btn--secondary</code>: 주 동작은 아니지만 눌러 볼 동작 (팝업 열기)<br><code>.btn--outline</code>: 취소처럼 물러나는 동작</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">피할 조합</th><td class="table__cell">채운 <code>.btn</code>을 한 영역에 둘 이상 나란히 두지 않는다. 주 동작이 어느 쪽인지 흐려진다<br>성격이 같은 버튼을 서로 다른 모양으로 두지 않는다. 주 동작 없이 나란히 오면 모두 <code>.btn--secondary</code>로 맞춘다<br>위험한 동작(삭제)이 생겨도 <code>--outline</code>의 색을 바꾸지 않고 <code>.btn--danger</code> modifier를 새로 만든다<br>다른 페이지로 이동하는 것은 버튼이 아니라 링크(<code>&lt;a&gt;</code>)로 만든다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">사용처</th><td class="table__cell">모달·폼 검증 데모의 확인/취소, 모달 데모의 팝업 열기(<code>.btn--secondary</code>), 드롭다운 트리거, 헤더의 테마 전환(<code>.icon-btn</code>)</td></tr>
  </tbody>
</table>

```html
<button class="btn btn--outline" type="button">취소</button>
<button class="btn" type="button">확인</button>

<!-- 안에는 아이콘 SVG만 넣음 -->
<button class="icon-btn" type="button">…</button>
```

다른 블록이 버튼 모양을 쓸 때는 `.btn`을 함께 붙이고, 달라지는 부분만 그 블록에서 덮어쓴다. 드롭다운 트리거는 `class="btn dropdown__trigger"`로 쓰고, 목록이 열렸을 때 아래 모서리를 펴는 것만 `.dropdown__trigger`에서 정했다.

### 박스

<div class="guide-preview">
  <div class="guide-box-sample box"><code>.box</code><br>기본</div>
  <div class="guide-box-sample box box--lg"><code>.box--lg</code><br>큰 모서리</div>
  <div class="guide-box-sample box box--subtle"><code>.box--subtle</code><br>보조 배경</div>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">언제 쓰나</th><td class="table__cell">내용 묶음을 배경·테두리·모서리로 구분할 때. 박스는 이 세 가지만 담당한다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">변형</th><td class="table__cell"><code>.box--lg</code>: 목록의 대표 카드처럼 크고 눈에 띄는 묶음<br><code>.box--subtle</code>: 작은 항목이나 반복되는 목록처럼 한 단계 물러나는 묶음</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">padding</th><td class="table__cell">박스에는 넣지 않고 쓰는 블록이 정한다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">피할 조합</th><td class="table__cell">박스 안에 박스를 넣지 않는다. 테두리가 겹치면 어느 묶음이 바깥인지 흐려지므로, 안쪽은 간격이나 구분선으로 나눈다<br>박스 모양을 블록에서 다시 선언하지 않는다. 마크업이면 <code>.box</code>를 조합하고, 컴포넌트 내부 요소면 <code>%box</code>를 extend한다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">사용처</th><td class="table__cell"><code>--lg</code>: 홈의 컴포넌트 카드, 케이스 스터디 카드<br><code>--subtle</code>: 연락처 항목, "다른 컴포넌트" 목록, 경력 요약 표<br><code>%box</code> extend: 아코디언 항목</td></tr>
  </tbody>
</table>

```html
<!-- 블록 클래스가 먼저, 박스는 모양만 빌려 씀 -->
<div class="component-card box box--lg">…</div>
<li class="contact__item box box--subtle">…</li>
```

### 표

<div class="guide-preview guide-preview--stack">
  <table class="table table--row-head box box--subtle">
    <tbody>
      <tr class="table__row"><th class="table__head" scope="row">기간</th><td class="table__cell">2025.08 – 2025.11</td></tr>
      <tr class="table__row"><th class="table__head" scope="row">역할</th><td class="table__cell">단독 퍼블리셔</td></tr>
    </tbody>
  </table>
  <table class="table box">
    <thead class="table__header">
      <tr class="table__row"><th class="table__head" scope="col">토큰</th><th class="table__head" scope="col">값</th><th class="table__head" scope="col">용도</th></tr>
    </thead>
    <tbody>
      <tr class="table__row"><td class="table__cell">--space-4</td><td class="table__cell">16px</td><td class="table__cell">형제 요소 사이</td></tr>
      <tr class="table__row"><td class="table__cell">--space-6</td><td class="table__cell">24px</td><td class="table__cell">덩어리 경계</td></tr>
    </tbody>
  </table>
</div>

<div class="guide-preview guide-preview--narrow">
  <div class="table-scroll box">
    <table class="table table-scroll__table">
      <thead class="table__header">
        <tr class="table__row"><th class="table__head" scope="col">토큰</th><th class="table__head" scope="col">값</th><th class="table__head" scope="col">용도</th><th class="table__head" scope="col">쓰는 곳</th></tr>
      </thead>
      <tbody>
        <tr class="table__row"><td class="table__cell">--radius-sm</td><td class="table__cell">작은 모서리</td><td class="table__cell">작은 요소</td><td class="table__cell">폼 입력, 탭, 드롭다운 목록</td></tr>
        <tr class="table__row"><td class="table__cell">--radius-lg</td><td class="table__cell">큰 모서리</td><td class="table__cell">눈에 띄는 묶음</td><td class="table__cell">대표 카드, 모달</td></tr>
      </tbody>
    </table>
  </div>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">언제 쓰나</th><td class="table__cell">기본은 위쪽에 열 머리글이 있는 표. 여러 항목을 같은 기준으로 비교할 때</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">변형</th><td class="table__cell"><code>.table--row-head</code>: 첫 열이 행 머리글인 표. 위쪽 머리글과 함께 쓸 수 있다<br><code>.table-scroll</code>: 열이 네 개 이상이라 좁은 화면에서 글자가 잘게 꺾이는 표. 표를 감싸면 640px보다 좁은 자리에서 표만 옆으로 넘긴다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">머리글 줄</th><td class="table__cell"><code>&lt;thead&gt;</code>에는 <code>.table__header</code>를 붙인다. 본문과 나뉘는 경계에 <code>--color-border-strong</code> 선이 들어간다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">바깥 모양</th><td class="table__cell">표는 간격·구분선·글자만 담당하고, 배경·테두리·모서리는 <code>.box</code>를 조합한다. 모서리가 적용되도록 <code>border-collapse: separate</code>를 쓴다. 가로 스크롤 표는 감싸는 <code>.table-scroll</code>에 <code>.box</code>를 붙인다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">열 너비</th><td class="table__cell">행 머리글이 모두 10자 이하면 줄바꿈 없이 한 줄로 둔다. 최소 7em이고, 가장 긴 제목에 맞춰 늘어난다<br>10자를 넘는 제목이 있으면 최소 14em을 확보하고, 넘치면 줄바꿈한다<br>위쪽 머리글은 너비를 정하지 않고 아래 내용에 맞춘다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">피할 조합</th><td class="table__cell">10자를 넘는 행 머리글을 한 줄로 고정하지 않는다. 제목이 내용의 자리를 밀어낸다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">사용처</th><td class="table__cell">홈의 경력 요약 표, 이 가이드의 명세 표</td></tr>
  </tbody>
</table>

```html
<table class="table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row">
      <th class="table__head" scope="row">기간</th>
      <td class="table__cell">2025.08 – 2025.11</td>
    </tr>
  </tbody>
</table>

<!-- 가로 스크롤 표: 박스는 감싸는 쪽에 -->
<div class="table-scroll box">
  <table class="table table-scroll__table">…</table>
</div>
```

### 태그

<div class="guide-preview">
  <ul class="tag-list">
    <li class="tag-list__item">반응형</li>
    <li class="tag-list__item">GSAP</li>
    <li class="tag-list__item">SCSS</li>
  </ul>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">언제 쓰나</th><td class="table__cell">기술이나 주제처럼 짧은 분류어를 보여 줄 때. 누를 수 있는 요소가 아니다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">변형</th><td class="table__cell">없음</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">피할 조합</th><td class="table__cell">"성능을 고려한"처럼 평가나 설명이 들어가는 말은 태그로 빼지 않고 요약 문장에 쓴다<br>태그에 링크나 버튼을 넣지 않는다. 누를 수 있는 것처럼 보이지 않게 만든 모양이다</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">사용처</th><td class="table__cell">홈 히어로, 컴포넌트 카드, 케이스 스터디 카드와 상세 페이지 머리</td></tr>
  </tbody>
</table>

```html
<ul class="tag-list">
  <li class="tag-list__item">반응형</li>
  <li class="tag-list__item">GSAP</li>
</ul>
```

## 조립 예시

새 요소를 만들기 전에, 이미 있는 요소를 조합해서 만들 수 있는지 먼저 본다. 아래는 홈의 컴포넌트 카드에서 미리보기를 뺀 모습이다.

<div class="guide-preview guide-preview--narrow">
  <div class="component-card box box--lg">
    <div class="component-card__body">
      <h4 class="component-card__title"><a class="component-card__link" href="/components/tabs/">탭</a></h4>
      <p class="component-card__summary">슬라이딩 인디케이터, 이벤트 위임/Map 캐싱, 다중 인스턴스 대응</p>
      <ul class="tag-list"><li class="tag-list__item">GSAP</li></ul>
    </div>
  </div>
</div>

<table class="guide-spec table table--row-head box box--subtle">
  <thead class="table__header">
    <tr class="table__row"><th class="table__head" scope="col">부분</th><th class="table__head" scope="col">가져온 곳</th><th class="table__head" scope="col">구분</th></tr>
  </thead>
  <tbody>
    <tr class="table__row"><th class="table__head" scope="row">바깥 모양</th><td class="table__cell"><code>.box.box--lg</code></td><td class="table__cell">컴포넌트</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">배치, 안쪽 여백</th><td class="table__cell"><code>.component-card</code>, <code>__body</code></td><td class="table__cell">사이트</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">hover 때 떠오름</th><td class="table__cell"><code>%lift-on-hover</code> extend</td><td class="table__cell">사이트</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">제목</th><td class="table__cell">글자 크기 md · 굵기 600 (카드·목록 항목 제목 기준)</td><td class="table__cell">사이트</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">요약</th><td class="table__cell"><code>%text-summary</code> extend</td><td class="table__cell">사이트</td></tr>
    <tr class="table__row"><th class="table__head" scope="row">태그</th><td class="table__cell"><code>.tag-list</code></td><td class="table__cell">컴포넌트</td></tr>
  </tbody>
</table>

케이스 스터디 목록의 카드도 같은 재료(`box box--lg`, 요약, `tag-list`)로 만들어서, 새로 정의한 것은 카드의 배치뿐이다. 같은 방식으로 새 카드를 만들 때의 순서는 이렇다.

1. 블록 클래스를 만들고 `box`(필요하면 `box--lg`나 `box--subtle`)를 함께 붙인다
2. 안쪽 여백은 블록에서 정한다
3. 제목과 요약은 타이포그래피 역할을 extend한다
4. 분류어가 있으면 `tag-list`를 넣는다

```html
<div class="component-card box box--lg">
  <div class="component-card__body">
    <h3 class="component-card__title">
      <a class="component-card__link" href="/components/tabs/">탭</a>
    </h3>
    <p class="component-card__summary">…</p>
    <ul class="tag-list">
      <li class="tag-list__item">GSAP</li>
    </ul>
  </div>
</div>
```

제목 태그의 단계는 놓이는 자리에 맞춘다. 홈에서는 섹션 제목(h2) 아래라 h3이고, 이 페이지의 견본은 목차에 섞이지 않도록 h4로 넣었다.

## 공통 규칙

### hover 효과

누를 수 있는 카드는 `%lift-on-hover`를 extend해 같은 방식으로 떠오른다(위로 4px, 그림자 md, 테두리 accent). 지금 네 곳(컴포넌트 카드, 연락처 항목, 케이스 스터디 카드, "다른 컴포넌트" 목록)이 같은 효과를 쓴다.

### 테마 전환

테마는 `<html data-theme="dark">`로 바뀌고, 컴포넌트는 토큰만 참조하므로 따로 다크 모드 규칙을 두지 않는다. 화면이 그려지기 전에 저장된 테마를 먼저 적용해 깜빡임을 막는다. 색이 바뀔 때의 전환 효과는 `--transition-theme` 하나로 맞춘다.
