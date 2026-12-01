const plantForm = document.querySelector("#plant-form");
const fieldIds = ["name", "category", "exposition", "watering", "quantity", "price", "image"];

let editingIds = null; 
function startEdit(id) {
    const plant = plants.find(function (p){  
    return p.id === id; 
    }); //
    fieldIds.forEach(function (field) { 
        document.querySelector("#" + field).value = plant[field]; 
        validateField(field);                 
        });

        document.querySelector("#scientific-name").value = plant.scientificName;

        editingIds = id; 
          document.querySelector("#name").focus({ preventScroll: true }); 
          document.querySelector("#form-section").scrollIntoView();      
    }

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
    id: editingIds || crypto.randomUUID(), 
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

 const newPlant = readPlant();       
 if (editingIds === null) {           
    plants.unshift(newPlant);
    } else {
        plants = plants.map(function (p){ 
            return p.id === editingIds ? newPlant : p;   
        });
        editingIds = null;                 
    }
    displayPlants(plants);
    displayKpis();
    plantForm.reset();
});

fieldIds.forEach(function (id) {
  document.querySelector("#" + id).addEventListener("input", function () {
    validateField(id);
  });
});

function deletePlant(id){
    const confirmed = confirm("Voulez-vous vraiment supprimer cette plante ?"); 
    if (!confirmed) {  
        return;       
    }
    plants = plants.filter(function (p) {    
        return p.id !== id;      
    });

    if (editingIds === id) {  
        editingIds = null;
        plantForm.reset();
    }
    displayPlants(plants);   
    displayKpis();            
}