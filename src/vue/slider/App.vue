<script setup>
import SlideGroup from "./SlideGroup.vue";
import SlidePager from "./SlidePager.vue";

const slides = [
  { title: "1", width: "240px", background: "var(--color-accent)" },
  { title: "2", width: "320px", background: "color-mix(in srgb, var(--color-accent) 75%, white)" },
  { title: "3", width: "480px", background: "color-mix(in srgb, var(--color-accent) 55%, white)" },
];
const pagedSlides = [
  { title: "1", width: "320px", background: "var(--color-accent)" },
  { title: "2", width: "160px", background: "color-mix(in srgb, var(--color-accent) 80%, black)" },
  { title: "3", width: "480px", background: "color-mix(in srgb, var(--color-accent) 75%, white)" },
  { title: "4", width: "240px", background: "color-mix(in srgb, var(--color-accent) 55%, white)" },
];
</script>

<template>
  <p class="component-demo__group-label">좌측정렬 · 무한루프</p>
  <div class="component-demo__group">
    <SlideGroup :slides="slides" autoplay />
  </div>

  <p class="component-demo__group-label">중앙정렬 · 무한루프</p>
  <div class="component-demo__group">
    <SlideGroup :slides="slides" align="center" autoplay />
  </div>

  <p class="component-demo__group-label">좌측정렬 · 핑퐁(화면 단위 이동)</p>
  <div class="component-demo__group">
    <SlidePager :slides="pagedSlides" autoplay />
  </div>
</template>
