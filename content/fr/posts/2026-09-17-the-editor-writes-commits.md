---
postId: 102
title: "L’éditeur écrit des commits"
description: "Nul besoin de connaître Git pour écrire ici : l’administration offre un éditeur avec aperçu, et enregistrer, c’est faire un commit."
date: "2026-09-17"
slug: l-editeur-ecrit-des-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Écriture"]
tags: ["Éditeur", "Git"]
---

Un blog fait de fichiers, cela semble réservé aux amateurs de terminal. Il n’en est rien : à côté du site public tourne une seconde instance, l’administration, avec un éditeur en deux colonnes.

À gauche, vous écrivez ; à droite, vous voyez l’article dans l’habillage du blog, à la largeur d’un téléphone, d’une tablette ou d’un ordinateur.

<!--more-->

![L’éditeur avec l’aperçu en direct](/uploads/2026/12/editor.avif)

## Enregistrer

Vous vous connectez avec votre compte GitHub. **Enregistrer un article, c’est faire un commit** dans le dépôt du blog, à votre nom, et le site public est reconstruit dans la foulée. L’historique du blog est celui du dépôt.

## La médiathèque

Les images sont téléversées depuis l’éditeur et classées par année et par mois, comme le fait WordPress. Elles sont converties en AVIF dans le navigateur, avec des versions réduites pour les petits écrans. Avant la suppression d’une image, la médiathèque indique où elle est encore utilisée.

L’administration se trouve sous `/admin/`, à l’adresse du blog. Les pages publiques n’y renvoient pas et n’en ont pas besoin pour fonctionner.

## Un historique sans lacunes

Comme chaque modification est un commit, rien ne se perd : chaque version de chaque article peut être consultée et rétablie.

Ce même historique montre aussi tous les brouillons à quiconque a accès au dépôt en lecture. Gardez donc privé le dépôt d’un blog, à moins que tout le monde ne puisse lire ses brouillons sans inconvénient. Il est possible de nettoyer un historique après coup, mais c’est un sujet à part entière.
