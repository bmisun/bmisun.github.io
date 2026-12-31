<script setup>
import { ref, watch } from "vue";
import gsap from "gsap";

// id, type, maxlength처럼 props에 없는 속성은 바깥 div가 아니라 입력칸에 붙임
defineOptions({ inheritAttrs: false });

const props = defineProps({
  tag: { type: String, default: "input" }, // input 또는 textarea
  modelValue: { type: String, required: true },
  status: { type: String, required: true }, // "", "success", "fail"
});

const emit = defineEmits(["update:modelValue"]);

const inputEl = ref(null);
const borderEl = ref(null);

// 표시가 없다가 처음 생길 때만 테두리를 그림. 색은 CSS가 aria-invalid를 보고 정함
watch(
  () => props.status,
  (status, previous) => {
    if (status && !previous) {
      gsap.fromTo(borderEl.value, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" });
    }
  }
);

defineExpose({ focus: () => inputEl.value.focus() });
</script>

<template>
  <div class="form__input-wrap">
    <component
      :is="tag"
      ref="inputEl"
      v-bind="$attrs"
      :value="modelValue"
      :aria-invalid="status ? status === 'fail' : null"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <svg class="form__input-border" aria-hidden="true">
      <!-- pathLength: 실제 크기와 상관없이 둘레를 1000으로 계산 -->
      <rect ref="borderEl" x="1" y="1" rx="4" pathLength="1000" />
    </svg>
  </div>
</template>
