import { addNotice } from "../state/index.js";

export const setupModal = (render: () => void) => {
  let previousActiveElement: HTMLElement | null = null;

  const overlay = document.createElement("div");
  overlay.id = "modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "modal-title");

  const modalBox = document.createElement("div");
  modalBox.id = "modal-box";

  const headerElement = document.createElement("h2");
  headerElement.id = "modal-title";
  headerElement.textContent = "Add Notice";

  const formElement = document.createElement("form");
  formElement.id = "notice-form";
  formElement.noValidate = true;

  const titleElement = document.createElement("input");
  titleElement.id = "modal-title-input";
  titleElement.type = "text";
  titleElement.placeholder = "Title";
  titleElement.setAttribute("aria-label", "Notice title");
  titleElement.required = true;

  const titleError = document.createElement("span");
  titleError.textContent = "Title is required";
  titleError.style.display = "none";
  titleError.setAttribute("role", "alert");

  const bodyElement = document.createElement("textarea");
  bodyElement.id = "modal-body";
  bodyElement.placeholder = "Body";
  bodyElement.setAttribute("aria-label", "Notice body");
  bodyElement.maxLength = 500;
  bodyElement.required = true;

  const bodyError = document.createElement("span");
  bodyError.textContent = "Body is required";
  bodyError.style.display = "none";
  bodyError.setAttribute("role", "alert");

  const charCount = document.createElement("span");
  charCount.textContent = "0 / 500";
  charCount.id = "char-count";

  const deptElement = document.createElement("select");
  deptElement.id = "modal-dept";
  deptElement.setAttribute("aria-label", "Department");
  deptElement.required = true;

  const deptError = document.createElement("span");
  deptError.textContent = "Select a department";
  deptError.style.display = "none";
  deptError.setAttribute("role", "alert");

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select Department";
  placeholder.disabled = true;
  placeholder.selected = true;
  deptElement.appendChild(placeholder);

  const departments = ["CSE", "IT", "BioTech", "ECE", "EIE", "Comp. Engg."];
  departments.forEach((dept) => {
    const option = document.createElement("option");
    option.value = dept;
    option.textContent = dept;
    deptElement.appendChild(option);
  });

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit";
  submitBtn.type = "submit";

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.type = "button";
  cancelBtn.id = "modal-cancel";

  const titleDiv = document.createElement("div");
  titleDiv.classList.add("title-div");
  titleDiv.append(titleElement, titleError, deptElement, deptError);

  const bodyWrapper = document.createElement("div");
  bodyWrapper.classList.add("body-wrapper");
  bodyWrapper.append(bodyElement, charCount);

  const actionRow = document.createElement("div");
  actionRow.classList.add("action-row");
  actionRow.append(cancelBtn, submitBtn);

  formElement.append(titleDiv, bodyWrapper, bodyError, actionRow);

  modalBox.append(headerElement, formElement);

  overlay.appendChild(modalBox);

  document.body.appendChild(overlay);

  const getFocusable = (): NodeListOf<HTMLElement> =>
    modalBox.querySelectorAll(
      'button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ) ;

  const showModal = () => {
    previousActiveElement = document.activeElement as HTMLElement | null;
    overlay.style.display = "flex";
    titleElement.value = "";
    bodyElement.value = "";
    deptElement.value = "";
    titleError.style.display = "none";
    bodyError.style.display = "none";
    deptError.style.display = "none";
    charCount.textContent = "0 / 500";
    titleElement.focus();
  };

  const closeModal = () => {
    overlay.style.display = "none";
    if (previousActiveElement) previousActiveElement.focus();
  };

  modalBox.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const focusable = getFocusable();
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  formElement.addEventListener("submit", (e: SubmitEvent) => {
    e.preventDefault();
    const currentTitle = titleElement.value.trim();
    const currentDept = deptElement.value;
    const currentBody = bodyElement.value.trim();

    if (currentTitle === "") titleError.style.display = "block";
    if (currentDept === "") deptError.style.display = "block";
    if (currentBody === "") bodyError.style.display = "block";

    if (currentTitle && currentDept && currentBody) {
      addNotice({ title: currentTitle, body: currentBody, dept: currentDept });
      closeModal();
      render();
    }
  });

  overlay.addEventListener("click", (event: MouseEvent) => {
    if (event.target === overlay) {
      closeModal();
    }
  });

  cancelBtn.addEventListener("click", () => {
    closeModal();
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  bodyElement.addEventListener("input", () => {
    bodyElement.style.height = "auto";
    bodyElement.style.height = bodyElement.scrollHeight + "px";
    charCount.textContent = `${bodyElement.value.length} / 500`;
  });

  return { showModal };
};
