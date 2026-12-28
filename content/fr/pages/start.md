---
title: "Premiers pas"
description: "De zéro à votre propre blog, en quatre étapes."
---

Créer votre propre blog demande quatre étapes. Il vous faut Node.js et, pour publier, un compte GitHub.

## Les quatre étapes

::steps

### Créer le dossier

`npx nuxt-gitpress new my-blog` crée un blog avec du contenu d’exemple.

### Installer et démarrer

`npm install`, puis `npm run dev` : l’administration s’ouvre sur votre propre machine.

### Écrire

Modifiez les réglages, choisissez un thème, écrivez un premier article.

### Publier

Placez le dossier dans un dépôt et laissez un hébergeur construire le site. `npm run build` génère le site public sous forme de pages statiques.

::

Le paquet contient un guide qui vous accompagne à chaque étape, du compte jusqu’au site en ligne, en dix langues.

Vous pouvez [essayer l’administration](https://nuxt-gitpress.vercel.app/admin/) ici même, sans compte. Elle n’enregistre rien.

## Hébergement chez Vercel

Les blogs que nous gérons nous-mêmes sont hébergés chez Vercel, et son offre gratuite, destinée aux sites privés et non commerciaux, leur suffit. Un blog y correspond à un seul projet, alimenté par son dépôt. Il contient le site public, qui n’est fait que de fichiers statiques, et, sous `/admin/`, l’administration, qui a besoin d’un petit serveur pour la connexion et pour l’écriture dans GitHub. Chaque commit lance une nouvelle construction et, quelques minutes plus tard, la modification est en ligne. `gitpress deploy` met en place le projet au moyen de la CLI de Vercel.

Rien ne lie le site public à Vercel : tout hébergeur capable de servir un dossier de fichiers convient. L’administration, elle, demande un hébergeur qui fait tourner Node.js.

## En toute franchise

Le logiciel est encore en version bêta. Mettre en place l’hébergement et la connexion demande de nombreuses étapes pour le moment, et certaines choses peuvent encore changer. Nous travaillons à une application d’installation qui se chargera de ces étapes pour vous ; à moins d’aimer bricoler, mieux vaut attendre qu’elle soit prête.
