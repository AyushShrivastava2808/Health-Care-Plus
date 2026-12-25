import { emergencySymptoms } from "../constants.js";
import {
  clearElement,
  createElement,
  elements,
  formatDiseaseLabel,
} from "../dom.js";

export function renderReport(state) {
  elements.picker.hidden = true;
  elements.report.hidden = false;
  elements.tray.hidden = true;

  const result = state.result;
  const topMatch = result.top_predictions?.[0];
  const score = topMatch?.score ?? 0;
  const information = result.disease_information || {};
  const circumference = 2 * Math.PI * 52;
  const progress = Math.max(0, Math.min(100, score));

  elements.ringProgress.style.strokeDasharray = String(circumference);
  elements.ringProgress.style.strokeDashoffset = String(
    circumference * (1 - progress / 100),
  );
  elements.scoreText.textContent = `${progress}%`;
  elements.diseaseName.textContent =
    information.display_name || formatDiseaseLabel(result.predicted_disease);
  elements.specialist.textContent =
    information.recommended_specialist || "General Physician";
  elements.description.textContent =
    information.description ||
    "No detailed information is available for this condition.";
  elements.disclaimer.textContent =
    result.disclaimer ||
    "This tool is for education only and is not a medical diagnosis.";

  elements.weakNotice.hidden = score >= 40;

  clearElement(elements.precautions);
  const precautionItems =
    information.precautions
      ?.split(";")
      .map((item) => item.trim())
      .filter(Boolean) || [];
  if (!precautionItems.length) {
    precautionItems.push("Consult a qualified healthcare professional.");
  }
  precautionItems.forEach((item) =>
    elements.precautions.appendChild(createElement("li", "", item)),
  );

  clearElement(elements.matches);
  (result.top_predictions || []).forEach((match, index) => {
    const row = createElement("div", "match");
    row.style.setProperty("--w", `${Math.max(0, match.score)}%`);
    row.appendChild(
      createElement(
        "span",
        "",
        `${index + 1}. ${formatDiseaseLabel(match.disease)}`,
      ),
    );
    row.appendChild(createElement("i"));
    row.appendChild(createElement("b", "", `${match.score}%`));
    elements.matches.appendChild(row);
  });

  const selectedEmergency = [...state.selected].some((symptomId) =>
    emergencySymptoms.has(symptomId),
  );
  const topEmergency =
    topMatch &&
    (topMatch.disease === "Heart attack" ||
      topMatch.disease === "Paralysis (brain hemorrhage)");
  elements.urgentNotice.hidden = !(selectedEmergency || topEmergency);
}
