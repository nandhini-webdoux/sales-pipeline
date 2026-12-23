
const STORAGE_KEY = "sales-pipeline-leads";

export function saveLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

export function getSavedLeads() {
  const savedLeads = localStorage.getItem(STORAGE_KEY);

  return savedLeads ? JSON.parse(savedLeads) : null;
}

export function clearSavedLeads() {
  localStorage.removeItem(STORAGE_KEY);
}
