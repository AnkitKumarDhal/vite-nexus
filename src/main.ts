import { getFiltered } from "./state/index.js";
import { createCard } from "./components/card.js";
import { setupSearch } from "./components/search.js";
import { setupSort } from "./components/sort.js";
import { setupTabs } from "./components/tabs.js";
import { loadNotices } from "./api/notices.js";
import { notices } from "./state/index.js";
import { toggleSave } from "./state/index.js";
import { deleteNotice } from "./state/index.js";
import { setupModal } from "./components/modal.js";
import "./style.css";
import type { AsyncState, Notice } from "./types/index.js";

const list = document.querySelector("#list") as HTMLElement;
let fetchState: AsyncState<Notice[]> = { status: "idle" };

const render = () => {
  list.textContent = "";

  if (fetchState.status === "loading") {
    const skel1 = document.createElement("div");
    skel1.classList.add("skeleton");

    const skel2 = document.createElement("div");
    skel2.classList.add("skeleton");

    const skel3 = document.createElement("div");
    skel3.classList.add("skeleton");

    list.append(skel1, skel2, skel3);
    return;
  }

  if (fetchState.status === "error") {
    const errorMsg = document.createElement("p");
    errorMsg.textContent = "Failed to load notices";
    const retryBtn = document.createElement("button");
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", () => void initApp());
    list.append(errorMsg, retryBtn);
    return;
  }

  if (fetchState.status === "success") {
    const filtered = getFiltered();

    if (filtered.length === 0) {
      const emptyNotices = document.createElement("p");
      emptyNotices.textContent = "No notices match your filters...";
      list.appendChild(emptyNotices);
      return;
    }

    filtered.forEach((notice) => list.appendChild(createCard(notice)));
  }
};

async function initApp() {
  fetchState = { status: "loading" };
  render();

  try {
    const data = await loadNotices();
    notices.length = 0;
    notices.push(...data);
    fetchState = { status: "success", data };
    render();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    fetchState = { status: "error", error: message };
    render();
  }
}

const theme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", theme);
const themeBtn = document.querySelector("#theme-toggle") as HTMLElement;
themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
themeBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  themeBtn.textContent = newTheme === "light" ? "🌙" : "☀️";
  localStorage.setItem("theme", newTheme);
  document.documentElement.setAttribute("data-theme", newTheme);
});

list.addEventListener("click", (e: Event) => {
  const target = e.target as HTMLElement;
  const card = target.closest(".notice-card") as HTMLElement;
  if (!card) return;
  const id = String(card.dataset.id);

  if (target.closest(".bookmark-btn")) {
    toggleSave(id);
    render();
  }

  if (target.closest(".read-more-btn")) {
    const body = card.querySelector(".notice-body");
    if (!body) return;
    const isCollapsed = body.classList.contains("line-clamp-3");
    body.classList.toggle("line-clamp-3");
    target.textContent = isCollapsed ? "Read More" : "See less";
    target.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
  }

  if (target.closest(".delete-btn")) {
    deleteNotice(id);
    render();
  }
});

setupTabs(render);
setupSearch(render);
setupSort(render);

const { showModal } = setupModal(render);
const addBtn = document.querySelector("#add-button") as HTMLElement;
addBtn.addEventListener("click", showModal);

void initApp();
