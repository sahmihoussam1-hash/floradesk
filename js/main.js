async function startApp() {
    message.textContent = "Chargement des plantes...";

    try {
        plants = await loadPlants();
        displayPlants(plants);
        displayKpis();
    } catch (error) {
        console.warn(error.message);
        message.textContent = "Impossible de charger les plantes.";
    }
}
startApp();