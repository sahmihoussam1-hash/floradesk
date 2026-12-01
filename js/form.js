const plantForm = document.querySelector("#plant-form");
const fieldIds = ["name", "category", "exposition", "watering", "quantity", "price", "image"];

function getValue(id) {
  return document.querySelector("#" + id).value.trim();
}

function getError(id) {
  const value = getValue(id);

  if (id === "name" && !/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,49}$/.test(value)) {
    return "Nom : 2 à 50 lettres.";
  }
  if ((id === "category" || id === "exposition" || id === "watering") && value === "") {
    return "Faites un choix.";
  }
  if (id === "quantity" && !/^\d+$/.test(value)) {
    return "Quantité : un nombre entier (0 ou plus).";
  }
  if (id === "price" && (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0)) {
    return "Prix : un nombre supérieur à 0.";
  }
  if (id === "image" && value !== "" && !/^https?:\/\/\S+$/.test(value)) {
    return "L'adresse doit commencer par http:// ou https://";
  }
  return "";
}

function validateField(id) {
  const error = getError(id);
  document.querySelector("#" + id + "-error").textContent = error;
  document.querySelector("#" + id).setAttribute("aria-invalid", error !== "");
  return error === "";
}

function readPlant() {
  return {
    id: crypto.randomUUID(),
    name: getValue("name"),
    scientificName: getValue("scientific-name"),
    category: getValue("category"),
    exposition: getValue("exposition"),
    watering: getValue("watering"),
    quantity: Number(getValue("quantity")),
    price: Number(getValue("price")),
    image: getValue("image")
  };
}

plantForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const results = fieldIds.map(validateField);
  if (results.includes(false)) {
    return;
  }

  plants.unshift(readPlant());
  displayPlants(plants);
  displayKpis();
  plantForm.reset();
});

fieldIds.forEach(function (id) {
  document.querySelector("#" + id).addEventListener("input", function () {
    validateField(id);
  });
});