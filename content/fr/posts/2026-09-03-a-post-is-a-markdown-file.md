---
postId: 101
title: "Un article est un fichier Markdown"
description: "Pas de base de données, pas de format d’export : chaque article est un fichier texte avec un court en-tête, et son nom détermine son adresse."
date: "2026-09-03"
slug: un-article-est-un-fichier-markdown
image: /images/marks.svg
featured: false
pinned: false
categories: ["Écriture"]
tags: ["Markdown", "Fichiers"]
---

Chaque article de ce blog est un fichier dans le dossier `content/posts`. Son nom commence par la date, le reste fait partie de l’adresse : `2026-09-03-a-post-is-a-markdown-file.md`.

L’en-tête du fichier contient ce qui n’est pas du texte : le titre, une description pour les moteurs de recherche, l’image, les catégories et les mots-clés. En dessous vient du Markdown tout simple, avec des **passages en gras**, des [liens](https://example.org) et des listes.

<!--more-->

## L’extrait

Une ligne `<!--more-->` termine l’extrait. Ce qui se trouve au-dessus apparaît dans la liste de la page d’accueil, le reste seulement sur la page de l’article. Vous venez de franchir cette ligne.

## Ce qu’un article peut avoir

- une image, affichée en petit dans les listes et en grand au clic
- une place dans le carrousel de la page d’accueil (`featured`)
- une place fixe en haut de la liste (`pinned`)
- un numéro qui reste le même dans toutes les langues

> Comme un article est un fichier, on peut le lire, le déplacer et le corriger avec n’importe quel éditeur, et il s’ouvrira encore dans vingt ans.
