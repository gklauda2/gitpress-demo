---
postId: 105
title: "Un blog qui vit dans un dépôt"
description: "Ce qu’est nuxt-gitpress : un logiciel de blog qui fonctionne comme WordPress et conserve tout dans un dépôt Git."
date: "2026-11-08"
slug: un-blog-qui-vit-dans-un-depot
image: /images/frames.svg
featured: false
pinned: true
categories: ["Bases"]
tags: ["Introduction", "Git"]
---

**Ce blog est une démonstration.** Il tourne avec nuxt-gitpress, et ses articles expliquent le logiciel avec lequel ils sont écrits.

nuxt-gitpress fonctionne comme WordPress : des articles et des pages, des catégories et des mots-clés, un menu, une barre latérale, une médiathèque, des thèmes. Ce qui change, c’est l’endroit où tout cela vit, à savoir sous forme de fichiers dans un dépôt Git.

<!--more-->

## Deux sites à partir d’un seul dépôt

- **Le site public** est construit de façon statique : des pages toutes prêtes, qui n’ont besoin d’aucun serveur.
- **L’administration** est l’endroit où l’on écrit. Elle dispose d’un serveur, vous connecte avec GitHub et enregistre sous forme de commits.

## Pour commencer

Une seule commande crée le dossier d’un nouveau blog :

```bash
npx nuxt-gitpress new my-blog
```

Un blog WordPress existant peut être repris avec ses articles, ses pages et ses images. Le logiciel est libre, sous licence GPL, et ce que vous écrivez avec lui vous appartient.
