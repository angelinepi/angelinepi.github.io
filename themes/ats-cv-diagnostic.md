---
title: Diagnostic de CV pour ATS
description: Vérifier la compatibilité d'in CV pour les ATS
image: image/apercu_mon_theme.png
ordre: 1
section: autre
---

[← Retour à l'accueil](../index.md)

# Diagnostiquer la lisibilité d'un CV par un modèle de parsing

**ats-cv-diagnostic : ce CV passera-t-il les filtres des logiciels de recrutement ?**

Certaines entreprises font lire les candidatures par un ATS (logiciel de recrutement) avant qu'un humain ne les voie. Si le logiciel lit mal une section, une date ou des coordonnées, le CV peut être écarté sans avoir été vu.

**ats-cv-diagnostic** est un outil en ligne de commande qui analyse un CV (PDF ou DOCX) **en local** et répond à trois questions :

- **Est-il lisible ?** L'outil détecte les pièges de mise en page : scan sans texte, colonnes, tableaux, coordonnées en en-tête, icônes, titres de section non reconnus, dates hétérogènes.
- **Que pourront en tirer les parseurs du marché ?** L'outil compare les informations retrouvées au format publié par Textkernel, Daxtra, RChilli et Affinda, et donne un score sur 100.
- **Comment l'améliorer ?** Chaque problème est accompagné d'un conseil concret.

Le score est une **estimation** : l'outil ne reproduit pas les algorithmes fermés des éditeurs. Pour une vérification réelle, un connecteur optionnel envoie le CV au parseur Textkernel, en respectant ses conditions d'utilisation. L'outil affiche ensuite ce que le parseur a réellement lu, champ par champ.

**Stack** : Python 3.12, PyMuPDF, python-docx, JSON Schema, pytest. Le code privilégie les fonctions pures, et tous les réglages sont dans des fichiers de configuration.

**Démarche** : projet réalisé avec un agent d'IA (Claude Code), que j'ai cadré à chaque étape : plan validé avant le code, conventions imposées, tests sur un CV fictif, documentation séparée par public.

**Code source** : [ats_cv_diagnostic sur GitHub](https://github.com/angelinepi/ats_cv_diagnostic)

---

> Outil Python qui diagnostique la compatibilité d'un CV avec les logiciels de recrutement (ATS) : il repère les pièges de mise en page, estime ce que les principaux parseurs pourront extraire et propose des corrections. Analyse en local, avec une vérification optionnelle auprès d'un vrai parseur.

[![Aperçu](../image/apercu_mon_theme.png)](../pages/ma_carte.html)
