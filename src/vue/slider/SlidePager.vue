<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { useAutoplay } from "./useAutoplay.js";

const props = defineProps({
  slides: { type: Array, required: true },
  autoplay: { type: Boolean, default: false },
  interval: { type: Number, default: 4000 },
});

const count = props.slides.length;
const currentOffset = ref(0); // 트랙을 옮긴 거리(px)
const maxOffset = ref(0); // 마지막 슬라이드가 오른쪽 끝에 닿는 거리
const sliderEl = ref(null);
const trackEl = ref(null);
let isAnimating = false;
let direction = 1;

const { isAuto, toggleAuto, onPointerEnter, onPointerLeave } = useAutoplay(props, moveAuto);

function clamp(offset) {
  return Math.min(Math.max(offset, 0), maxOffset.value);
}

// 화면 폭만큼 이동하되 처음과 끝을 넘지 않음
function movePage(dir) {
  const next = clamp(currentOffset.value + dir * sliderEl.value.clientWidth);
  if (isAnimating || next === currentOffset.value) return;
  isAnimating = true;
  direction = dir;
  currentOffset.value = next;

  gsap.to(trackEl.value, {
    x: -next,
    duration: 0.4,
    ease: "power2.inOut",
    onComplete: () => (isAnimating = false),
  });
}

// 자동재생: 끝에 닿으면 반대로 돌아감
function moveAuto() {
  if (currentOffset.value >= maxOffset.value) direction = -1;
  if (currentOffset.value <= 0) direction = 1;
  movePage(direction);
}

// 폭을 다시 재고 위치를 맞춤
function updateLayout() {
  gsap.killTweensOf(trackEl.value);
  isAnimating = false;

  const lastSlide = trackEl.value.lastElementChild;
  maxOffset.value = Math.max(0, lastSlide.offsetLeft + lastSlide.offsetWidth - sliderEl.value.clientWidth);
  currentOffset.value = clamp(currentOffset.value);
  gsap.set(trackEl.value, { x: -currentOffset.value });
}

const resizeObserver = new ResizeObserver(updateLayout);
onMounted(() => resizeObserver.observe(sliderEl.value));
onUnmounted(() => {
  resizeObserver.disconnect();
  gsap.killTweensOf(trackEl.value);
});
</script>

<template>
  <!-- data-vue: main.js의 setupSlider() 대상에서 빼는 표시 (두 번 동작 방지) -->
  <div
    ref="sliderEl"
    class="slider slider--paged"
    data-vue
    tabindex="0"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @keydown.left.prevent="movePage(-1)"
    @keydown.right.prevent="movePage(1)"
  >
    <div ref="trackEl" class="slider__track">
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="slider__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${index + 1} / ${count}`"
      >
        <div class="slider__slide-inner" :style="{ '--slide-width': slide.width, '--slide-bg': slide.background }">
          {{ slide.title }}
        </div>
      </div>
    </div>

    <button
      class="slider__btn slider__btn--prev"
      type="button"
      aria-label="이전 슬라이드"
      :disabled="currentOffset <= 0"
      @click="movePage(-1)"
    ></button>
    <button
      class="slider__btn slider__btn--next"
      type="button"
      aria-label="다음 슬라이드"
      :disabled="currentOffset >= maxOffset"
      @click="movePage(1)"
    ></button>

    <div class="slider__controller">
      <button
        class="slider__btn slider__btn--control"
        type="button"
        :aria-label="isAuto ? '일시정지' : '재생'"
        :data-state="isAuto ? 'playing' : 'paused'"
        @click="toggleAuto"
      ></button>
    </div>
  </div>
</template>
