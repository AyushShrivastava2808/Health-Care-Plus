import { areaDetails } from "../constants.js";
import {
  clearElement,
  createElement,
  createSvgElement,
  elements,
  normalizeSearch,
} from "../dom.js";

function getFilteredSymptoms(state) {
  const query = normalizeSearch(state.query);
  if (!query) {
    return state.groups[state.area] || [];
  }
  return state.symptoms
    .filter((symptom) =>
      normalizeSearch(`${symptom.id} ${symptom.label}`).includes(query),
    )
    .map((symptom) => symptom.id);
}

function createRemoveIcon() {
  const icon = createSvgElement("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
  });
  icon.appendChild(createSvgElement("path", { d: "M6 6L18 18M18 6L6 18" }));
  return icon;
}

export function renderTabs(state, onPick) {
  clearElement(elements.tabs);
  Object.entries(areaDetails).forEach(([area, details]) => {
    const button = createElement("button", "", details.label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(state.area === area));
    button.addEventListener("click", () => onPick(area));

    const selectedCount = (state.groups[area] || []).filter((symptomId) =>
      state.selected.has(symptomId),
    ).length;
    if (selectedCount) {
      button.appendChild(
        createElement("span", "tab-count", String(selectedCount)),
      );
    }
    elements.tabs.appendChild(button);
  });
}

export function renderSymptoms(state, onToggle) {
  clearElement(elements.list);
  const visibleIds = getFilteredSymptoms(state);
  const labelsById = new Map(
    state.symptoms.map((symptom) => [symptom.id, symptom.label]),
  );

  elements.title.textContent =
    state.query === "" ? areaDetails[state.area].label : "Search results";
  elements.categoryDescription.textContent =
    state.query === ""
      ? areaDetails[state.area].description
      : "Symptoms matching your search across all body areas.";
  elements.categoryCount.textContent =
    visibleIds.length === 1 ? "1 symptom" : `${visibleIds.length} symptoms`;

  if (!visibleIds.length) {
    elements.list.textContent = "No symptom matches your search.";
    return;
  }

  visibleIds.forEach((symptomId) => {
    const button = createElement(
      "button",
      "symptom-card",
      labelsById.get(symptomId) || symptomId,
    );
    button.type = "button";
    button.setAttribute("aria-pressed", String(state.selected.has(symptomId)));
    button.addEventListener("click", () => onToggle(symptomId));
    elements.list.appendChild(button);
  });
}

export function renderSelected(state, onToggle) {
  clearElement(elements.chosen);
  const labelsById = new Map(
    state.symptoms.map((symptom) => [symptom.id, symptom.label]),
  );

  state.selected.forEach((symptomId) => {
    const button = createElement(
      "button",
      "selected-chip",
      labelsById.get(symptomId) || symptomId,
    );
    button.type = "button";
    button.setAttribute(
      "aria-label",
      `Remove ${labelsById.get(symptomId) || symptomId}`,
    );
    button.appendChild(createRemoveIcon());
    button.addEventListener("click", () => onToggle(symptomId));
    elements.chosen.appendChild(button);
  });

  elements.count.textContent =
    state.selected.size === 0
      ? "No symptoms selected"
      : `${state.selected.size} selected`;
  elements.checkButton.disabled = state.selected.size === 0;
  elements.clearButton.disabled = state.selected.size === 0;
}

export function renderPicker() {
  elements.report.hidden = true;
  elements.picker.hidden = false;
  elements.tray.hidden = false;
}
