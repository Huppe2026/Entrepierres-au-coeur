# Guide de mise à jour — « Entrepierres au cœur »

Guide pratique pour modifier le site sans toucher au code complexe :
ajouter des documents, changer les textes, les couleurs ou les photos.

---

## 1. Vue d'ensemble : quel fichier pour quoi ?

| Ce que je veux modifier | Fichier à ouvrir |
|---|---|
| Textes de l'accueil (titre, présentation, chiffres) | `index.html` |
| Textes de la page Archives (titres de sections, introduction) | `archives.html` |
| Textes de la page Architecture & paysages | `architecture.html` |
| Textes de la page Galerie photos | `photos.html` |
| **Ajouter un document aux archives** (catalogue) | `js/data.js` |
| Ajouter / remplacer des photos | voir § 5 |
| Couleurs, polices, mise en page | `css/style.css` |
| Menu (libellés des onglets) | chaque fichier `.html` (bloc `<nav>`) |

> 💡 **Ouvrir un fichier** : clic droit → « Ouvrir avec le Bloc-notes »
> (ou VS Code si installé). **Toujours enregistrer en UTF-8** pour que les
> accents s'affichent correctement.

---

## 2. Ajouter un document d'archive

Le catalogue de la page Archives est piloté par **un seul fichier :
`js/data.js`**. Chaque document y est une entrée du tableau `ARCHIVES`.

### Étape 1 — déposer le fichier
Copiez le document dans `site/documents/`.
Convention utilisée : un sous-dossier par nature
(`bulletins/`, `pv/`, `presse/`, `photos/`). Exemple :
`site/documents/pv/pv-2019-03-14.pdf`.

### Étape 2 — déclarer l'entrée dans `js/data.js`
Ouvrez `js/data.js`, copiez un bloc existant du même type et collez-le
avant le `];` final, en adaptant :

```js
{
  cat: "bulletin",        // photo | bulletin | pv | presse
  title: "Titre du document",
  date: "Mars 2019",
  status: "en ligne",      // ou "à numériser" si rien n'est encore disponible
  desc: "Description courte : contenu, contexte, intérêt.",
  link: "documents/pv/pv-2019-03-14.pdf",   // ou null si pas encore en ligne
  tags: "conseil délibération 2019"           // mots-clés pour la recherche
},
```

Règles simples :
- **une virgule** entre chaque entrée, **pas de virgule** après la dernière ;
- les champs entre guillemets doubles `"..."` ;
- `tags` sert à la recherche : mettez toutes les variantes (noms de rues,
  dates, personnes) ;
- `status: "à numériser"` affiche un badge distinct : utile pour signaler
  un document attendu mais pas encore disponible.

### Étape 3 — vérifier
Rafraîchissez `http://localhost:8000/archives.html` : le document doit
apparaître dans le catalogue, filtrable par sa nature et trouvable par
la recherche.

---

## 3. Changer un texte de l'interface

Les textes des pages sont écrits **directement dans le fichier HTML** de
la page concernedée. Cherchez le texte avec `Ctrl+F` dans le fichier,
modifiez-le, enregistrez, puis rafraîchissez le navigateur (`F5`).

Points d'attention :
- **ne pas effacer les balises** qui entourent le texte :
  `<h1>…</h1>`, `<p>…</p>`, `<a href="…">…</a>` ;
- le lien d'un bouton se change dans l'attribut `href="…"` ;
- le titre de l'onglet du navigateur se change dans `<title>` (ligne 6
  de chaque page) ;
- les libellés du menu se trouvent dans le bloc `<nav>` de chaque page :
  si vous changez un libellé, faites-le **sur les 4 pages** pour rester
  cohérent.

### Champs spéciaux
- **Statistiques de l'accueil** (nombre d'habitants, etc.) : texte dans
  `index.html`, section « stats ».
- **Appel à contribution** : `index.html#contribuer`.
- **Labels des filtres des archives** (« Vieilles photos », « Bulletin
  communal »…) : en tête de `js/main.js`, objet `CAT_LABELS`.

