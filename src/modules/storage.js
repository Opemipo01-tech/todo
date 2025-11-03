export function saveToLocalStorage(projects) {
  localStorage.setItem("projects", JSON.stringify(projects));
}

export function loadFromLocalStorage() {
  const stored = localStorage.getItem("projects");
  return stored ? JSON.parse(stored) : [];
}
