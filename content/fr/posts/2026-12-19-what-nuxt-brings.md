---
postId: 108
title: "Ce qu’apporte Nuxt"
description: "nuxt-gitpress repose sur Nuxt. La construction statique, les fichiers de contenu, les composants et les langues viennent tous de Nuxt et de ses modules."
date: "2026-12-19"
slug: ce-qu-apporte-nuxt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Bases"]
tags: ["Nuxt", "Technique"]
---

nuxt-gitpress n’a pas été écrit en partant de zéro. Il s’appuie sur [Nuxt](https://nuxt.com), le framework pour Vue, et lui laisse ce qu’il sait bien faire.

Pour un blog, cela signifie que les pages sont des composants Vue et que Nuxt en fait des fichiers statiques lors de la construction du site.

<!--more-->

## Qui fait quoi

- **Nuxt** construit les pages, une fois pour chaque adresse, et les écrit sur le disque.
- **Nuxt Content** lit les fichiers Markdown et les transmet aux pages sous forme de données.
- **Nuxt UI** fournit les composants, de l’en-tête à l’éditeur, et avec eux leur accessibilité.
- **Nuxt I18n** gère les vingt et une langues de l’interface.

## Des couches

Un projet Nuxt peut se composer de plusieurs couches, dont chacune est un petit projet en soi. Le logiciel s’en sert pour ses différentes parties : le noyau avec la logique du blog, l’éditeur et une couche par thème. Votre blog est la dernière couche, posée par-dessus.

C’est pourquoi un blog reste petit. Son dossier ne renferme que le contenu, les réglages et ce qui doit y être différent : un composant du même nom remplace celui de la couche inférieure.

## Les mises à jour

Le logiciel est distribué sous forme de paquet npm. Une nouvelle version, c’est une ligne dans `package.json`, et la construction suivante l’utilise. Les pages déjà en ligne n’en dépendent pas.
