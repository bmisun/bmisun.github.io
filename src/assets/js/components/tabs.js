// 탭
export function setupTabs(selector = ".tabs") {
  function setupTab(tabEl) {
    const tabs = Array.from(tabEl.querySelectorAll(".tabs__tab"));
    const panels = new Map();
    tabs.forEach((tab) => {
      const panelId = tab.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      panels.set(tab, panel);
    });

    let activeTab = tabEl.querySelector('[aria-selected="true"]');
    let activePanel = panels.get(activeTab);

    const tabList = tabEl.querySelector(".tabs__list");
    const indicator = document.createElement("div");
    indicator.className = "tabs__indicator";
    indicator.setAttribute("aria-hidden", "true");
    tabList.appendChild(indicator);

    function moveIndicator(tab) {
      gsap.to(indicator, {
        x: tab.offsetLeft,
        width: tab.offsetWidth,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    // 탭이 한 줄에 다 들어가지 않을 때, 선택된 탭이 가운데 오도록 목록을 넘김
    function scrollToTab(tab, behavior) {
      const left = tab.offsetLeft - (tabList.clientWidth - tab.offsetWidth) / 2;
      tabList.scrollTo({ left, behavior });
    }

    gsap.set(indicator, { x: activeTab.offsetLeft, width: activeTab.offsetWidth });

    // 처음과 목록 폭이 바뀔 때 실행됨
    new ResizeObserver(() => scrollToTab(activeTab, "auto")).observe(tabList);

    tabEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".tabs__tab");
      if (!tab) return;
      if (tab.getAttribute("aria-selected") !== "true") {
        activeTab.setAttribute("aria-selected", "false");
        activePanel.hidden = true;
        activeTab = tab;
        tab.setAttribute("aria-selected", "true");
        activePanel = panels.get(activeTab);
        activePanel.hidden = false;
        moveIndicator(tab);
        scrollToTab(tab, "smooth");
      }
    });

    tabEl.addEventListener("keydown", (e) => {
      const tab = e.target.closest(".tabs__tab");
      if (!tab) return;
      const idx = tabs.indexOf(tab);
      const nextIdx = (idx + 1) % tabs.length;
      const prevIdx = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        tabs[nextIdx].focus();
        tabs[nextIdx].click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        tabs[prevIdx].focus();
        tabs[prevIdx].click();
      }
    });
  }

  document.querySelectorAll(selector).forEach(setupTab);
}
