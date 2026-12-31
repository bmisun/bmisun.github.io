<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted, useId } from "vue";
import gsap from "gsap";

const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: String, required: true }, // 확정된 값. 아직 없으면 ""
  placeholder: { type: String, default: "선택" },
});

const emit = defineEmits(["update:modelValue"]);

const uid = useId();
const isOpen = ref(false);
const activeIndex = ref(0); // 방향키로 보고 있는 항목. 아직 확정 전

const rootEl = ref(null);
const triggerEl = ref(null);
const itemEls = ref([]);

const selectedIndex = computed(() =>
  props.options.findIndex((option) => option.value === props.modelValue)
);
const label = computed(() => props.options[selectedIndex.value]?.label ?? props.placeholder);

async function open() {
  isOpen.value = true;
  await nextTick(); // 목록이 화면에 나온 뒤에 포커스를 옮김
  moveTo(Math.max(selectedIndex.value, 0));
}

function close({ returnFocus = true } = {}) {
  isOpen.value = false;
  if (returnFocus) triggerEl.value.focus();
}

// 끝에서 다음은 처음, 처음에서 이전은 끝
function moveTo(index) {
  activeIndex.value = (index + props.options.length) % props.options.length;
  itemEls.value[activeIndex.value].focus();
}

// 확정: 부모에게 알리고 닫음
function select(index) {
  emit("update:modelValue", props.options[index].value);
  close();
}

// 열릴 때: 목록이 내려오면서 항목이 차례로 나타남
function onEnter(el, done) {
  gsap
    .timeline({ onComplete: done })
    .fromTo(el, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.15 })
    .fromTo(el.children, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.03 }, "-=0.1");
}

// 닫힐 때: 움직임이 끝나고 done을 부르면 목록이 제거됨
function onLeave(el, done) {
  gsap.to(el, { opacity: 0, y: -8, duration: 0.12, onComplete: done });
}

// 바깥을 누르면 취소
function closeOutside(e) {
  if (isOpen.value && !rootEl.value.contains(e.target)) close({ returnFocus: false });
}
onMounted(() => document.addEventListener("click", closeOutside));
onUnmounted(() => document.removeEventListener("click", closeOutside));
</script>

<template>
  <!-- data-vue: dropdown.js의 setupDropdown() 대상에서 빼는 표시 (두 번 동작 방지) -->
  <div ref="rootEl" class="dropdown" data-vue>
    <button
      :id="`${uid}-trigger`"
      ref="triggerEl"
      class="btn dropdown__trigger"
      type="button"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="`${uid}-list`"
      @click="isOpen ? close() : open()"
    >
      <span class="dropdown__label">{{ label }}</span>
      <span class="dropdown__icon" aria-hidden="true"></span>
    </button>

    <Transition :css="false" @enter="onEnter" @leave="onLeave">
      <ul
        v-if="isOpen"
        :id="`${uid}-list`"
        class="dropdown__list is-open"
        role="listbox"
        :aria-labelledby="`${uid}-trigger`"
        @keydown.down.prevent="moveTo(activeIndex + 1)"
        @keydown.right.prevent="moveTo(activeIndex + 1)"
        @keydown.up.prevent="moveTo(activeIndex - 1)"
        @keydown.left.prevent="moveTo(activeIndex - 1)"
        @keydown.enter.prevent="select(activeIndex)"
        @keydown.space.prevent="select(activeIndex)"
        @keydown.esc.prevent="close()"
        @keydown.tab="close({ returnFocus: false })"
      >
        <li
          v-for="(option, index) in options"
          :key="option.value"
          ref="itemEls"
          class="dropdown__item"
          role="option"
          tabindex="-1"
          :aria-selected="index === selectedIndex"
          @click="select(index)"
        >
          {{ option.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>
