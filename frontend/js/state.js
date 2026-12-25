export const state = {
  symptoms: [],
  groups: {},
  selected: new Set(),
  query: "",
  area: "general",
  result: null,
};

export function setSymptoms(symptoms) {
  state.symptoms = symptoms;
}

export function setGroups(groups) {
  state.groups = groups;
}

export function setQuery(query) {
  state.query = query;
}

export function setArea(area) {
  state.area = area;
}

export function toggleSymptom(symptomId) {
  if (state.selected.has(symptomId)) {
    state.selected.delete(symptomId);
  } else {
    state.selected.add(symptomId);
  }
  state.result = null;
}

export function clearSelection() {
  state.selected.clear();
  state.result = null;
}

export function clearResult() {
  state.result = null;
}

export function setResult(result) {
  state.result = result;
}
