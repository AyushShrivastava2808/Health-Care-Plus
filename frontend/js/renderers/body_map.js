import { areaDetails, bodyShapes } from "../constants.js";
import { clearElement, createSvgElement, elements } from "../dom.js";

export function renderBodyMap(state, onPick) {
  clearElement(elements.bodyRegions);

  Object.entries(bodyShapes).forEach(([area, shapes]) => {
    const group = createSvgElement("g", {
      tabindex: "0",
      role: "button",
      "aria-label": areaDetails[area].label,
      "aria-pressed": String(state.area === area),
    });
    group.classList.add("part");
    if (area === "general") {
      group.classList.add("general-region");
    }
    group.classList.toggle("on", state.area === area);
    shapes.forEach((shape) =>
      group.appendChild(createSvgElement(shape.tag, shape.attrs)),
    );
    group.addEventListener("click", () => onPick(area));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onPick(area);
      }
    });
    elements.bodyRegions.appendChild(group);
  });
}
