import type { Notice } from "../types/index.js";
import { saved } from "../state/index.js";
import { timeAgo } from "../utils/index.js";

export const createCard = (notice: Notice): HTMLDivElement => {
  const card = document.createElement("div");
  card.classList.add("notice-card");
  card.dataset.id = notice.id;

  const star = document.createElement("button");
  star.textContent = saved.includes(notice.id) ? "★" : "☆";
  star.classList.add("bookmark-btn", "notice-btn");
  star.setAttribute("aria-label", "Bookmark this notice");
  star.setAttribute(
    "aria-pressed",
    saved.includes(notice.id) ? "true" : "false",
  );

  const titleElement = document.createElement("h3");
  titleElement.textContent = notice.title;

  const metaRow = document.createElement("div");
  metaRow.classList.add("meta-row");

  const metaInfo = document.createElement("div");
  metaInfo.classList.add("meta-info");

  const deptElement = document.createElement("p");
  deptElement.textContent = notice.dept;
  deptElement.classList.add("notice-dept");

  const bodyElement = document.createElement("p");
  bodyElement.classList.add("notice-body", "line-clamp-3");
  bodyElement.textContent = notice.body;

  const authorElement = document.createElement("p");
  authorElement.textContent = notice.author;

  const dateElement = document.createElement("p");
  dateElement.textContent = timeAgo(notice.createdOn);

  const actionRow = document.createElement("div");
  actionRow.classList.add("action-row");

  const readMoreElement = document.createElement("button");
  readMoreElement.textContent = "Read More";
  readMoreElement.classList.add("read-more-btn", "notice-btn");
  readMoreElement.setAttribute("aria-expanded", "false");

  const deleteElement = document.createElement("button");
  deleteElement.textContent = "Delete";
  deleteElement.classList.add("delete-btn", "notice-btn");

  metaInfo.append(deptElement, authorElement, dateElement);
  metaRow.append(metaInfo, star);
  actionRow.append(readMoreElement, deleteElement);
  card.append(titleElement, metaRow, bodyElement, actionRow);

  return card;
};
