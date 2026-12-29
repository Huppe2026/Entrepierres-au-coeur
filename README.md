# Entrepierres au cœur — site internet

Site statique (HTML/CSS/JS, aucune dépendance) dédié à la commune d'Entrepierres (04).

## Structure

```
site/
├── index.html            Accueil : présentation, deux entrées majeures, appel à contribution
├── archives.html         Archives : catalogue filtrable (photos, bulletins, PV, presse)
├── architecture.html      Architecture & paysages : monument, relief, randos
├── css/style.css         Feuille de style unique
├── photos.html           Galerie photos : 8 albums avec visionneuse (lightbox)
├── js/data.js            Catalogue des archives (à enrichir)
├── js/photos-data.js     Listes des albums — généré par process_photos.py
├── js/photos.js          Galerie + lightbox (flèches, Échap, préchargement)
├── js/main.js            Filtres, recherche, menu mobile
├── documents/bulletins/  55 PDF : série « Entrepierres Info » n°60→112
│                        (2020-2026) + questionnaire espace de loisirs
├── photos/thumbs/        75 miniatures 640 px (grilles et lightbox)
└── photos/full/           75 images 1800 px q82 (vue pleine page)
```

## Photos

Le dossier source `Photos Entrepierres` (Bureau) a été traité par le script
`process_photos.py` à la racine du projet : normalisation des noms en ASCII
(minuscules, suffixes `_1` en cas de doublon), miniatures 640 px, versions
pleine vue 1800 px, et regroupement en 8 albums (`site/js/photos-data.js`) :
village, mézien, gâche, crépon, vallée, reliefs, avion, terroir.

Pour régénérer après ajout de photos sur le Bureau : lancer
`python process_photos.py` puis re-générer les liens d'albums.

⚠️ Poids actuel : ~5,5 Mo de miniatures + ~22 Mo en pleine vue (1500 px,
q70, compressé), plus ~40 Mo de PDF dans `documents/bulletins/` (déjà
compressés, ~3,8 Mo par bulletin en moyenne).

## Bulletins communaux

La série « Entrepierres Info » (n°60 juin 2020 → n°112 février 2026, plus les
n°113 mars 2026 et les « échos ») est en ligne depuis le dossier mairie :
55 PDF uniques dans `site/documents/bulletins/`, avec noms de fichiers ASCII
normalisés. Les trous de la série (n°1-59, 80, 82, 84-86, 88, 103-106) sont
déclarés dans le catalogue (`data.js`) sous « Série ancienne et trous de
collection », en attente de numérisation.

## Ajouter des documents aux archives

1. Déposez le fichier dans `site/documents/` (ex. `photos/`, `pv/`).
2. Ajoutez une entrée dans `site/js/data.js` :

```js
{
  cat: "photo",            // photo | bulletin | pv | presse
  title: "Titre",
  date: "Période",
  status: "en ligne",      // ou "à numériser"
  desc: "Description courte.",
  link: "documents/photos/xxx.jpg",
  tags: "mots-clés recherche"
}
```

Le catalogue (`archives.html`) se met à jour automatiquement : filtres par
nature + recherche plein texte sur titre, date, description et tags.

## Prévisualisation

Depuis la racine du projet :

```
cd site && python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. Le site fonctionne aussi en ouvrant
directement `site/index.html` dans un navigateur (les PDF s'ouvriront selon
les restrictions de votre navigateur en `file://`).

## Mise en ligne

Tout le dossier `site/` peut être déposé tel quel sur un hébergement statique
(GitHub Pages, Netlify, OVH, ou l'espace web de la mairie).