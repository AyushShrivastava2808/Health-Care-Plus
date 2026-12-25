export const elements = {
  search: document.getElementById("search"),
  backButton: document.getElementById("back"),
  tray: document.querySelector(".tray"),
  bodyRegions: document.getElementById("bodyRegions"),
  tabs: document.getElementById("tabs"),
  title: document.getElementById("title"),
  categoryDescription: document.getElementById("categoryDescription"),
  categoryCount: document.getElementById("categoryCount"),
  list: document.getElementById("list"),
  picker: document.getElementById("picker"),
  report: document.getElementById("report"),
  chosen: document.getElementById("chosen"),
  count: document.getElementById("count"),
  checkButton: document.getElementById("check"),
  clearButton: document.getElementById("clear"),
  status: document.getElementById("status"),
  urgentNotice: document.getElementById("urgentNotice"),
  ringProgress: document.getElementById("ringProgress"),
  scoreText: document.getElementById("scoreText"),
  diseaseName: document.getElementById("diseaseName"),
  specialist: document.getElementById("specialist"),
  weakNotice: document.getElementById("weakNotice"),
  description: document.getElementById("description"),
  precautions: document.getElementById("precautions"),
  matches: document.getElementById("matches"),
  disclaimer: document.getElementById("disclaimer"),
};

export function clearElement(element) {
  element.replaceChildren();
}

export function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

export function createSvgElement(tagName, attributes) {
  const element = document.createElementNS(
    "http://www.w3.org/2000/svg",
    tagName,
  );
  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, value),
  );
  return element;
}

export function normalizeSearch(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function formatDiseaseLabel(disease) {
  const clean = String(disease).trim();
  const overrides = {
    "Peptic ulcer diseae": "Peptic ulcer disease",
    Varicoseveins: "Varicose veins",
  };
  return overrides[clean] || clean;
}
