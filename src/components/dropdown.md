---
title: 드롭다운
summary: 커밋/취소 구조, 선택값 라벨 반영, ESC/바깥 클릭 닫기
tags: [GSAP]
layout: layouts/components.njk
---

## 의도

네이티브 `<select>`의 스타일링 제약을 벗어나기 위한 커스텀 드롭다운 제작. 모양을 자유롭게 다루면서, 고른 값을 확정하거나 취소하는 흐름까지 직접 구현했다.

### 구현 과제

1. 클릭으로 열고 닫기, 바깥 클릭 시 자동 닫힘
2. 옵션 클릭이나 Enter로 확정, ESC로 취소(열기 전 선택 상태로 복원)
3. 트리거 라벨에 선택값 반영

## 구현 과정

### 이벤트 판별과 대상 참조

트리거 버튼 안에 아이콘 등 자식 요소가 있어도 정확히 인식되도록, 클릭 판별은 `e.target.closest()`로 조상까지 탐색하는 방식을 택했다.

`dropdownClose(trigger)`처럼 닫을 대상은 매개변수로 받고, 리스트는 그 `trigger`에 연결된 id로 다시 찾는다(`getList(trigger)`). 지금 열린 트리거(`current`)와 열기 전 선택(`openedWithIndex`)만 `setupDropdown` 안의 클로저 변수로 공유한다.

### 확정과 취소를 분리한 상태 구조

확정(옵션 클릭, Enter)과 취소(ESC, 바깥 클릭)는 서로 다른 동작이므로 명확히 구분했다. `openedWithIndex`(열었을 때의 원래 선택, 선택이 없었으면 `-1`)를 기억해두고, `dropdownClose(el, { commit })`의 `commit` 플래그로 "확정 시엔 지금 상태 유지, 취소 시엔 원래 선택으로 복원"을 나눈다. 이 되돌리기 로직은 `dropdownClose` 자체의 책임으로 둬서, ESC뿐 아니라 배경 클릭이나 다른 트리거 클릭으로 닫히는 모든 경로에 일관되게 적용되도록 했다.

```js
if (items) {
  selectItem(items);
  dropdownClose(current, { commit: true }); // 옵션 클릭은 확정
}

if (current && current !== trigger) {
  dropdownClose(current); // 바깥이나 다른 트리거를 누르면 취소
}
```

### 역할 분리

`getListItems`가 `target`과 `items`를 함께 반환하다 보니 이름이 하는 일과 맞지 않아, `getList`/`getListItems` 두 함수로 역할을 나눴다. `selectItem`과 목록 순회 로직에서 "형제 끄고 자신 켜기"가 중복되던 부분도 하나가 다른 하나를 재사용하도록 정리했다.

## 결과

- 네이티브 `<select>` 대신 스타일을 자유롭게 바꿀 수 있는 드롭다운
- 어떤 방법으로 닫아도 확정과 취소가 같은 기준으로 처리됨
