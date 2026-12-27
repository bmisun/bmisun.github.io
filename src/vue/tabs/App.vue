<script setup>
import { ref } from "vue";
import TabGroup from "./TabGroup.vue";

const tabs = [
  { id: "desc", title: "상품설명" },
  { id: "review", title: "리뷰" },
  { id: "qna", title: "Q&A" },
];

const selected = ref("desc");
</script>

<template>
  <TabGroup label="상품 정보 탭" :tabs="tabs" v-model:selected="selected">
    <template #desc>상품설명 내용</template>
    <template #review>리뷰 내용</template>
    <template #qna>Q&A 내용</template>
  </TabGroup>
</template>
