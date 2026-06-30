import { setCurrentSort } from "../state/index.js";
import type { NoticeSort } from "../types/index.js";

export const setupSort = (render: () => void) => {
  const sortVal = document.querySelector("#sorting") as HTMLSelectElement;
  sortVal.addEventListener("change", () => {
    setCurrentSort(sortVal.value as NoticeSort);
    render();
  });
};
