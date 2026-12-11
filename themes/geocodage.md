---
title: Géocodage
description: Géocodage automatisé des établissements SIRENE avec l'API de la Géoplateforme IGN
image: image/apercu_geocodage.png
ordre: 1
---

[← Retour à l'accueil](../index.md)

# Géocodage

<u>Données mobilisées :</u>  
[Base Sirene](https://www.data.gouv.fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret) Stock établissement, (mise à jour au 01/12/2026)

<u>Méthodologie du géocodage :</u>

1. Reconstitution de l'adresse complète à partir des champs numéro, libellé de voie et code postal
2. Envoi de ces adresses à l'[API de géocodage](https://data.geopf.fr/geocodage/openapi) de la Géoplateforme IGN (opération POST /search/csv), qui s'appuie sur la Base Adresse Nationale.

<u>Outils :</u>

- L'outil général produit est un outil d'automatisation de géocodage d'adresses françaises.
- Il prend la forme de modules et d'un notebook écrit en python. La carte finale de comparaison est produite via un script en javascript.

<u>Résultats :</u>  
Une [carte interactive](../pages/comparaison_geocodage.html) sur les 2 183 établissements du code postal 35750 (périmètre restreint pour que la page reste légère à l'affichage). À gauche, les points géocodés (BAN) ; à droite, les points SIRENE. Les zooms et déplacements sont synchronisés, et un clic sur un point fait clignoter son équivalent sur l'autre carte. Couleurs : vert = bien retrouvé, orange = divergent, bleu = ajouté.

[![Aperçu de la carte de comparaison du géocodage](../image/apercu_geocodage.png)](../pages/comparaison_geocodage.html)
