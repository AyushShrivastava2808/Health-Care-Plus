import { elements } from "../dom.js";

export function renderLoading(isLoading, selectedCount) {
  elements.status.textContent = isLoading ? "Checking symptoms..." : "";
  elements.checkButton.textContent = isLoading
    ? "Checking..."
    : "Check symptoms";
  elements.checkButton.disabled = isLoading || selectedCount === 0;
  elements.checkButton.setAttribute("aria-busy", String(isLoading));
}

export function renderError(message) {
  elements.status.textContent = message;
}
