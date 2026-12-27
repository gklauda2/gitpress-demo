---
postId: 103
title: "Des pages statiques, et rien qui vienne d’ailleurs"
description: "Le site public est un dossier de pages toutes prêtes. Les polices, les icônes et même la recherche viennent du blog lui-même."
date: "2026-10-02"
slug: des-pages-statiques-et-rien-qui-vienne-d-ailleurs
image: /images/rings.svg
featured: false
pinned: false
categories: ["Bases"]
tags: ["Vitesse", "Vie privée"]
---

Ce que les visiteurs voient ici a été écrit sur le disque une seule fois, au moment où le blog a été construit. Aucun serveur n’assemble une page pendant que quelqu’un attend, et il n’y a pas de base de données qui pourrait être lente ou piratée.

Cela rend le site rapide, et peu coûteux : un dossier de fichiers s’héberge presque partout, souvent gratuitement.

<!--more-->

## Rien qui vienne d’ailleurs

Les pages ne chargent rien depuis les serveurs d’autres entreprises. Les polices sont intégrées au site lors de sa construction, les icônes aussi, et aucune page ne demande quoi que ce soit à un tiers. Savoir qui lit ce blog ne regarde personne d’autre.

## Une recherche sans serveur

La recherche fonctionne dans le navigateur. La construction se termine par l’écriture d’un index de tous les articles et de toutes les pages, découpé en petits fichiers, et la fenêtre de recherche ne charge que les morceaux utiles à une requête. Essayez : cliquez sur le champ de recherche dans la barre latérale.

- les pages sont construites une fois, puis simplement servies
- les images sont fournies à la largeur dont l’écran a besoin
- une modification du contenu lance une nouvelle construction
