
    const plantlist = document.querySelector("#plant-list");
    const message = document.querySelector("#message");
    const DEFAULT_IMAGE = "assets/defaultPlante.jpg";

    function creatElement(tag, text){
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }
    function createCard(plant) {
    const card = document.createElement("article");
    card.className = "plant-card";

    // if (plant.image) {
        const image = document.createElement("img");
        image.src = plant.image || DEFAULT_IMAGE;
        image.alt = plant.name;
        image.loading = "lazy";
        image.addEventListener("error", function () {
          image.src = DEFAULT_IMAGE;
        }, { once : true});
        card.append(image);
    // }
    card.append( 
        creatElement("h3", plant.name),
        creatElement("p", plant.scientificName),
        creatElement("p", "Catégorie : " + plant.category),
        creatElement("p", "Exposition : " + plant.exposition),
        creatElement("p", "Arrosage : " + plant.watering),
        creatElement("p", "Quantité : " + plant.quantity),
        creatElement("p", "Prix : " + plant.price + " DH"),
    )
    if (plant.quantity <= 5) {
        const badge = creatElement("span", "Stock critique");
        badge.className =  "badge";
        card.append(badge);
    }
    const editButton = creatElement("Button","Modifier"); 
    editButton.type ="Button"; 
    editButton.addEventListener("click", function(){ 
        startEdit(plant.id); 
    });
    card.append(editButton); 

    const deleteButton = creatElement("Button","Delete"); 
    deleteButton.type = "Button"; 
    deleteButton.addEventListener("click", function(){  
        deletePlant(plant.id); 
    });
    card.append(deleteButton); 

    return card;
  }
  function displayPlants(list) {
  plantlist.innerHTML = "";
  message.textContent = list.length === 0 ? "Aucune plante trouvée." : "";

  list.forEach(function (plant) {
    plantlist.append(createCard(plant));
  });
}
function displayKpis() {
  document.querySelector("#total-references").textContent = plants.length;
  document.querySelector("#total-quantity").textContent = getTotalQuantity();
  document.querySelector("#total-value").textContent = getTotalValue() + " DH";
}
function refreshList() {
  const visible = getVisiblePlants(
    document.querySelector("#search").value.trim().toLowerCase(),
    document.querySelector("#filter").value,
    document.querySelector("#sort").value
  );

  displayPlants(visible);

  if (visible.length === 0) {
    message.textContent = plants.length === 0
      ? "L'inventaire est vide. Ajoutez une plante."
      : "Aucune plante ne correspond à votre recherche.";
  }
}