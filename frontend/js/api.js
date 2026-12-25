async function fetchJson(url, options) {
  const response = await fetch(url, options);
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }
  if (!response.ok) {
    throw new Error(data.message || "The backend request failed.");
  }
  return data;
}

export function fetchSymptoms() {
  return fetchJson("/symptoms");
}

export function fetchSymptomGroups() {
  return fetchJson("/data/symptom_groups.json");
}

export function predict(symptoms) {
  return fetchJson("/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms }),
  });
}
