---
postId: 105
title: "Een blog in een repository"
description: "Wat nuxt-gitpress is: blogsoftware die werkt als WordPress en alles in een Git-repository bewaart."
date: "2026-11-08"
slug: een-blog-in-een-repository
image: /images/frames.svg
featured: false
pinned: true
categories: ["Basis"]
tags: ["Introductie", "Git"]
---

**Dit blog is een demonstratie.** Het draait op nuxt-gitpress, en de berichten leggen de software uit waarmee ze zijn geschreven.

nuxt-gitpress werkt zoals WordPress: berichten en pagina’s, categorieën en tags, een menu, een zijbalk, een mediabibliotheek, thema’s. Het verschil is waar dat alles staat, namelijk als bestanden in een Git-repository.

<!--more-->

## Twee sites uit één repository

- **De openbare site** wordt statisch gebouwd: kant-en-klare pagina’s die geen server nodig hebben.
- **Het beheer** is de plek waar berichten worden geschreven. Het heeft een server, laat je inloggen met GitHub en slaat wijzigingen op als commits.

## Zelf beginnen

Met één opdracht maak je de map voor een nieuw blog aan:

```bash
npx nuxt-gitpress new my-blog
```

Een bestaand WordPress-blog kan worden overgenomen, met berichten, pagina’s en afbeeldingen. De software is vrij, valt onder de GPL, en wat je ermee schrijft, is van jou.
