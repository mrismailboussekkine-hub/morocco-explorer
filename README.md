# Morocco Explorer

Planificateur de voyage gratuit pour le Maroc. On suit un fil culturel, le site construit l'itinéraire jour par jour, puis le résume en un tapis.

## Lancer le site

Double-cliquez sur `index.html`. Aucun serveur, aucune installation. Seul le plan des rues a besoin d'internet.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page et sections |
| `css/style.css` | Tout le design (3 langues, arabe de droite à gauche, impression) |
| `js/data.js` | Destinations, quiz, plats, expressions, chiffres |
| `js/threads-data.js` | Les 7 fils culturels |
| `js/i18n.js` | Textes de l'interface en français, anglais, arabe |
| `js/threads.js` | Fonction « Suivez un fil », carte et outils de distance |
| `js/planner.js` | Moteur d'itinéraire, budget, saison, partage |
| `js/rug.js` | Tapis dessiné nœud par nœud, export en image |
| `js/map.js`, `js/geo.js` | Carte hors ligne (Leaflet, Natural Earth) |
| `js/app.js` | Portes, recherche, fiches, quiz, guide, chiffres |

## Ajouter une destination

1. Ajoutez un objet dans `DESTINATIONS` (`js/data.js`) en copiant un modèle existant.
2. Ajoutez ses routes dans `EDGES` (`js/planner.js`).
3. Ajoutez son motif dans `MOTIFS` (`js/rug.js`).
4. Placez deux photos dans `images/cities/` : `nom-lg.webp` (1800 px) et `nom-md.webp` (900 px).

## Mettre en ligne

Le dossier se publie tel quel sur Vercel, Netlify ou GitHub Pages (Framework : Other, pas de commande de build). Dans `index.html`, remplacez ensuite `images/partage.jpg` par l'adresse complète de l'image pour l'aperçu sur les réseaux sociaux.
