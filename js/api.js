async function loadPlants() {
  const response = await fetch("data/plants.json");

  if (!response.ok) {
    throw new Error("Fichier introuvable");
  }

  const data = await response.json();
  return data.plants;
}