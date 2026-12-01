
    const plantlist = document.querySelector("#plant-list");
    const message = document.querySelector("#message");

    // cree un element avec son texte 
  function creatElement(tag, text){
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  // creer la carte d une plante 
  function createCard(plant) {
    const card = document.createElement("article");
    card.className = "plant-card";

    if (plant.image) {
        const image = document.createElement("img");
        image.src = plant.image;
        image.alt = plant.name;
        image.loading = "lazy";
        card.append(image);
    }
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
    const editButton = creatElement("Button","Modifier"); // creer la button
    editButton.type ="Button"; // button simple
    editButton.addEventListener("click", function(){ // au clic
        startEdit(plant.id); // on modifie cette plante
    });
    card.append(editButton); // pose le button sur la carte

    const deleteButton = creatElement("Button","Delete"); // creer la button 
    deleteButton.type = "Button"; // button simple
    deleteButton.addEventListener("click", function(){   // au clic 
        deletePlant(plant.id);   // en supprime cette plante 
    });
    card.append(deleteButton); // pose le button sur la carte 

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