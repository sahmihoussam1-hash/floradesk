let plants = [];

// aditionne les quantites de toute les plantes 
function getTotalQuantity() {
    return plants.reduce(function (total, plant) {
        return total + plant.quantity;
    }, 0);
}
// additionne quantite fois prix 
function getTotalValue() {
    return plants.reduce(function (total, plant) {
        return total + plant.quantity * plant.price;
    }, 0);
}