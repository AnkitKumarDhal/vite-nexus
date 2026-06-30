import { setCurrentFilter } from "../state/index.js";
import type { NoticeFilter } from "../types/index.js";

export const setupTabs = (render: () => void) => {
  const tablist = document.querySelector("#department-filters") as HTMLElement;
  const tabs = tablist.querySelectorAll('[role="tab"]');

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => {
        b.classList.remove("tab-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("tab-active");
      btn.setAttribute("aria-selected", "true");
      setCurrentFilter((btn.textContent as NoticeFilter) ?? "All");
      render();
    });
  });

  const active = tablist.querySelector('[aria-selected="true"]');
  if (active) active.classList.add("tab-active");
};
