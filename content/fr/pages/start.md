---
title: "Premiers pas"
description: "Votre propre blog en trois étapes, sans rien installer."
---

Pour avoir votre propre blog, il vous faut deux comptes gratuits et un clic sur un bouton. Il n’y a rien à installer, et pas besoin de savoir programmer.

## En trois étapes

::steps

### Un compte chez GitHub

C’est chez GitHub que sont conservés vos textes et vos images. Si vous n’avez pas encore de compte, [créez-en un](https://github.com/signup) et confirmez votre adresse e-mail.

### Un compte chez Vercel

Vercel met votre blog en ligne. [Créez le compte](https://vercel.com/signup) avec l’offre « Hobby », gratuite pour les blogs personnels, et choisissez « Continue with GitHub ». Vous y verrez aussi GitLab et Bitbucket, mais l’administration du blog ne fonctionne qu’avec GitHub.

### Votre blog

N’appuyez sur le bouton que lorsque vous avez les deux comptes. Le blog est créé dans les comptes auxquels vous êtes connecté à ce moment-là.

:create-blog{label="Créer un blog"}

- Remplacez `my-blog` par un nom à vous. Il fera partie de l’adresse.
- Laissez le dépôt privé.
- Attendez que le blog soit prêt. Cela prend quelques minutes, et les avertissements jaunes sont sans importance.

::

Si Vercel vous demande quel dépôt importer, c’est qu’il a perdu de vue le bouton pendant la création de votre compte. Revenez ici et appuyez dessus encore une fois.

## Ensuite : écrire

Ouvrez l’adresse de votre blog suivie de `/admin/`. C’est l’administration. La première fois, elle vous guide pour créer son accès à GitHub ; ensuite, il vous suffit de vous connecter.

![Le premier écran de l’administration, qui lance la mise en place](/uploads/2026/12/setup-fr.avif)

Vous pouvez maintenant choisir une apparence, donner un nom à votre blog et écrire votre premier article. Vous pouvez d’abord [essayer tout cela](https://nuxt-gitpress.vercel.app/admin/), sans compte. Rien n’y est enregistré.

## Bon à savoir

- **L’adresse :** si le nom choisi est déjà pris, Vercel y ajoute un mot. Vous pouvez changer l’adresse dans le projet chez Vercel, sous « Settings » → « Domains », de préférence avant d’ouvrir l’administration pour la première fois.
- **Privé :** le dépôt doit rester privé, car il contient vos brouillons et la clé de votre accès. Le blog lui-même reste visible par tous.
- **Mises à jour :** votre blog récupère tout seul les nouvelles versions du logiciel.
- **Sauvegarde :** vous pouvez télécharger tous les textes et toutes les images dans l’administration, sous « Outils ».

Le [guide détaillé](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.fr.md) explique aussi comment utiliser votre propre domaine, reprendre un blog WordPress et écrire à plusieurs.

## Pour les développeurs

`npx nuxt-gitpress new my-blog` crée un blog sur votre propre ordinateur, et `npm run dev` le démarre. Le site public se compose de fichiers statiques et fonctionne chez n’importe quel hébergeur ; l’administration en demande un avec Node.js. Le [readme](https://github.com/gklauda2/nuxt-gitpress#readme) donne les détails.

## En toute franchise

Le logiciel est encore jeune et en version bêta. Certaines choses peuvent changer, et de temps en temps quelque chose ne marchera pas. Nous l’utilisons pour nos propres blogs.
