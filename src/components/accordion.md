---
title: 아코디언
summary: grid-template-rows 트랜지션, single/multiple 오픈 모드, 이벤트 위임/Map 캐싱
tags: [Vue]
vueDemo: accordion
layout: layouts/components.njk
---

## 의도

FAQ 목록처럼 여러 항목을 여닫는 아코디언 제작. 항목이 여러 개 있는 그룹에서 "한 번에 하나만 열림"과 "각 항목이 독립적으로 열림"이 실무에서 둘 다 흔히 쓰이는 방식이라, 둘 중 하나를 기본으로 정하기보다 처음부터 나란히 지원하도록 만들었다.

### 구현 과제

1. 그룹 안에서 하나만 열리는 방식(single)과 항목마다 독립적으로 열리는 방식(multiple) 둘 다 지원
2. 패널 여닫힘 시 콘텐츠 길이에 유연하게 대응하는 부드러운 높이 트랜지션
3. JS가 꺼진 환경에서도 콘텐츠 자체는 보이는 프로그레시브 인핸스먼트
4. 아코디언 그룹이 여러 개 있을 수 있는 다중 인스턴스 대비

## 구현 과정

### 상태 표현과 높이 애니메이션

패널 여닫힘을 처음엔 GSAP으로 `panel-inner`의 실제 높이(`scrollHeight`)를 측정해 `height`를 직접 애니메이션하는 방식으로 만들었는데, 이 방식은 콘텐츠가 동적으로 바뀌거나 폰트 로딩 등으로 높이가 달라지는 경우 측정 시점에 따라 값이 어긋날 여지가 있었다. 최종적으로는 JS가 높이를 계산하지 않고, `display: grid; grid-template-rows: 1fr`(열림)과 `grid-template-rows: 0fr`(닫힘, `.is-collapsed`) 사이를 CSS 트랜지션만으로 오가는 방식으로 바꿨다. JS(`setExpanded`)는 이 `is-collapsed` 클래스로 열림 상태만 토글하고, 실제 애니메이션은 전부 CSS가 담당한다.

```css
.accordion__panel {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.3s ease;

  &.is-collapsed {
    grid-template-rows: 0fr;
  }
}
```

grid item은 기본값인 `min-height: auto` 때문에 트랙이 `0fr`이어도 내용 높이보다 작아지지 않는다. `panel-inner`에 `overflow: hidden`을 주면 이 최소 높이가 0이 되어 끝까지 접히고, 넘치는 내용도 가려진다. 패널 하단 여백도 `panel-inner` 자신에 `padding-bottom`을 주면 접혀도 grid item 자신의 padding은 항상 그만큼 남아버리는 문제가 있어, 마지막 자식 요소(`& > *:last-child`) 쪽으로 옮겨서 접힌 상태에서는 여백까지 완전히 사라지도록 정리했다.

### 두 가지 오픈 모드: single과 multiple

`collectEntries`/`setExpanded`라는 공통 로직 위에 `setupAccordionSingle`(그룹 안에서 하나를 열면 기존 항목이 자동으로 닫힘)과 `setupAccordionMultiple`(항목마다 독립적으로 열리고 닫힘) 두 함수를 나란히 뒀다. 두 함수는 "다른 패널을 닫을지 말지"만 다르고 나머지(트리거↔패널 매핑, 이벤트 위임, 클래스 토글)는 완전히 동일해, 이 공통 부분을 먼저 함수로 뽑아낸 뒤 그 위에 두 진입점을 얹는 구조로 정리했다. 동작이 드러나도록 이름을 single과 multiple로 나눴다.

### 프로그레시브 인핸스먼트: 초기 상태를 마크업에서 정하기

각 항목의 초기 열림 상태는 JS 실행 결과가 아니라 `.accordion__item`의 `data-default-open` 속성으로 마크업에서 정한다. `.accordion__panel`의 CSS 기본값 자체가 "열림"이라, JS가 꺼진 환경에서는 모든 내용이 화면에 그대로 보인다. JS가 켜져 있으면 깜빡임을 막기 위해 `base.njk`의 인라인 스크립트가 `data-default-open`이 없는 항목을 먼저 접고, 이어서 `main.js`가 같은 기준으로 열림 상태를 맞춘다. 인라인 스크립트만 실행되고 `main.js` 로드가 실패하면 접힌 항목을 열 수 없는 점은 남은 과제다.

