let plants = [];
function getTotalQuantity() {
    return plants.reduce(function (total, plant) {
        return total + plant.quantity;
    }, 0);
}
function getTotalValue() {
    return plants.reduce(function (total, plant) {
        return total + plant.quantity * plant.price;
    }, 0);
}