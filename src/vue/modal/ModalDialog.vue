<script setup>
import { nextTick, ref, useId, watch } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  scrollable: { type: Boolean, default: false }, // 본문이 길 때 본문만 스크롤
});

const titleId = useId();
const dialogEl = ref(null);
const titleEl = ref(null);
let openerEl = null;
let pressedEl = null;

const emit = defineEmits(["update:modelValue"]);

function close() {
  emit("update:modelValue", false);
}

// 배경에서 누르고 배경에서 뗐을 때만 닫음
function onBackdropClick(e) {
  if (pressedEl === e.currentTarget) close();
}

function onMousedown(e) {
  pressedEl = e.target;
}

function onKeydown(e) {
  if (e.key === "Escape") close();
  if (e.key === "Tab") keepFocusInside(e);
}

// Tab 키로 이동할 때 팝업 안의 버튼과 입력창만 돌게 함
function keepFocusInside(e) {
  const items = [...dialogEl.value.querySelectorAll("a[href], button, input, select, textarea")].filter(
    (el) => !el.disabled
  );
  const index = items.indexOf(document.activeElement);

  if (e.shiftKey && index <= 0) {
    e.preventDefault();
    items[items.length - 1].focus();
  } else if (!e.shiftKey && index === items.length - 1) {
    e.preventDefault();
    items[0].focus();
  }
}

// 열려 있는 동안만 배경 스크롤을 막고 키 입력을 받음
watch(
  () => props.modelValue,
  async (isOpen) => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = isOpen ? `${scrollbarWidth}px` : "";
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (isOpen) {
      openerEl = document.activeElement;
      window.addEventListener("keydown", onKeydown);
      await nextTick(); // 팝업이 화면에 만들어진 뒤에 포커스 이동
      titleEl.value?.focus();
    } else {
      window.removeEventListener("keydown", onKeydown);
      openerEl?.focus(); // 닫으면 열었던 버튼으로 돌아감
    }
  }
);
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-from-class="is-closed"
      enter-active-class="is-animating"
      leave-active-class="is-animating"
      leave-to-class="is-closed"
    >
      <div v-if="modelValue" class="modal is-open" @mousedown="onMousedown" @click.self="onBackdropClick">
        <div ref="dialogEl" class="modal__dialog" role="dialog" aria-modal="true" :aria-labelledby="titleId">
          <div class="modal__header">
            <h2 :id="titleId" ref="titleEl" class="modal__title" tabindex="-1">
              <slot name="title" />
            </h2>
            <button class="modal__close" type="button" aria-label="닫기" @click="close">&times;</button>
          </div>

          <div class="modal__body" :class="{ 'modal__body--scroll': scrollable }">
            <slot />
          </div>

          <div v-if="$slots.footer" class="modal__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
