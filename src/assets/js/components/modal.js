// 모달
export function setupModal() {
  let activeModal = null;
  let latestFocus = null;
  let pressedEl = null;
  const focusAbles =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let focusList = [];

  document.addEventListener("mousedown", (e) => {
    pressedEl = e.target;
  });

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-modal-target]");
    const closeBtn = e.target.closest("[data-modal-close]");

    if (openBtn) {
      openModal(openBtn);
    }
    if (closeBtn) {
      closeModal();
    }
    // 배경에서 누르고 배경에서 뗐을 때만 닫음
    if (activeModal && e.target === activeModal && pressedEl === activeModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!activeModal) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    }
    if (e.key === "Tab") {
      focusTrap(e);
    }
  });

  function focusTrap(e) {
    if (!focusList.length) return;

    const first = focusList[0];
    const last = focusList[focusList.length - 1];

    const active = document.activeElement;
    const outside = !activeModal.contains(active);

    // 제목(tabindex="-1")처럼 목록에 없는 곳에서 Shift+Tab 해도 밖으로 나가지 않게 함
    if (e.shiftKey && (outside || active === first || !focusList.includes(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (outside || active === last)) {
      e.preventDefault();
      first.focus();
    }
  }

  // 스크롤바가 사라진 폭만큼 여백을 넣어 화면이 옆으로 움직이지 않게 함
  function lockScroll() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.body.style.overflow = "hidden";
  }

  function unlockScroll() {
    document.body.style.paddingRight = "";
    document.body.style.overflow = "";
  }

  function openModal(el) {
    const target = document.getElementById(el.getAttribute("data-modal-target"));
    if (!target) return;
    const modal = target.querySelector(".modal__dialog");

    activeModal = target;
    latestFocus = el;

    target.setAttribute("aria-hidden", "false");
    lockScroll();

    target.style.display = "flex";

    gsap.killTweensOf([target, modal]);
    gsap.set(target, { opacity: 0 });
    gsap.set(modal, { opacity: 0, y: 20, scale: 0.95 });

    const tl = gsap.timeline();
    tl.to(target, { opacity: 1, duration: 0.2 }).to(
      modal,
      { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.4)" },
      "-=0.1"
    );

    target.focus();

    focusList = Array.from(activeModal.querySelectorAll(focusAbles));
    const realFocus = focusList.find((el) => ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
    if (realFocus) {
      realFocus.focus();
    } else {
      const title = activeModal.querySelector(".modal__title");
      if (title) title.focus();
    }
  }

  function closeModal() {
    if (!activeModal) return;

    const modalOverlay = activeModal;
    const modal = activeModal.querySelector(".modal__dialog");

    activeModal.setAttribute("aria-hidden", "true");
    unlockScroll();

    gsap.killTweensOf([modalOverlay, modal]);
    const tl = gsap.timeline();
    tl.to(modal, { opacity: 0, y: 20, scale: 0.95, duration: 0.2, ease: "power1.in" }).to(
      modalOverlay,
      {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          modalOverlay.style.display = "none";
        },
      },
      "-=0.1"
    );

    if (latestFocus) {
      latestFocus.focus();
    }

    activeModal = null;
    latestFocus = null;
    focusList = [];
  }
}
