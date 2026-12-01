async function startApp() {
    message.textContent = "Chargement des plantes...";

    try {
        const loadedPlants = await loadPlants();
        // ici bach f le stock totale manhsbch les plantes avec une quantite = 0 
        plants = loadedPlants.filter(function (plants) {
            return Number(plants.quantity) > 0;
        });
        displayPlants(plants);
        displayKpis();
    } catch (error) {
        console.warn(error.message);
        message.textContent = "Impossible de charger les plantes.";
    }
}
startApp();