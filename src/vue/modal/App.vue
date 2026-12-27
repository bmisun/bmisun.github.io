<script setup>
import { ref } from "vue";
import ModalDialog from "./ModalDialog.vue";

const isApproveOpen = ref(false);
const isGuideOpen = ref(false);
</script>

<template>
  <div class="component-demo__actions">
    <button class="btn btn--secondary" type="button" @click="isApproveOpen = true">신청 승인 팝업 열기</button>
    <button class="btn btn--secondary" type="button" @click="isGuideOpen = true">이용 안내 팝업 열기</button>
  </div>

  <ModalDialog v-model="isApproveOpen">
    <template #title>신청 승인</template>

    선택한 신청 3건을 승인할까요?

    <template #footer>
      <button class="btn btn--outline" type="button" @click="isApproveOpen = false">취소</button>
      <button class="btn" type="button" @click="isApproveOpen = false">승인</button>
    </template>
  </ModalDialog>

  <ModalDialog v-model="isGuideOpen" scrollable>
    <template #title>이용 안내</template>

    <p>신청서는 작성 중에 임시 저장할 수 있고, 저장한 신청서는 신청 목록에서 이어서 작성할 수 있습니다.</p>
    <p>신청서를 제출하면 담당 부서의 승인자에게 바로 전달됩니다. 승인이 시작되기 전까지는 직접 취소할 수 있습니다.</p>
    <p>승인자는 신청 내용을 확인한 뒤 승인하거나 반려합니다. 반려할 때는 사유를 함께 적어야 합니다.</p>
    <p>반려된 신청서는 사유를 확인하고 내용을 고쳐 다시 제출할 수 있습니다. 이전에 입력한 내용은 그대로 남아 있습니다.</p>
    <p>승인이 끝난 신청서는 수정할 수 없습니다. 내용을 바꿔야 하면 새 신청서를 작성해 주세요.</p>
    <p>처리 결과는 신청 목록의 상태에서 확인할 수 있습니다.</p>

    <template #footer>
      <button class="btn" type="button" @click="isGuideOpen = false">확인</button>
    </template>
  </ModalDialog>
</template>
