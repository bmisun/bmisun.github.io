// 진입점: 컴포넌트 초기화, 다크모드 토글, 히어로 인트로, 스크롤 등장, 목차(TOC), 헤더 높이 보정
import { setupAccordionSingle, setupAccordionMultiple } from "./components/accordion.js";
import { setupTabs } from "./components/tabs.js";
import { setupModal } from "./components/modal.js";
import { setupDropdown } from "./components/dropdown.js";
import { setupSlider } from "./components/slider.js";
import { setupFormValidation } from "./components/form-validation.js";

const FORM_COMPLETE_MESSAGE = "입력이 모두 확인되었습니다. 데모라서 실제로 전송되지는 않습니다.";

(function () {
  // 즉시실행함수로 감쌈: 개발 서버 라이브 리로드가 스크립트를 재주입하면
  // const 중복 선언과 ScrollTrigger 리셋 문제가 생김
  if (window.__portfolioMainLoaded) return;
  window.__portfolioMainLoaded = true;

document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupHeaderOffset();
  setupHeroIntro();
  setupHeroGlow();

  setupAccordionMultiple(".career");
  setupAccordionSingle(".component-demo__group--single");
  setupAccordionMultiple(".component-demo__group--multiple");
  setupTabs(".tabs:not([data-vue])"); // Vue 탭은 자체적으로 동작하므로 제외
  setupModal();
  setupDropdown();
  setupSlider(".slider:not([data-vue])"); // Vue 슬라이더는 자체적으로 동작하므로 제외
  setupFormValidation("#signup-form", getSignupRules(), { completeMessage: FORM_COMPLETE_MESSAGE });
  setupFormValidation("#signup-form-modal", getSignupRules("-modal"), {
    completeMessage: FORM_COMPLETE_MESSAGE,
  });

  setupScrollReveal();
  setupHashScrollFix();
  setupContentToc();
});

// 회원가입 폼 규칙. 모달 안 폼은 id 뒤에 붙는 접미사를 넘김
function getSignupRules(suffix = "") {
  const passwordEl = document.getElementById(`userPW${suffix}`);
  const isValidPassword = (value) =>
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(value);

  return {
    [`name${suffix}`]: {
      validate: (input) => /^[가-힣]{2,10}$/.test(input.value),
      errorMessage: "한글 2~10자로 입력해 주세요.",
      successMessage: "올바른 이름 형식입니다.",
    },
    [`email${suffix}`]: {
      errorMessage: "이메일 형식으로 입력해 주세요. 예: name@example.com",
    },
    [`userID${suffix}`]: {
      validate: (input) => /^[a-zA-Z][a-zA-Z0-9]{3,11}$/.test(input.value),
      errorMessage: "영문으로 시작하는 영문·숫자 4~12자로 입력해 주세요.",
      successMessage: "올바른 아이디 형식입니다.",
    },
    [`userPW${suffix}`]: {
      validate: (input) => isValidPassword(input.value),
      errorMessage: "영문·숫자·특수문자(!@#$%^&*)를 모두 넣어 8자 이상 입력해 주세요.",
      successMessage: "올바른 비밀번호 형식입니다.",
    },
    [`userPWconfirm${suffix}`]: {
      dependsOn: `userPW${suffix}`,
      isReady: () => isValidPassword(passwordEl.value),
      validate: (input) => input.value === passwordEl.value,
      errorMessage: "비밀번호가 일치하지 않습니다.",
      successMessage: "비밀번호가 일치합니다.",
    },
    [`bio${suffix}`]: {
      errorMessage: "5자 이상 100자 이하로 입력해 주세요.",
    },
  };
}

// sticky 헤더 실측 높이를 --header-height로 전달 (모바일/데스크톱 패딩이 달라 고정값 불가)
function setupHeaderOffset() {
  const header = document.querySelector(".app-header");
  if (!header) return;
  const sync = () => {
    document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  };
  sync();
  window.addEventListener("resize", sync);
}

// 다른 페이지에서 #앵커로 진입하면 ScrollTrigger 초기화가 스크롤을 맨 위로 되돌려서,
// load 이후 해시로 한 번 더 이동
function setupHashScrollFix() {
  if (!location.hash) return;
  window.addEventListener("load", () => {
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView();
  });
}

// 색상 전환은 GSAP 대신 CSS transition. JS는 data-theme 결정과 localStorage 저장만
function setupThemeToggle() {
  const toggle = document.querySelector("[data-theme-toggle]");
  if (!toggle) return;

  // 아이콘은 현재 테마, aria-label은 누르면 일어날 동작을 안내
  const syncLabel = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
  };
  syncLabel();

  toggle.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
    }
    syncLabel();
  });
}

function setupHeroIntro() {
  const titleEl = document.querySelector("[data-hero-title]");
  const subtitleEl = document.querySelector("[data-hero-subtitle]");
  if (!titleEl) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const words = titleEl.textContent.trim().split(/\s+/);
  titleEl.innerHTML = words
    .map((w) => `<span class="word"><span>${w}</span></span>`)
    .join(" ");

  if (typeof gsap === "undefined" || prefersReducedMotion) return;

  const inners = titleEl.querySelectorAll(".word > span");
  gsap.set(inners, { yPercent: 110 });
  if (subtitleEl) gsap.set(subtitleEl, { opacity: 0, y: 12 });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.to(inners, {
    yPercent: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.06,
  });
  if (subtitleEl) {
    tl.to(
      subtitleEl,
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", clearProps: "opacity,transform" },
      "-=0.3"
    );
  }
}

