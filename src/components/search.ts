import { setCurrentSearch } from "../state/index.js";
import { debounce } from "../utils/index.js";

export const setupSearch = (render: () => void) => {
  const inp = document.querySelector("#search") as HTMLInputElement;
  inp.addEventListener(
    "input",
    debounce(() => {
      setCurrentSearch(inp.value);
      render();
    }, 300),
  );
};
