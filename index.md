---
title: Angéline Pinilo
---

<!--
  MODE D'EMPLOI (ce bloc est invisible sur le site)
  ------------------------------------------------
  - Un titre :         # Grand titre   /   ## Section   /   ### Sous-section
  - Un lien :          [Texte affiché](pages/ma_page.html)
  - Une image :        ![Description de l'image](image/mon_image.png)
  - Un lien vers PDF : [Voir la carte en PDF](image/mon_fichier.pdf)
  - Une liste :        commencer la ligne par "- "
  - Gras / italique :  **gras**   *italique*
  - Un séparateur :    ---   (seul sur sa ligne)
  Les lignes vides entre les paragraphes sont importantes.
  Les "TODO" sont à remplacer par ton contenu.
-->

# Angéline Pinilo

TODO : une ou deux phrases de présentation (métier, spécialités : cartographie, SIG, QGIS…).

## Sommaire

- [Géocodage](#géocodage)

<!-- 
- [Cartes thématiques](#cartes-thématiques)
  - [Cartes bivariées](#cartes-bivariées)
- [Cartes interactives](#cartes-interactives)
  - [Transports avec Mapbox](#transports-avec-mapbox)
- [Automatisation](#automatisation)
  - [Préparation de projet QGIS](#préparation-de-projet-qgis)
  - [Création de formulaires QField](#création-de-formulaires-qfield) 
-->

---

## Géocodage

<u>Données mobilisées :</u>  
[Base Sirene](https://www.data.gouv.fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret) Stock établissement, (mise à jour au 01/12/2026)

<u>Méthodologie du géocodage:</u>  
1. Reconstitution de l'adresse complète à partir des champs numéro, libellé de voie et code postal
2. Envoi de ces adresses à l'[API de géocodage](https://data.geopf.fr/geocodage/openapi) de la Géoplateforme IGN…

<u>Outils :</u>  
- L'outil général produit est un outil d'automatisation de géocodage d'adresses françaises.
- Il prend la forme de modules et d'un notebook écrit en python. La carte finale de comparaison est produite via un script en javascript.

<u>Résultats :</u>  
Une [carte interactive](pages/comparaison_geocodage.html) sur les 2 183 établissements du code postal 35750 (périmètre restreint pour que la page reste légère à l'affichage). À gauche, les points géocodés (BAN) ; à droite, les points SIRENE. Les zooms et déplacements sont synchronisés, et un clic sur un point fait clignoter son équivalent sur l'autre carte. Couleurs : vert = bien retrouvé, orange = divergent, bleu = ajouté.

[![Aperçu de la carte de comparaison du géocodage](image/apercu_geocodage.png)](pages/comparaison_geocodage.html)

<!--
## Cartes thématiques

### Cartes bivariées

TODO : courte description de la carte (sujet, données, source, outil utilisé).

![Carte bivariée des richesses](image/TODO_apercu_bivariee.png)

[Voir la carte en PDF](image/bivariee_richesses.pdf)

---

## Cartes interactives

### Transports avec Mapbox

TODO : courte description du projet.

[Ouvrir la carte interactive](pages/transports_mapbox.html)
-->

<!-- Page présente dans le dossier pages/ mais pas encore au menu :
### Comparaison de géocodage

TODO : description.

[Ouvrir la comparaison](pages/comparaison_geocodage.html)
-->

---

<!--
## Automatisation

### Préparation de projet QGIS

TODO : description (objectif, étapes automatisées, outils).

### Création de formulaires QField

TODO : description.

---

## Contact

TODO : e-mail, LinkedIn, GitHub…
-->