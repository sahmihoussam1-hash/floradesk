# FloraDesk

Application web de gestion de l'inventaire d'une pépinière, réalisée en HTML, CSS et JavaScript Vanilla.

> Projet en cours de développement.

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
- Messages adaptés quand l'inventaire est vide ou qu'aucune plante ne correspond.
- Interface responsive en vert forêt et crème.

## Fonctionnalités à venir

- [ ] Météo par ville avec Open-Meteo (chargement et erreurs)
- [ ] Messages adaptés (inventaire vide, aucun résultat, erreur météo)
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
├── css/style.css
├── data/plants.json
├── js/
│   ├── data.js   : données et calculs
│   ├── api.js    : chargement du JSON
│   ├── ui.js     : affichage des cartes et des indicateurs
│   ├── form.js   : ajout, modification, suppression
│   └── main.js   : démarrage de l'application
└── README.md
```

## Lancer le projet

1. Cloner le dépôt avec `git clone`, suivi du lien du dépôt.
2. Ouvrir le dossier dans VS Code.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

Sans `localStorage`, les ajouts, modifications et suppressions sont perdus après actualisation.