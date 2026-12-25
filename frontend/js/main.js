import { fetchSymptomGroups, fetchSymptoms, predict } from "./api.js";
import { elements } from "./dom.js";
import {
  clearResult,
  clearSelection,
  setArea,
  setGroups,
  setQuery,
  setResult,
  setSymptoms,
  state,
  toggleSymptom,
} from "./state.js";
import { renderError, renderLoading } from "./renderers/status.js";
import { renderBodyMap } from "./renderers/body_map.js";
import {
  renderPicker,
  renderSelected,
  renderSymptoms,
  renderTabs,
} from "./renderers/symptom_picker.js";
import { renderReport } from "./renderers/report.js";

function renderAll() {
  renderBodyMap(state, pickArea);
  renderTabs(state, pickArea);
  renderSymptoms(state, toggleSelected);
  renderSelected(state, toggleSelected);
}

function pickArea(area) {
  setArea(area);
  setQuery("");
  elements.search.value = "";
  renderPicker();
  renderAll();
}

function toggleSelected(symptomId) {
  toggleSymptom(symptomId);
  clearResult();
  renderPicker();
  renderAll();
}

async function handlePredict() {
  if (!state.selected.size) {
    renderError("Select at least one symptom.");
    return;
  }

  renderError("");
  renderLoading(true, state.selected.size);
  try {
    const result = await predict([...state.selected]);
    setResult(result);
    renderReport(state);
  } catch (error) {
    renderError(error.message || "Unable to connect to the backend.");
  } finally {
    renderLoading(false, state.selected.size);
  }
}

async function initialize() {
  renderLoading(true, state.selected.size);
  try {
    const [symptomData, groupData] = await Promise.all([
      fetchSymptoms(),
      fetchSymptomGroups(),
    ]);
    setSymptoms(symptomData.symptoms);
    setGroups(groupData);
    renderPicker();
    renderAll();
  } catch (error) {
    renderError(error.message || "Unable to load symptoms.");
  } finally {
    renderLoading(false, state.selected.size);
  }
}

elements.search.addEventListener("input", () => {
  setQuery(elements.search.value);
  renderSymptoms(state, toggleSelected);
});

elements.checkButton.addEventListener("click", handlePredict);

elements.clearButton.addEventListener("click", () => {
  clearSelection();
  clearResult();
  renderPicker();
  renderAll();
});

elements.backButton.addEventListener("click", () => {
  clearResult();
  renderPicker();
  renderAll();
});

initialize();
