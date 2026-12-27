---
title: 모달
summary: ESC/배경 클릭 닫기, GSAP 여닫기 타임라인, 배경 스크롤 잠금, z-index 스택 컨텍스트 관리
tags: [GSAP, Vue]
vueDemo: modal
layout: layouts/components.njk
---

## 의도

화면 전체를 덮는 모달 제작. 아코디언·탭과 달리 페이지 위에 겹쳐 뜨는 요소라, 여닫는 애니메이션과 배경 스크롤, 다른 요소와의 쌓임 순서까지 함께 관리해야 한다.

### 구현 과제

1. 열기/닫기 기본 동작과 여닫는 애니메이션
2. ESC로 닫기
3. 배경 클릭으로 닫기
4. 모달이 열려 있는 동안 배경 스크롤 막기
5. 다른 컴포넌트를 담을 수 있는 구조
6. 다른 fixed/sticky 오버레이 요소(사이드 목차 등)와 같은 페이지에 있어도 항상 모달이 위에 그려지도록 쌓임 순서 관리

## 구현 과정

### 여닫는 애니메이션

`display: flex`로 바꾼 뒤 `gsap.set`으로 시작 상태를 정하고 타임라인을 실행했다.

```js
target.style.display = "flex";

gsap.set(target, { opacity: 0 });
gsap.set(modal, { opacity: 0, y: 20, scale: 0.95 });

const tl = gsap.timeline();
tl.to(target, { opacity: 1, duration: 0.2 }).to(
  modal,
  { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.4)" },
  "-=0.1"
);
```

### 숨김 처리 방식의 트레이드오프

모달을 숨길 때 `display:none` 대신 `opacity + visibility`를 쓰면 CSS 트랜지션이 가능해지는 대신, 요소가 렌더 트리에 남아 레이아웃 계산 대상이 된다는 점을 함께 검토했다. 현재 구현은 `display:none`을 유지하고, 열 때는 `display: flex`로 바꾼 뒤 GSAP으로, 닫을 때는 GSAP 타임라인이 끝나는 시점(`onComplete`)에 `display: none`으로 되돌리는 방식이다. 그래서 숨겨진 모달은 렌더 트리에서 완전히 빠진다. 모달 오버레이는 `position: fixed`로 문서 흐름에서 이미 빠져 있어 `opacity + visibility` 방식도 레이아웃 영향은 없었겠지만, 숨김 상태를 `display` 하나로 일관되게 관리하는 쪽이 단순하다고 판단했다.

### z-index:auto와 DOM 순서: 목차 위에 모달이 뜨지 않던 버그

`.modal`이 `position: fixed; inset: 0;`으로 화면 전체를 덮게 만들었는데, 정작 z-index를 명시하지 않아 `z-index: auto` 상태였다. 같은 페이지의 사이드 목차(`position: sticky`)도 z-index가 없어 마찬가지로 auto였는데, 이렇게 둘 다 z-index:auto인 상태에서 포지션만 잡은 요소는 값 비교가 아니라 **DOM 트리 순서**로 쌓인다. 목차를 담은 요소가 모달을 담은 요소보다 마크업에서 나중에 나와서, 모달을 열어도 목차가 항상 그 위에 그려지는 문제가 있었다. 미리 정의해둔 `--z-overlay` 오버레이 전용 z-index 토큰을 `.modal`에 명시적으로 적용해 DOM 순서와 무관하게 항상 모달이 위에 그려지도록 고쳤다.

반대 경우도 있었다. 모양만 보여 주는 정적 미리보기는 `position: static`이라 z-index가 적용되지 않을 거라 생각했는데, 스크롤하면 상단 메뉴를 덮었다. flex 컨테이너의 자식은 static이어도 z-index가 적용되기 때문이었다. 미리보기에는 `z-index: auto`를 지정해 메뉴 아래로 지나가게 했다.

### 다른 컴포넌트와 조합: 폼 모달

실제 서비스에서 모달은 결국 다른 컴포넌트를 담는 그릇으로 쓰이는 경우가 많다는 점을 보여주기 위해, 항상 펼쳐진 채로만 보여주는 정적 프리뷰(`.modal--static`, 상호작용 없이 모양만 보여 주는 미리보기)와는 별도로, 실제로 열고 닫히며 안에 폼 검증 컴포넌트를 그대로 조립한 "폼 모달" 데모를 추가했다. 같은 폼이 한 페이지에 두 번 들어가면 id가 겹쳐서, 모달 쪽 id에는 접미사(`idSuffix`)를 붙였다.

## Vue로 옮기기

같은 모달을 Vue 3 컴포넌트로 다시 만들었다. BEM 클래스와 SCSS는 그대로 쓰고, 팝업 틀 하나로 서로 다른 팝업 두 개를 만들었다.

### 틀은 하나, 내용은 slot으로

기존 방식은 모달마다 HTML을 전부 따로 준비해야 했다. Vue 버전은 제목·본문·버튼 자리를 slot으로 비워 두고, 쓰는 쪽에서 내용만 채운다.

```html
<ModalDialog v-model="isGuideOpen" scrollable>
  <template #title>이용 안내</template>

  <p>신청서는 작성 중에 임시 저장할 수 있습니다.</p>

  <template #footer>
    <button class="btn" type="button" @click="isGuideOpen = false">확인</button>
  </template>
</ModalDialog>
```

본문이 길면 `scrollable`을 붙인다. 제목과 버튼은 고정되고 본문만 스크롤된다.

### body 아래에 띄우기

팝업을 버튼 옆에 적어도 실제 요소는 `Teleport`로 `body` 바로 아래에 만들어진다. 부모 요소의 `overflow`나 쌓임 순서 때문에 팝업이 잘리거나 가려지는 문제를 피할 수 있다.

### 닫히는 움직임

`v-if`만 쓰면 닫는 순간 요소가 바로 사라져서 움직임을 보여 줄 수 없다. `Transition`으로 감싸 움직임이 끝난 뒤에 요소가 제거되게 했다. 클래스 이름은 기본값 대신 `is-closed`, `is-animating`으로 지정해 사이트의 BEM 규칙에 맞췄다.

### 옮기면서 고친 점

`body` 아래로 옮기자 제목 여백과 닫기 버튼 글꼴이 달라졌다. 기존 모달은 데모 영역의 스타일을 물려받고 있었기 때문이다. 필요한 스타일을 모달 SCSS로 옮겨, 어디에 띄워도 같은 모양이 나오게 했다.

## 결과

- 닫기 버튼, ESC, 배경 클릭 어느 쪽으로 닫아도 같은 함수로 처리
- 목차나 상단 메뉴가 있는 페이지에서도 모달이 맨 위에 표시됨
- Vue 버전은 틀 하나로 내용과 스크롤 방식이 다른 팝업을 만듦
