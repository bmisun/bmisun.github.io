<script setup>
import { ref } from "vue";
import AccordionGroup from "./AccordionGroup.vue";

const orderItems = [
  { id: "delivery", title: "배송은 얼마나 걸리나요?" },
  { id: "address", title: "배송지를 바꿀 수 있나요?" },
];
const returnItems = [
  { id: "exchange", title: "교환은 어떻게 신청하나요?" },
  { id: "refund", title: "환불은 언제 되나요?" },
];

const orderOpen = ref([]);
const returnOpen = ref([]);
</script>

<template>
  <p class="component-demo__group-label">Multiple 방식</p>
  <div class="component-demo__group">
    <AccordionGroup type="multiple" :items="orderItems" v-model:open="orderOpen">
      <template #delivery>
        <p class="accordion__desc">결제한 다음 날부터 2~3일 안에 도착합니다.</p>
      </template>
      <template #address>
        <p class="accordion__desc">상품이 출발하기 전까지 주문 내역에서 바꿀 수 있습니다.</p>
      </template>
    </AccordionGroup>
  </div>

  <p class="component-demo__group-label">Single 방식</p>
  <div class="component-demo__group">
    <AccordionGroup type="single" :items="returnItems" v-model:open="returnOpen">
      <template #exchange>
        <p class="accordion__desc">받은 날부터 7일 안에 주문 내역에서 신청할 수 있습니다.</p>
      </template>
      <template #refund>
        <p class="accordion__desc">상품을 확인한 뒤 3일 안에 결제한 방법으로 환불됩니다.</p>
      </template>
    </AccordionGroup>
  </div>
</template>
