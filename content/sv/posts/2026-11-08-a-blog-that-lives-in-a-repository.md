---
postId: 105
title: "En blogg som bor i ett repo"
description: "Vad nuxt-gitpress är: en bloggprogramvara som fungerar som WordPress och sparar allt i ett Git-repo."
date: "2026-11-08"
slug: en-blogg-som-bor-i-ett-repo
image: /images/frames.svg
featured: false
pinned: true
categories: ["Grunder"]
tags: ["Introduktion", "Git"]
---

**Den här bloggen är en demonstration.** Den körs på nuxt-gitpress, och inläggen förklarar programvaran de är skrivna med.

nuxt-gitpress fungerar på samma sätt som WordPress: inlägg och sidor, kategorier och etiketter, en meny, ett sidofält, ett mediabibliotek, teman. Skillnaden är att allt detta ligger som filer i ett Git-repo.

<!--more-->

## Två webbplatser från ett repo

- **Den publika webbplatsen** byggs statiskt: färdiga sidor som inte behöver någon server.
- **Administrationen** är platsen där inläggen skrivs. Den har en server, loggar in dig med GitHub och sparar genom commits.

## Starta en blogg

Ett kommando skapar mappen för en ny blogg:

```bash
npx nuxt-gitpress new my-blog
```

En befintlig WordPress-blogg kan importeras med inlägg, sidor och bilder. Programvaran är fri, licensierad under GPL, och det du skriver med den är ditt.
