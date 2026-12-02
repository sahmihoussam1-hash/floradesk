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

function getVisiblePlants(searchText, category, sortValue) {
  const result = plants.filter(function (plant) {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchText) ||
      (plant.scientificName || "").toLowerCase().includes(searchText);
    const matchesCategory = category === "" || plant.category === category;
    return matchesSearch && matchesCategory;
  });

  result.sort(function (a, b) {
    if (sortValue === "name-asc") return a.name.localeCompare(b.name, "fr");
    if (sortValue === "name-desc") return b.name.localeCompare(a.name, "fr");
    if (sortValue === "price-asc") return a.price - b.price;
    if (sortValue === "price-desc") return b.price - a.price;
    if (sortValue === "quantity-asc") return a.quantity - b.quantity;
    if (sortValue === "quantity-desc") return b.quantity - a.quantity;
    return 0;
  });

  return result;
}