// 폼 검증
export function setupFormValidation(formSelector, fieldRules = {}, { completeMessage } = {}) {
  const form = document.querySelector(formSelector);
  if (!form) return;
  const resultEl = form.querySelector(".form__result");

  function setupFieldValidation({ input, errorEl, isReady, validate, errorMessage, successMessage, rect, perimeterRef }) {
    let hasBeenValidated = false;

    function inputCheck(v) {
      const wasEmpty = errorEl.innerText === "";
      if (!v) {
        input.setAttribute("aria-invalid", "true");
        errorEl.innerText = errorMessage;
        errorEl.classList.remove("form__error--success");
        errorEl.classList.add("form__error--fail");
      } else {
        input.setAttribute("aria-invalid", "false");
        errorEl.innerText = successMessage;
        errorEl.classList.add("form__error--success");
        errorEl.classList.remove("form__error--fail");
      }
      if (wasEmpty) {
        gsap.fromTo(
          rect,
          { strokeDashoffset: perimeterRef.value },
          { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }
        );
      }
    }

    function clearCheck() {
      input.removeAttribute("aria-invalid");
      errorEl.innerText = "";
      errorEl.classList.remove("form__error--success", "form__error--fail");
      gsap.killTweensOf(rect);
      rect.style.strokeDashoffset = perimeterRef.value;
    }

    function forceValidate() {
      hasBeenValidated = true;

      // 검증할 준비가 안 된 필드는 표시 없이 미통과로 처리
      if (!isReady()) {
        clearCheck();
        return false;
      }

      const isValid = validate(input);
      inputCheck(isValid);
      return isValid;
    }

    // 이미 검증한 필드만 다시 검증
    function revalidate() {
      if (hasBeenValidated) forceValidate();
    }

    function reset() {
      hasBeenValidated = false;
      clearCheck();
    }

    input.addEventListener("blur", () => {
      // 아직 쓰지 않은 칸은 제출할 때만 검증
      if (!hasBeenValidated && input.value === "") return;
      forceValidate();
    });

    input.addEventListener("input", revalidate);

    return { forceValidate, revalidate, reset, input };
  }

  // perimeter를 객체로 전달: 리사이즈 때 갱신한 값이 기존 클로저에도 반영되도록
  function syncBorderSize(input, svg, rect, perimeterRef) {
    const w = input.offsetWidth;
    const h = input.offsetHeight;

    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    // display:none 안의 폼은 offsetWidth가 0이라 음수가 되지 않도록 보정
    rect.setAttribute("width", Math.max(0, w - 2));
    rect.setAttribute("height", Math.max(0, h - 2));
    rect.setAttribute("x", 1);
    rect.setAttribute("y", 1);

    const perimeter = rect.getTotalLength();
    rect.style.strokeDasharray = perimeter;
    rect.style.strokeDashoffset = perimeter;
    if (perimeterRef) perimeterRef.value = perimeter;

    return perimeter;
  }

  function wrapWithBorderSVG(input) {
    const wrap = document.createElement("div");
    wrap.className = "form__input-wrap";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "form__input-border");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");

    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("rx", 4);
    svg.appendChild(rect);
    wrap.appendChild(svg);

    const perimeterRef = { value: 0 };
    syncBorderSize(input, svg, rect, perimeterRef);
    return { svg, rect, perimeterRef };
  }

  const fields = form.querySelectorAll("input, textarea");
  const validators = [];
  const borderEntries = [];
  const defaultRule = {
    isReady: () => true,
    validate: (input) => input.checkValidity(),
    errorMessage: "입력값을 확인해주세요.",
    successMessage: "입력값이 확인되었습니다.",
  };

  fields.forEach((field) => {
    const rule = fieldRules[field.id];
    const errorEl = document.getElementById(field.getAttribute("aria-describedby"));

    const { svg, rect, perimeterRef } = wrapWithBorderSVG(field);

    const validator = setupFieldValidation({
      input: field,
      errorEl: errorEl,
      ...defaultRule,
      ...(rule || {}),
      rect,
      perimeterRef,
    });

    validators.push(validator);
    if (rule && rule.dependsOn) {
      document.getElementById(rule.dependsOn).addEventListener("input", validator.revalidate);
    }
    borderEntries.push({ input: field, svg, rect, perimeterRef });
  });

  // display:none 조상(모달) 안의 폼은 셋업 시 크기가 0이라,
  // ResizeObserver로 실제 크기가 잡힐 때 SVG 테두리를 한 번 다시 맞춤
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (form.offsetWidth === 0) return;
      borderEntries.forEach(({ input, svg, rect, perimeterRef }) => {
        syncBorderSize(input, svg, rect, perimeterRef);
      });
      ro.disconnect();
    });
    ro.observe(form);
  }

  form.addEventListener("reset", () => validators.forEach((v) => v.reset()));

  // 다시 입력하거나 취소하면 완료 문구를 지움
  if (resultEl) {
    ["input", "focusin", "reset"].forEach((type) => {
      form.addEventListener(type, () => {
        resultEl.innerText = "";
      });
    });
  }

  form.addEventListener("submit", (e) => {
    const results = validators.map((v) => v.forceValidate());
    const failIndex = results.indexOf(false);

    if (failIndex !== -1) {
      validators[failIndex].input.focus();
      e.preventDefault();
      return;
    }

    // 완료 문구가 있으면 전송하지 않고 문구만 표시
    if (completeMessage && resultEl) {
      e.preventDefault();
      form.reset();
      resultEl.innerText = completeMessage;
    }
  });
}
