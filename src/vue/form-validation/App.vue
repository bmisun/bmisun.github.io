<script setup>
import { reactive, ref } from "vue";
import FormInput from "./FormInput.vue";

// 입력값과 "검증을 시작한 칸"만 따로 기억
const values = reactive({ name: "", email: "", userId: "", password: "", passwordConfirm: "", bio: "" });
const touched = reactive({});
const isComplete = ref(false);
const inputEls = {}; // 첫 오류 칸으로 이동할 때 쓰는 FormInput

const isValidPassword = (value) => /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(value);

const rules = {
  name: {
    check: (value) => /^[가-힣]{2,10}$/.test(value),
    error: "한글 2~10자로 입력해 주세요.",
    success: "올바른 이름 형식입니다.",
  },
  email: {
    check: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    error: "이메일 형식으로 입력해 주세요. 예: name@example.com",
    success: "입력값이 확인되었습니다.",
  },
  userId: {
    check: (value) => /^[a-zA-Z][a-zA-Z0-9]{3,11}$/.test(value),
    error: "영문으로 시작하는 영문·숫자 4~12자로 입력해 주세요.",
    success: "올바른 아이디 형식입니다.",
  },
  password: {
    check: isValidPassword,
    error: "영문·숫자·특수문자(!@#$%^&*)를 모두 넣어 8자 이상 입력해 주세요.",
    success: "올바른 비밀번호 형식입니다.",
  },
  passwordConfirm: {
    isReady: () => isValidPassword(values.password), // 비밀번호가 형식에 맞을 때부터 판정
    check: (value) => value === values.password,
    error: "비밀번호가 일치하지 않습니다.",
    success: "비밀번호가 일치합니다.",
  },
  bio: {
    check: (value) => value.length >= 5 && value.length <= 100,
    error: "5자 이상 100자 이하로 입력해 주세요.",
    success: "입력값이 확인되었습니다.",
  },
};

// 화면에 그릴 줄. 비밀번호는 한 줄에 입력칸이 두 개
const rows = [
  { label: "이름", names: ["name"] },
  { label: "이메일", names: ["email"], type: "email" },
  { label: "아이디", names: ["userId"] },
  { label: "비밀번호", names: ["password", "passwordConfirm"], type: "password" },
  { label: "자기소개", names: ["bio"], tag: "textarea", maxlength: 100 },
];

const names = Object.keys(rules);
const isReady = (name) => rules[name].isReady?.() ?? true;
const isValid = (name) => isReady(name) && rules[name].check(values[name]);

// 칸의 상태: ""(표시 없음), "success", "fail"
function getStatus(name) {
  if (!touched[name] || !isReady(name)) return "";
  return isValid(name) ? "success" : "fail";
}

function getMessage(name) {
  const status = getStatus(name);
  if (!status) return "";
  return status === "success" ? rules[name].success : rules[name].error;
}

// 칸을 벗어날 때부터 검증. 아직 쓰지 않은 칸은 제외
function onBlur(name) {
  if (values[name] !== "") touched[name] = true;
}

function clear() {
  isComplete.value = false;
  names.forEach((name) => {
    values[name] = "";
    touched[name] = false;
  });
}

function onSubmit() {
  names.forEach((name) => (touched[name] = true));

  const firstInvalid = names.find((name) => !isValid(name));
  if (firstInvalid) {
    inputEls[firstInvalid].focus();
    return;
  }

  clear();
  isComplete.value = true;
}
</script>

<template>
  <form
    class="form"
    novalidate
    @submit.prevent="onSubmit"
    @reset="clear"
    @focusin="isComplete = false"
    @input="isComplete = false"
  >
    <div v-for="row in rows" :key="row.label" class="form__field">
      <div>
        <label :for="`vue-${row.names[0]}`">{{ row.label }}</label>
        <FormInput
          v-for="name in row.names"
          :id="`vue-${name}`"
          :key="name"
          :ref="(el) => (inputEls[name] = el)"
          v-model="values[name]"
          :tag="row.tag"
          :type="row.type"
          :maxlength="row.maxlength"
          :status="getStatus(name)"
          :aria-describedby="`vue-${name}-error`"
          @blur="onBlur(name)"
        />
      </div>
      <span
        v-for="name in row.names"
        :id="`vue-${name}-error`"
        :key="name"
        class="form__error"
        :class="{ [`form__error--${getStatus(name)}`]: getStatus(name) }"
        role="alert"
      >{{ getMessage(name) }}</span>
    </div>

    <div class="form__actions">
      <button type="reset" class="btn btn--outline">취소</button>
      <button type="submit" class="btn">확인</button>
    </div>
    <p class="form__result" role="status">
      <template v-if="isComplete">입력이 모두 확인되었습니다. 데모라서 실제로 전송되지는 않습니다.</template>
    </p>
  </form>
</template>
