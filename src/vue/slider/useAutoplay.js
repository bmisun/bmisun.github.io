import { ref, watchEffect } from "vue";

// 자동재생: 두 슬라이더가 같이 씀. next는 시간이 될 때마다 부를 이동 함수
export function useAutoplay(props, next) {
  const isAuto = ref(props.autoplay); // 사용자가 재생을 원하는지
  const isHover = ref(false);

  // 재생을 원하고 마우스가 밖에 있을 때만 타이머를 켬. 둘 중 하나가 바뀌면 이전 타이머를 지우고 다시 판단
  watchEffect((onCleanup) => {
    if (!isAuto.value || isHover.value) return;
    const timer = setInterval(next, props.interval);
    onCleanup(() => clearInterval(timer));
  });

  function toggleAuto() {
    isAuto.value = !isAuto.value;
    if (isAuto.value) isHover.value = false; // 재생 버튼을 누르면 마우스가 위에 있어도 바로 시작
  }

  // 터치는 손을 떼도 마우스가 올라간 상태로 남을 수 있어 마우스일 때만 멈춤
  function onPointerEnter(event) {
    isHover.value = event.pointerType === "mouse";
  }

  function onPointerLeave() {
    isHover.value = false;
  }

  return { isAuto, toggleAuto, onPointerEnter, onPointerLeave };
}
