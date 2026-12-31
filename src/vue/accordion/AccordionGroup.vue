<script setup>
import { useId } from "vue";

const props = defineProps({
  items: { type: Array, required: true },
  open: { type: Array, required: true }, // 열려 있는 항목의 id 목록
  type: { type: String, required: true }, // "single": 하나만, "multiple": 여러 개
});

const emit = defineEmits(["update:open"]);

const uid = useId(); // 한 페이지에 여러 개 써도 id가 겹치지 않게

function toggle(id) {
  if (props.open.includes(id)) {
    // 열린 항목을 누르면 그 항목만 목록에서 뺌
    emit("update:open", props.open.filter((openId) => openId !== id));
  } else if (props.type === "single") {
    // 하나만: 누른 항목으로 목록을 새로 만듦
    emit("update:open", [id]);
  } else {
    // 여러 개: 열려 있던 목록에 더함
    emit("update:open", [...props.open, id]);
  }
}
</script>

<template>
  <div class="accordion">
    <div v-for="item in items" :key="item.id" class="accordion__item">
      <button
        :id="`${uid}-trigger-${item.id}`"
        class="accordion__trigger"
        type="button"
        :aria-expanded="open.includes(item.id)"
        :aria-controls="`${uid}-panel-${item.id}`"
        @click="toggle(item.id)"
      >
        {{ item.title }}
      </button>

      <div
        :id="`${uid}-panel-${item.id}`"
        class="accordion__panel"
        :class="{ 'is-collapsed': !open.includes(item.id) }"
        role="region"
        :aria-labelledby="`${uid}-trigger-${item.id}`"
      >
        <div class="accordion__panel-inner">
          <slot :name="item.id" />
        </div>
      </div>
    </div>
  </div>
</template>