function setupHeroGlow() {
  if (typeof gsap === "undefined") return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const hero = document.querySelector(".hero");
  const glow = document.querySelector(".hero__glow");
  if (!hero || !glow) return;

  const setX = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3.out" });
  const setY = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3.out" });

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    // y축 배율(0.3)을 x축(0.5)보다 줄임: 히어로가 가로보다 세로가 좁아 위아래 경계에서 글로우가 잘려 보임
    const x = (e.clientX - rect.left - rect.width / 2) * 0.5;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    setX(x);
    setY(y);
  });
}

function setupScrollReveal() {
  if (typeof gsap === "undefined") return;
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
  const hasScrollTrigger = typeof ScrollTrigger !== "undefined";

  // 시작 지점을 "top 100%"로: 문서 끝 근처 요소(마지막 줄 카드 등)가 최대 스크롤을 넘어
  // 트리거가 영영 발동하지 않는 문제 방지
  const cards = document.querySelectorAll(".component-card");
  cards.forEach((card, i) => {
    gsap.set(card, { opacity: 0, y: 20 });
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
      delay: i * 0.05,
      clearProps: "opacity,transform",
      scrollTrigger: hasScrollTrigger
        ? { trigger: card, start: "top 100%", once: true }
        : undefined,
    });
  });

  // 경력 항목은 제목부터 차례로 등장
  const REVEAL_START = "top 100%";

  const groups = document.querySelectorAll(".career__group");
  groups.forEach((group) => {
    const heading = group.querySelector(".career__group-title");
    const items = group.querySelectorAll(".accordion__item");
    const targets = heading ? [heading, ...items] : [...items];
    if (!targets.length) return;
    gsap.set(targets, { opacity: 0, y: 20 });
    gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.08,
      clearProps: "opacity,transform",
      scrollTrigger: hasScrollTrigger
        ? { trigger: heading || group, start: REVEAL_START, once: true }
        : undefined,
    });
  });

  // 폰트·리소스 로드 후 트리거 위치 재계산 (줄바꿈 변화로 위치가 어긋나는 것 방지)
  if (hasScrollTrigger) {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());

    // body 높이 변화(FOUT 등)를 감지해 트리거 위치를 디바운스로 재계산
    if (typeof ResizeObserver !== "undefined") {
      let resizeTimer;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      ro.observe(document.body);
    }
  }
}

// 본문의 h2/h3로 목차를 만듦
function setupContentToc() {
  const toc = document.querySelector(".content-view__toc");
  const body = document.querySelector(".content-view__body");
  if (!toc || !body) return;

  const headings = [...body.querySelectorAll("h2, h3")];
  // 섹션이 하나면 목차 생략
  if (headings.length < 2) return;

  const usedIds = new Set(
    [...document.querySelectorAll("[id]")].map((el) => el.id)
  );

  const list = document.createElement("ol");
  list.className = "content-view__toc-list";

  headings.forEach((heading) => {
    if (!heading.id) {
      heading.id = slugify(heading.textContent, usedIds);
      usedIds.add(heading.id);
    }

    const item = document.createElement("li");
    item.className =
      heading.tagName === "H3"
        ? "content-view__toc-item content-view__toc-item--sub"
        : "content-view__toc-item";

    const link = document.createElement("a");
    link.className = "content-view__toc-link";
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent;

    item.appendChild(link);
    list.appendChild(item);
  });

  const label = document.createElement("p");
  label.className = "content-view__toc-heading";
  label.textContent = "이 페이지 목차";

  toc.append(label, list);
  // JS 비활성 환경에서 빈 nav가 보이지 않게 hidden으로 두다가 채운 뒤 표시
  toc.hidden = false;

  setupTocScrollSpy(headings, list);
}

function slugify(text, usedIds) {
  const base =
    text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section";

  let slug = base;
  let i = 2;
  while (usedIds.has(slug)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

function setupTocScrollSpy(headings, list) {
  if (typeof IntersectionObserver === "undefined") return;

  // --header-height 읽기 전 폴백. style.scss의 scroll-padding-top(80px)과 값을 맞춤
  const headerHeight =
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
      10
    ) || 80;

  const linkById = new Map(
    [...list.querySelectorAll(".content-view__toc-link")].map((link) => [
      link.getAttribute("href").slice(1),
      link,
    ])
  );

  const setActive = (id) => {
    linkById.forEach((link, linkId) => {
      link.classList.toggle("is-active", linkId === id);
    });
  };

  const visibleIds = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleIds.add(entry.target.id);
        } else {
          visibleIds.delete(entry.target.id);
        }
      });
      const current = headings.find((h) => visibleIds.has(h.id));
      if (current) setActive(current.id);
    },
    { rootMargin: `-${headerHeight}px 0px -70% 0px`, threshold: 0 }
  );

  headings.forEach((heading) => observer.observe(heading));
}

})();
