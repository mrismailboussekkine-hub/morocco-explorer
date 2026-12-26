<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-fond-sombre.svg">
  <img src="docs/images/logo-fond-clair.svg" alt="Morocco Explorer" width="420">
</picture>

### Suivez un fil, tissez votre voyage.

Un planificateur de voyage gratuit pour le Maroc, en français, en anglais et en arabe.

**[Voir le site](https://morocco-explorer-virid.vercel.app)** · **[Regarder la vidéo](docs/video/morocco-explorer.mp4)** · **[Lancer en local](#lancer-le-site)**

<a href="docs/video/morocco-explorer.mp4">
  <img src="docs/images/apercu.webp" alt="Extrait animé de la vidéo : les villes, le site, les fils sur la carte et le tapis de voyage" width="800">
</a>

<sub>Cliquez sur l'image pour ouvrir la vidéo complète (1 min 04).</sub>

</div>

## L'idée

La plupart des sites de voyage partent d'une liste de villes. Morocco Explorer part d'une histoire : un **fil** relie de vrais lieux autour d'un thème, comme le bleu, les caravanes ou la musique gnaoua. Vous choisissez un à trois fils, vous voyez où ils se croisent, et le site construit un itinéraire réaliste, avec le budget et la bonne saison.

> **In English:** Morocco Explorer is a free trip planner for Morocco. Pick up to three cultural threads, see where they cross on the map, and get a day-by-day itinerary with driving times, a budget and season advice. Your trip is then woven into a rug you can download. No account, no framework, no build step.

![Page d'accueil de Morocco Explorer](docs/images/accueil.webp)

## Suivez un fil

Chaque fil se dessine sur la carte. Les lieux où plusieurs fils se croisent deviennent des **nœuds**, prioritaires dans l'itinéraire.

![Le fil bleu et le fil du rythme sur la carte du Maroc](docs/images/suivez-un-fil.webp)

| | Fil | L'histoire | Étapes |
|---|---|---|---|
| <img src="docs/images/fil-bleu.svg" width="90" alt=""> | **Le fil bleu** | Un peintre, un port, une montagne : cinq bleus, cinq histoires. | Marrakech, Essaouira, Rabat, Chefchaouen, Fès |
| <img src="docs/images/fil-mains.svg" width="90" alt=""> | **Le fil des mains** | Tanner, tisser, sculpter : ceux qui fabriquent encore. | Essaouira, Marrakech, Fès, Chefchaouen |
| <img src="docs/images/fil-caravanes.svg" width="90" alt=""> | **Le fil des caravanes** | De Marrakech au désert, l'ancienne route de l'or et du sel. | Marrakech, Ouarzazate, Merzouga, Fès |
| <img src="docs/images/fil-rythme.svg" width="90" alt=""> | **Le fil du rythme** | Tambours gnaoua, conteurs et musique andalouse. | Essaouira, Marrakech, Merzouga, Fès |
| <img src="docs/images/fil-savoir.svg" width="90" alt=""> | **Le fil du savoir** | Universités, médersas et libraires. | Marrakech, Rabat, Fès |
| <img src="docs/images/fil-ocean.svg" width="90" alt=""> | **Le fil de l'océan** | Vent, ports et vagues, en descendant l'Atlantique. | Rabat, Essaouira, Agadir |
| <img src="docs/images/fil-silence.svg" width="90" alt=""> | **Le fil du silence** | Un sommet, une palmeraie, des dunes sans lumière. | Toubkal, Ouarzazate, Merzouga |

## Le tapis de voyage

<img src="docs/images/tapis.webp" alt="Tapis tissé à partir d'un itinéraire" width="230" align="right">

L'itinéraire terminé devient un tapis, dessiné nœud par nœud et téléchargeable en image. Il se lit comme un carnet de route :

- **une bande** par lieu visité ;
- **une rangée de motifs** par jour sur place ;
- **une ligne safran** par heure de route ;
- **une bordure** aux couleurs des fils suivis.

Deux voyages différents donnent deux tapis différents.

<br clear="right">

## Neuf destinations

<table>
  <tr>
    <td align="center"><img src="docs/images/arche-marrakech.webp" width="220" alt="Marrakech"><br><b>Marrakech</b><br><sub>La ville rouge qui ne dort jamais</sub></td>
    <td align="center"><img src="docs/images/arche-merzouga.webp" width="220" alt="Merzouga"><br><b>Merzouga</b><br><sub>Des dunes hautes comme des cathédrales</sub></td>
    <td align="center"><img src="docs/images/arche-chefchaouen.webp" width="220" alt="Chefchaouen"><br><b>Chefchaouen</b><br><sub>Une ville de montagne peinte en bleu</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/arche-essaouira.webp" width="220" alt="Essaouira"><br><b>Essaouira</b><br><sub>Vent, remparts et sardines grillées</sub></td>
    <td align="center"><img src="docs/images/arche-fes.webp" width="220" alt="Fès"><br><b>Fès</b><br><sub>La ville médiévale qui fonctionne encore</sub></td>
    <td align="center"><img src="docs/images/arche-toubkal.webp" width="220" alt="Toubkal"><br><b>Toubkal</b><br><sub>4 167 mètres au-dessus du Sahara</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/arche-agadir.webp" width="220" alt="Agadir"><br><b>Agadir</b><br><sub>Soleil et surf presque toute l'année</sub></td>
    <td align="center"><img src="docs/images/arche-ouarzazate.webp" width="220" alt="Ouarzazate"><br><b>Ouarzazate</b><br><sub>Là où le désert devient un plateau de cinéma</sub></td>
    <td align="center"><img src="docs/images/arche-rabat.webp" width="220" alt="Rabat"><br><b>Rabat</b><br><sub>Une capitale qui respire</sub></td>
  </tr>
</table>

## Ce que fait le site

- **Planificateur** : itinéraire jour par jour, temps de route, budget en dirhams et alertes de saison.
- **Fiches** : durée idéale, budget moyen, accès et fils qui passent par chaque lieu.
- **Recherche** par lieu, plat ou activité, dans les trois langues.
- **Quiz** qui propose une destination et un fil à suivre.
- **Guide** : plats, expressions utiles et conseils.
- **Trois langues**, avec une vraie mise en page de droite à gauche en arabe.
- **Hors ligne** et sans compte : les favoris restent dans votre navigateur.

<div align="center">
  <img src="docs/images/mobile-fr.webp" alt="Accueil sur mobile, en français" width="250">
  &nbsp;&nbsp;
  <img src="docs/images/mobile-ar.webp" alt="Carte des fils sur mobile, en arabe" width="250">
</div>

<details>
<summary><b>Plus de captures</b></summary>
<br>

![Liste des destinations](docs/images/destinations.webp)

<div align="center">
  <img src="docs/images/fiche-chefchaouen.webp" alt="Fiche de Chefchaouen" width="520">
</div>

</details>

## Lancer le site

Aucune installation, aucun serveur.

```bash
git clone https://github.com/mrismailboussekkine-hub/morocco-explorer.git
```

Ouvrez ensuite `index.html` d'un double-clic. Seul le plan des rues a besoin d'internet.

## Comment le planificateur décide

1. Il garde les lieux demandés : les nœuds d'abord, puis le reste des fils.
2. S'il reste de la place, il ajoute le lieu qui a la meilleure note (style, saison) par heure de route en plus.
3. Il teste tous les ordres de visite (7 lieux au plus) et garde le plus court.
4. Il répartit les jours, place les activités, puis calcule la route et le budget.

C'est un moteur de règles, pas une intelligence artificielle : chaque résultat s'explique.

## Technologies

HTML5, CSS3 et JavaScript sans framework. Leaflet 1.9.4 et GeoJSON (Natural Earth) pour la carte, Canvas 2D pour le tapis, API Intl pour les langues et les dates, `localStorage` pour les favoris. Polices intégrées : Jost, Cairo et Noto Kufi Arabic.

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
| `docs/` | Images et vidéo de cette page |

<details>
<summary><b>Ajouter une destination</b></summary>

1. Ajoutez un objet dans `DESTINATIONS` (`js/data.js`) en copiant un modèle existant.
2. Ajoutez ses routes dans `EDGES` (`js/planner.js`).
3. Ajoutez son motif dans `MOTIFS` (`js/rug.js`).
4. Placez deux photos dans `images/cities/` : `nom-lg.webp` (1800 px) et `nom-md.webp` (900 px).

</details>

<details>
<summary><b>Mettre en ligne</b></summary>
<br>

Le dossier se publie tel quel sur Vercel, Netlify ou GitHub Pages (Framework : Other, pas de commande de build). Dans `index.html`, remplacez ensuite `images/partage.jpg` par l'adresse complète de l'image pour l'aperçu sur les réseaux sociaux.

</details>

<details>
<summary><b>Modèle économique (projet étudiant)</b></summary>
<br>

Les montants sont des hypothèses de l'équipe : aucun partenaire, client ou revenu à ce jour.

![Business Model Canvas de Morocco Explorer](docs/images/business-model-canvas.webp)

</details>

## Limites connues

- Pas de compte, pas de réservation, pas de base de données.
- Les budgets, temps de route et saisons sont des estimations de l'équipe.
- Les lignes de la carte relient les lieux directement : ce ne sont pas les routes exactes.
- Testé sous Chromium ; pas encore sous Firefox ni Safari.

## Équipe et crédits

Projet étudiant réalisé par **Ismail, Abdellah et Abderrahman**, décembre 2026.

- Carte : [Leaflet](https://leafletjs.com), [Natural Earth](https://www.naturalearthdata.com) et, pour le plan des rues, [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Contenus : ministère du Tourisme, UNESCO, musée Yves Saint Laurent Marrakech, Archnet, Lonely Planet.
- Photos : leurs auteurs ne sont pas identifiés. Droits à vérifier avant toute utilisation commerciale.
