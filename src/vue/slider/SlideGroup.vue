<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { useAutoplay } from "./useAutoplay.js";

const props = defineProps({
  slides: { type: Array, required: true },
  align: { type: String, default: "start" }, // start(좌측정렬) 또는 center(중앙정렬)
  autoplay: { type: Boolean, default: false },
  interval: { type: Number, default: 4000 },
});

const count = props.slides.length;
const currentIndex = ref(0);
const sliderEl = ref(null);
const trackEl = ref(null);
let isAnimating = false;

const { isAuto, toggleAuto, onPointerEnter, onPointerLeave } = useAutoplay(props, () => moveTo(currentIndex.value + 1));

// 앞뒤로 한 세트씩 복제: [1,2,3] 1,2,3 [1,2,3]
const trackSlides = computed(() =>
  ["before", "real", "after"].flatMap((set) =>
    props.slides.map((slide, index) => ({ ...slide, index, key: `${set}-${index}`, isClone: set !== "real" }))
  )
);

// 트랙에서 n번째 슬라이드가 제자리에 오려면 트랙을 얼마나 옮겨야 하는지
function getOffset(trackIndex) {
  const slide = trackEl.value.children[trackIndex];
  if (props.align === "center") {
    return slide.offsetLeft - (sliderEl.value.clientWidth - slide.offsetWidth) / 2;
  }
  return slide.offsetLeft;
}

// 움직임 없이 지금 슬라이드의 원본 위치로 맞춤
function resetPosition() {
  gsap.killTweensOf(trackEl.value);
  isAnimating = false;
  gsap.set(trackEl.value, { x: -getOffset(count + currentIndex.value) });
}

// next가 -1이나 count면 복제본 쪽으로 움직인 뒤, 똑같이 생긴 원본 위치로 바꿔 놓음
function moveTo(next) {
  if (isAnimating || next === currentIndex.value) return;
  isAnimating = true;
  currentIndex.value = (next + count) % count;

  gsap.to(trackEl.value, {
    x: -getOffset(count + next),
    duration: 0.4,
    ease: "power2.inOut",
    onComplete: resetPosition,
  });
}

// 슬라이더 폭이 정해지거나 바뀔 때마다 위치를 다시 맞춤
const resizeObserver = new ResizeObserver(resetPosition);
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
    class="slider"
    data-vue
    tabindex="0"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @keydown.left.prevent="moveTo(currentIndex - 1)"
    @keydown.right.prevent="moveTo(currentIndex + 1)"
  >
    <div ref="trackEl" class="slider__track">
      <div
        v-for="slide in trackSlides"
        :key="slide.key"
        class="slider__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${slide.index + 1} / ${count}`"
        :aria-hidden="slide.isClone || null"
      >
        <div class="slider__slide-inner" :style="{ '--slide-width': slide.width, '--slide-bg': slide.background }">
          {{ slide.title }}
        </div>
      </div>
    </div>

    <div class="slider__controller">
      <button class="slider__btn slider__btn--prev" type="button" aria-label="이전 슬라이드" @click="moveTo(currentIndex - 1)"></button>
      <button class="slider__btn slider__btn--next" type="button" aria-label="다음 슬라이드" @click="moveTo(currentIndex + 1)"></button>
      <button
        class="slider__btn slider__btn--control"
        type="button"
        :aria-label="isAuto ? '일시정지' : '재생'"
        :data-state="isAuto ? 'playing' : 'paused'"
        @click="toggleAuto"
      ></button>
    </div>

    <div class="slider__dots" role="tablist">
      <button
        v-for="(slide, index) in slides"
        :key="index"
        type="button"
        role="tab"
        :aria-selected="index === currentIndex"
        :aria-label="`${index + 1}번 슬라이드로 이동`"
        @click="moveTo(index)"
      ></button>
    </div>
  </div>
</template>
