<script setup>
import { ref, watch, onMounted } from "vue";
import gsap from "gsap";

const props = defineProps({
  label: { type: String, required: true },
  tabs: { type: Array, required: true },
  selected: { type: String, required: true },
});

const emit = defineEmits(["update:selected"]);

const tabEls = ref([]);
const indicatorEl = ref(null);

// 선택된 탭의 위치와 너비
function getPosition() {
  const index = props.tabs.findIndex((tab) => tab.id === props.selected);
  const tabEl = tabEls.value[index];
  return { x: tabEl.offsetLeft, width: tabEl.offsetWidth };
}

// 처음에는 움직임 없이 바로 배치
onMounted(() => {
  gsap.set(indicatorEl.value, getPosition());
});

// 선택값이 바뀌면 밑줄 이동
watch(
  () => props.selected,
  () => {
    gsap.to(indicatorEl.value, { ...getPosition(), duration: 0.3, ease: "power2.out" });
  }
);

// 끝에서 다음은 처음, 처음에서 이전은 끝
function moveTo(index) {
  const next = (index + props.tabs.length) % props.tabs.length;
  emit("update:selected", props.tabs[next].id);
  tabEls.value[next].focus();
}
</script>

<template>
  <!-- data-vue: main.js의 setupTabs() 대상에서 빼는 표시 (두 번 동작 방지) -->
  <div class="tabs" data-vue>
    <div class="tabs__list" role="tablist" :aria-label="label">
      <button
        v-for="(tab, index) in tabs"
        :key="tab.id"
        ref="tabEls"
        class="tabs__tab"
        type="button"
        role="tab"
        :aria-selected="tab.id === selected"
        @click="emit('update:selected', tab.id)"
        @keydown.right.prevent="moveTo(index + 1)"
        @keydown.left.prevent="moveTo(index - 1)"
      >
        {{ tab.title }}
      </button>
      <div ref="indicatorEl" class="tabs__indicator" aria-hidden="true"></div>
    </div>

    <div
      v-for="tab in tabs"
      :key="tab.id"
      class="tabs__panel"
      role="tabpanel"
      :hidden="tab.id !== selected"
    >
      <slot :name="tab.id" />
    </div>
  </div>
</template>