```js
const isOpen = item.hasAttribute("data-default-open");
setExpanded(trigger, panel, isOpen);
```

### 이벤트 처리와 확장성

항목마다 클릭을 걸지 않고 컨테이너 하나에서 처리해(`closest`로 트리거 판별), 항목이 늘어도 코드를 고칠 필요가 없다. single 모드에서는 `activeTrigger` 변수 하나로 "지금 열려있는 것"만 추적한다. 트리거↔패널 매핑도 매 클릭마다 `getElementById`를 다시 호출하는 대신, 초기화 시점에 `Map`(`collectEntries`)에 한 번만 저장해두고 이후에는 캐싱된 값만 참조한다.

```js
function collectEntries(containerEl) {
  const entries = new Map(); // trigger -> { item, panel }
  containerEl.querySelectorAll(".accordion__item").forEach((item) => {
    const trigger = item.querySelector(".accordion__trigger");
    const panel = item.querySelector(".accordion__panel");
    if (trigger && panel) entries.set(trigger, { item, panel });
  });
  return entries;
}
```

single 모드의 토글 로직은 "지금 클릭한 트리거가 이미 열려있던 것과 같은가"부터 먼저 판단하고, 그다음에만 "다른 게 열려있으면 닫는다" 로직이 실행되도록 순서를 잡았다. 이 순서를 지켜야 방금 연 항목을 다시 클릭해 닫는 케이스에서 상태가 꼬이지 않는다.

### 다중 인스턴스 대응

페이지에 아코디언 그룹이 여러 개 동시에 있을 수 있다는 전제 아래, single/multiple 로직 모두 `document.querySelectorAll(selector).forEach(containerEl => { ... })` 구조로 감싸 그룹마다 독립된 `entries` Map과 `activeTrigger`(single 모드) 클로저를 갖게 했다. 클래스 네이밍은 처음부터 `.accordion__item`, `.accordion__trigger`, `.accordion__panel`, `.accordion__panel-inner`처럼 엄격한 BEM으로 작성했다.

이벤트 위임 → `Map` 캐싱 → `setup*` 함수로 인스턴스를 격리하는 이 패턴은 이후 컴포넌트의 출발점이 됐다. 탭은 세 가지를 모두 이어받았고, 슬라이더는 이벤트 위임과 인스턴스 격리를, 드롭다운은 이벤트 위임을 가져다 썼다.

## Vue로 옮기기

같은 아코디언을 Vue 3 컴포넌트로 다시 만들었다. BEM 클래스와 SCSS는 그대로 쓰고, 여닫는 움직임도 기존 CSS가 맡는다. 바닐라에서는 바뀐 요소를 직접 찾아 고쳐야 하지만, Vue는 값이 바뀌면 화면을 맞춰 주므로 무엇이 열려 있는지만 관리하면 된다.

### 열린 항목을 배열로 관리하기

바닐라 버전은 클릭한 패널의 클래스를 직접 바꾸고, 하나만 여는 방식에서는 이전에 열린 항목을 찾아 닫는다. Vue 버전은 열린 항목의 id를 배열(`open`)에 담아 두고, 배열에 없는 항목에만 `is-collapsed`를 붙인다.

```js
if (props.open.includes(id)) {
  emit("update:open", props.open.filter((openId) => openId !== id));
} else if (props.type === "single") {
  emit("update:open", [id]);
} else {
  emit("update:open", [...props.open, id]);
}
```

하나만 여는 방식은 배열을 새로 만들고, 여러 개 여는 방식은 기존 배열에 더한다. 이전 항목을 닫는 코드가 따로 없어도 배열에서 빠진 항목은 저절로 접힌다.

## 결과

- 하나만 열리는 방식과 여러 개 열리는 방식을 모두 지원
- 내용 길이가 바뀌어도 높이를 다시 계산하지 않음
- Vue 버전은 컴포넌트 하나로 두 방식을 모두 지원
- 남은 과제: `main.js`를 불러오지 못하면 접힌 항목을 열 수 없음