---

## 4. Changer les couleurs et la police

Tout est centralisé en haut de `css/style.css`, dans le bloc `:root` :

```css
--lavender: #8e7cc3;      /* couleur lavande principale */
--gold:     #d9a441;       /* ocre / doré */
--olive:    #6f7d4f;       /* vert olive */
--terracotta: #b56a4c;     /* terre cuite */
--ink:      #2e2a25;       /* couleur du texte */
--cream:    #f6f1e7;       /* fond de page */
--serif: Georgia, …;        /* police des titres */
--sans:  "Segoe UI", …;    /* police des textes */
```

Modifier une valeur ici suffit : tout le site suit (boutons, liens,
survol, badges…). Pour une couleur, indiquez le code hexadécimal
(`#rrggbb`), trouvable sur Google en cherchant « couleur + nom ».

---

## 5. Ajouter ou changer des photos

### Ajouter de nouvelles photos au dossier source
1. Copiez vos nouvelles images (JPG) dans `C:\Users\cheil\Desktop\Photos Entrepierres`.
   **Nommez-les clairement** : le début du nom de fichier détermine
   l'album (ex. `mezien_fontaine.jpg` → album Mézien).
2. Relancez le script de traitement depuis la racine du projet :
   ```
   python process_photos.py
   ```
   Il régénère les miniatures (640 px), les versions pleine vue (1800 px),
   les noms normalisés et le fichier `js/photos-data.js` (liste des albums).
3. Rafraîchissez `photos.html`.

> ⚠️ Le script écrase `site/photos/` et `js/photos-data.js` : les
> modifications faites **à la main** dans ces deux dossiers sont perdues.
> Modifiez toujours la source (fichiers sur le Bureau + script) puis
> régénérez.

### Changer le titre ou la description d'un album
Le titre et l'introduction de chaque album sont dans
`js/photos-data.js` (objets `"title"` et `"intro"`). Ces champs sont
régénérés par le script ; pour un changement définitif, ajustez la
partie correspondante de `process_photos.py` (fonction de regroupement
des albums) avant de relancer.

### Remplacer une photo
Remplacez simplement le fichier sur le Bureau (même nom), puis
relancez `python process_photos.py`.

---

## 6. Prévisualisation en local

1. Ouvrir un terminal dans le dossier du projet (`C:\Users\cheil\Documents\bionic\Entrepierres`).
2. Lancer le serveur :
   ```
   cd site && python -m http.server 8000
   ```
3. Ouvrir <http://localhost:8000> dans le navigateur.
4. Après chaque modification : enregistrer le fichier puis `F5` dans le
   navigateur. (Si un écran blanc apparaît, c'est une erreur de syntaxe
   dans un fichier modifié — annuler la dernière modification.)

---

## 7. Mettre en ligne

Tout le dossier `site/` est autonome (aucune dépendance, aucune base de
données). Pour publier :

- **Dépôt complet** : copier le dossier `site/` sur l'hébergement
  (GitHub Pages, Netlify, OVH, espace web de la mairie). Le site fonctionne
  tel quel.
- **Mise à jour ultérieure** : refaire la même copie du dossier.

⚠️ **Poids des photos** : ~5,6 Mo de miniatures + ~43,7 Mo en pleine vue.
Sur un hébergement à quota limité, demander une compression plus forte des
images `site/photos/full/` avant la mise en ligne.

---

## 8. Check-list des erreurs fréquentes

| Symptôme | Cause probable | Solution |
|---|---|---|
| Accents bizarre (Ã©, â€¦) | fichier enregistré en mauvais encodage | enregistrer en **UTF-8** |
| Page blanche | virgule ou guillemet manquant dans `data.js` | annuler la dernière modification |
| Document introuvable dans la recherche | `tags` vide ou trop court | ajouter des mots-clés |
| Photo cassée (image barrée) | nom de fichier != celui pointé par `photos-data.js` | relancer `process_photos.py` |
| Changement visible sur une seule page | texte dupliqué dans plusieurs pages | refaire la modification sur chaque page |