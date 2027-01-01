---
postId: 104
title: "Un blog, vingt et une langues"
description: "Ce blog existe en vingt et une langues. Chacune a son dossier, ses adresses et son propre menu."
date: "2026-10-20"
slug: un-blog-dix-langues
image: /images/routes.svg
featured: true
featuredImage: /images/routes-wide.svg
pinned: false
categories: ["Bases"]
tags: ["Langues", "Adresses"]
---

Vous lisez la version française de cet article. Le même article existe dans vingt autres langues, et la ligne sous le texte mène à chacune d’elles.

La langue principale d’un blog se trouve directement à son adresse. Chaque autre langue reçoit son propre chemin : `/fr/` pour le français, `/de/` pour l’allemand, et ainsi de suite. L’arabe et l’hébreu s’écrivent de droite à gauche, et toute la page se retourne avec eux : la barre latérale et le menu changent de côté.

<!--more-->

## Comment naît une traduction

Une traduction est un fichier du même nom dans le dossier de sa langue, `content/fr/posts` pour le français. Les deux fichiers sont liés par leur nom et leur numéro : le blog sait ainsi quelles pages relier.

## Ce qui est traduit

- les articles et les pages, chacun avec une adresse dans sa propre langue
- le titre du blog, son slogan et son pied de page
- le menu, les catégories et les widgets de la barre latérale

Lors d’une première visite avec un navigateur réglé sur une autre langue, un message discret signale que la page existe dans cette langue. Vous pouvez le fermer, et il ne revient pas.

> Des pages qui se désignent mutuellement comme traductions sont plus faciles à trouver, pour les moteurs de recherche comme pour les gens.
