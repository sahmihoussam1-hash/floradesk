# FloraDesk

Application web de gestion de l'inventaire d'une pépinière, réalisée en HTML, CSS et JavaScript Vanilla.

> Projet toujours en cours de développement.

## Fonctionnalités réalisées

- Chargement des 120 plantes depuis `data/plants.json`
- Affichage en cartes, avec un badge « Stock critique » (quantité de 5 ou moins)
- Indicateurs : nombre de références, quantité totale et valeur du stock en DH
- Ajout d'une plante avec validation par Regex
- Modification d'une plante
- Suppression avec confirmation
- Recherche par nom commun et scientifique.
- Filtre par catégorie.
- Trier par nom (A-Z et Z-A),par prix et par quantité.
- Messages adaptés:chargement, inventaire vide, aucune résultat, ville introuvable, réseau coupé.
- Météo par ville avec Open-Meteo, température, vent, précipitation et conseil  d'entretien.
- Interface responsive en vert forêt et crème.

## Fonctionnalités à venir

- [ ] Tests du scénario commun (responsive, clavier, formulaire)
- [ ] Captures d'écran dans ce README

### Bonus

- [ ] Sauvegarde avec `localStorage`
- [ ] Mise en ligne de l'application

## Technologies utilisées

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- JavaScript (ES6+), sans framework
- Git et GitHub

## Structure du projet

```
floradesk/
├── index.html
├── assets/defaultPlante.jpg
├── css/style.css
├── data/plants.json
├── js/
│   ├── data.js     : données, calculs, recherche, filtre et tri
│   ├── api.js      : chargement du JSON
│   ├── ui.js       : affichage des cartes et des indicateurs
│   ├── form.js     : ajout, modification, suppression
│   ├── weather.js  : météo par ville
│   └── main.js     : démarrage de l'application
└── README.md
```


## Captures d'écran

### Vue principale
![Vue principale](assets/capture d'ecran(vue principale).png)
### Formulaire d'ajout
![Formulaire d'ajout](assets/formulaire d'ajout.png)
### Recherche, filtrage et tri
  ![Recherche filtrage et tri](assets/recherche-filtrage-tri.png)
### Vue mobile (Responsive)
  ![Vue mobile](assets/responsive(vue mobile).png)
### Modification et suppression (CRUD)
  ![Modification et suppression](assets/modification et suppression.png)

## Lancer le projet

1. Cloner le dépôt avec `git clone`, suivi du lien du dépôt.
2. Ouvrir le dossier dans VS Code.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

Une connexion Internet est nécessaire pour la météo. Sans `localStorage`, les ajouts, modifications et suppressions sont perdus après actualisation.