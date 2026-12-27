---
title: 탭
summary: 슬라이딩 인디케이터, 이벤트 위임/Map 캐싱, 다중 인스턴스 대응
tags: [GSAP, Vue]
vueDemo: tabs
layout: layouts/components.njk
---

## 의도

상품 상세 페이지의 "상품설명/리뷰/Q&A"처럼 콘텐츠를 전환하는 탭 컴포넌트 제작.

### 구현 과제

1. 선택된 탭과 패널만 바꾸는 전환 구조
2. 페이지에 탭 그룹이 여러 개 있을 수 있는 다중 인스턴스 대비
3. 선택된 탭을 따라다니는 슬라이딩 인디케이터(GSAP)

## 구현 과정

### 상태 추적과 이벤트 처리

탭마다 리스너를 따로 걸고 클릭할 때마다 전체를 순회하며 선택을 해제하는 구조는, 탭 개수가 늘어날수록 리스너 수와 순회 비용이 함께 늘어난다는 한계가 있다. 대신 `activeTab`/`activePanel` 두 변수로 "지금 선택된 것"을 직접 추적하는 방식을 택해, 전환 시 이 둘만 갱신하면 되게 했다. 아래는 핵심만 줄인 코드다.

```js
tabEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tabs__tab');
  if (!tab || tab === activeTab) return;

  activePanel.hidden = true;
  activeTab = tab;
  activePanel = panels.get(activeTab);
  activePanel.hidden = false;
  moveIndicator(tab);
});
```

클릭 이벤트는 탭마다 걸지 않고 탭 그룹의 루트 요소(`tabEl`) 하나에 위임했다(`closest('.tabs__tab')`로 판별해, 아이콘 등 자식 요소를 클릭해도 탭을 정확히 찾도록). 탭→패널 관계는 `Map`(`panels`)으로 캐싱해 매번 `getElementById`를 다시 호출하지 않게 했다.

### 다중 인스턴스 대응

전체 로직을 `setupTab(tabEl)` 함수로 감싸, 탭 그룹마다 독립된 `activeTab`/`activePanel`을 클로저로 갖게 했다. 페이지에 탭 그룹 두 개를 나란히 둬도 서로 간섭 없이 동작한다.

### GSAP 슬라이딩 인디케이터

선택된 탭을 따라 움직이는 밑줄 인디케이터를 GSAP으로 구현했다. 인디케이터 엘리먼트는 마크업에 미리 넣지 않고 JS로 동적 생성했으며, 초기 위치는 `gsap.set`으로 애니메이션 없이 즉시 배치하고 탭 전환 시에만 `gsap.to`로 `x`/`width`를 탭의 `offsetLeft`/`offsetWidth`에 맞춰 이동시켰다. 페이지가 처음 로드될 때 인디케이터가 왼쪽 끝에서 슬라이드해 들어오는 어색한 움직임을 피하기 위한 구분이다.

```js
const indicator = document.createElement('div');
indicator.className = 'tabs__indicator';
tabList.appendChild(indicator);

gsap.set(indicator, { x: activeTab.offsetLeft, width: activeTab.offsetWidth }); // 초기 위치는 애니메이션 없이

function moveIndicator(tab) {
  gsap.to(indicator, { x: tab.offsetLeft, width: tab.offsetWidth, duration: 0.3, ease: 'power2.out' });
}
```

### 재사용 가능한 구조로 확장

미니프로젝트에서는 탭을 "패널 전환"(검색 결과: 전체/공지/임직원)뿐 아니라 "카테고리 필터"(공지 목록: 전체/부서공지/행사안내 → 아코디언 목록 필터링)에도 써야 했다. 탭 자체의 선택 로직(`selectTab`)과 "선택됐을 때 무엇을 할지"를 분리해, `setupTab(tabEl, onSelect)`가 콜백을 받는 구조로 정리했다. 이 사이트의 라이브 데모는 패널 전환만 쓰는 위 구현이고, 아래 콜백 구조는 미니프로젝트 쪽 구현을 기준으로 한 설명이다.

```js
function selectTab(tab) {
  if (tab === activeTab) return;
  activeTab = tab;
  onSelect(tab); // 패널을 바꿀지, 목록을 필터링할지는 호출하는 쪽이 결정
}

export function setupTabs(selector) {
  document.querySelectorAll(selector).forEach(tabEl => {
    if (tabEl.dataset.tabMode === 'filter') {
      setupTab(tabEl, (tab) => { /* 카테고리에 맞게 아코디언 항목 hidden 토글 */ });
    } else {
      setupTab(tabEl, (tab) => { /* 패널 hidden 전환 */ });
    }
  });
}
```

`data-tab-mode` 속성으로 같은 탭 컴포넌트를 마크업 레벨에서 두 가지 용도로 구분해 쓸 수 있게 됐다. 처음에는 패널 전환만 만들었고, 카테고리 필터로도 쓸 일이 생겼을 때 콜백을 받도록 바꿨다.

## Vue로 옮기기

같은 탭을 Vue 3 컴포넌트로 다시 만들었다. BEM 클래스와 SCSS는 그대로 쓰고, 화면을 바꾸는 방식만 달라졌다.

### 선택값 하나로 화면 바꾸기

바닐라 버전은 탭을 클릭할 때 이전 패널을 숨기고 새 패널을 보여 주는 코드를 직접 실행한다. Vue 버전은 선택값(`selected`)만 바꾸고, 어떤 패널을 보여 줄지는 템플릿에 적어 둔다.

```html
<div
  v-for="tab in tabs"
  :key="tab.id"
  class="tabs__panel"
  :hidden="tab.id !== selected"
>
  <slot :name="tab.id" />
</div>
```

탭 목록과 선택값은 부모가 props로 내려 주고, 탭을 클릭하면 `emit`으로 부모에게 알린다. 패널 내용은 slot으로 받아서, 탭 컴포넌트를 고치지 않고도 내용을 바꿔 쓸 수 있다.

### 인디케이터 이동

GSAP은 실제 요소의 위치와 너비가 필요해서, 화면이 만들어진 뒤 실행되는 `onMounted`에서 처음 위치를 잡았다. 이후에는 `watch`로 선택값이 바뀔 때마다 이동시킨다.

```js
onMounted(() => {
  gsap.set(indicatorEl.value, getPosition());
});

watch(() => props.selected, () => {
  gsap.to(indicatorEl.value, { ...getPosition(), duration: 0.3, ease: 'power2.out' });
});
```

### 옮기면서 고친 점

같은 스타일인데 Vue 버전에서만 탭 버튼이 서로 붙어 보였다. 기존 간격은 HTML 줄바꿈이 만든 공백이었고, `v-for`로 만든 버튼 사이에는 그 공백이 없었다. 버튼 간격을 `display: flex`와 `gap`으로 정해 두 버전이 같은 간격으로 보이게 했다.

## 결과

- 탭 개수와 상관없이 이전 탭과 새 탭만 갱신
- 미니프로젝트에서는 같은 탭을 패널 전환과 카테고리 필터에 함께 사용
- Vue 버전에서도 같은 마크업 구조와 SCSS를 사용
