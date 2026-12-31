---
title: 드롭다운
summary: 커밋/취소 구조, 선택값 라벨 반영, ESC/바깥 클릭 닫기
tags: [GSAP, Vue]
layout: layouts/components.njk
vueDemo: dropdown
---

## 의도

네이티브 `<select>`의 스타일링 제약을 벗어나기 위한 커스텀 드롭다운 제작. 모양을 자유롭게 다루면서, 고른 값을 확정하거나 취소하는 흐름까지 직접 구현했다.

### 구현 과제

1. 클릭으로 열고 닫기, 바깥 클릭 시 자동 닫힘
2. 옵션 클릭이나 Enter로 확정, ESC·Tab·바깥 클릭으로 취소(열기 전 선택 상태로 복원)
3. 트리거 라벨에 선택값 반영

## 구현 과정

### 이벤트 판별과 대상 참조

트리거 버튼 안에 아이콘 등 자식 요소가 있어도 정확히 인식되도록, 클릭 판별은 `e.target.closest()`로 조상까지 탐색하는 방식을 택했다.

`dropdownClose(trigger)`처럼 닫을 대상은 매개변수로 받고, 리스트는 그 `trigger`에 연결된 id로 다시 찾는다(`getList(trigger)`). 지금 열린 트리거(`current`)와 열기 전 선택(`openedWithIndex`)만 `setupDropdown` 안의 클로저 변수로 공유한다.

### 확정과 취소를 분리한 상태 구조

확정(옵션 클릭, Enter)과 취소(ESC, Tab, 바깥 클릭)는 서로 다른 동작이므로 명확히 구분했다. `openedWithIndex`(열었을 때의 원래 선택, 선택이 없었으면 `-1`)를 기억해두고, `dropdownClose(el, { commit })`의 `commit` 플래그로 "확정 시엔 지금 상태 유지, 취소 시엔 원래 선택으로 복원"을 나눈다. 이 되돌리기 로직은 `dropdownClose` 자체의 책임으로 둬서, ESC뿐 아니라 Tab, 배경 클릭, 다른 트리거 클릭으로 닫히는 모든 경로에 일관되게 적용되도록 했다.

```js
if (items) {
  selectItem(items);
  dropdownClose(current, { commit: true }); // 옵션 클릭은 확정
}

if (current && current !== trigger) {
  dropdownClose(current, { returnFocus: false }); // 바깥이나 다른 트리거를 누르면 취소
}
```

## Vue로 옮기기

같은 드롭다운을 Vue 3 컴포넌트로 다시 만들었다. BEM 클래스와 SCSS는 그대로 쓰고, 여닫는 움직임은 Vue의 `Transition`에 GSAP을 연결했다.

### 보고 있는 항목과 고른 값을 나누기

바닐라 버전은 항목을 옮겨 다닐 때 선택 표시도 함께 바뀌므로, 취소하면 열기 전 상태로 되돌려야 한다. Vue 버전은 지금 보고 있는 항목(`activeIndex`)과 고른 값(`modelValue`)을 따로 둔다. 고른 값은 확정할 때만 바뀌므로, 취소할 때는 목록만 닫으면 된다.

```js
function select(index) {
  emit("update:modelValue", props.options[index].value);
  close();
}
```

### 닫히는 움직임이 끝난 뒤 제거하기

목록은 `v-if`로 열릴 때만 만든다. 닫을 때 바로 제거하면 움직임이 보이지 않으므로, GSAP이 끝나고 `done`을 부를 때까지 `Transition`이 제거를 미룬다.

```js
function onLeave(el, done) {
  gsap.to(el, { opacity: 0, y: -8, duration: 0.12, onComplete: done });
}
```

## 결과

- 네이티브 `<select>` 대신 스타일을 자유롭게 바꿀 수 있는 드롭다운
- 어떤 방법으로 닫아도 확정과 취소가 같은 기준으로 처리됨
- Vue 버전은 취소할 때 선택을 되돌리는 코드가 필요 없음
