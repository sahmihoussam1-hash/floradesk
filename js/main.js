async function startApp() {
  message.textContent = "Chargement des plantes...";

  try {
    plants = await loadPlants();
    refreshList();
    displayKpis();
  } catch (error) {
    console.warn(error.message);
    message.textContent = "Impossible de charger les plantes.";
  }
}

startApp();

document.querySelector("#search").addEventListener("input", refreshList);
document.querySelector("#filter").addEventListener("change", refreshList);
document.querySelector("#sort").addEventListener("change", refreshList);