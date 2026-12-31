<script setup>
import { ref } from "vue";
import DropdownSelect from "./DropdownSelect.vue";

const sortOptions = [
  { value: "latest", label: "최신순" },
  { value: "popular", label: "인기순" },
  { value: "price", label: "가격순" },
];
const categoryOptions = [
  { value: "all", label: "전체" },
  { value: "design", label: "디자인" },
  { value: "dev", label: "개발" },
];

const sort = ref("popular");
const category = ref("");
</script>

<template>
  <div class="component-demo__dropdowns">
    <DropdownSelect :options="sortOptions" v-model="sort" />
    <DropdownSelect :options="categoryOptions" v-model="category" placeholder="카테고리" />
  </div>
</template>
