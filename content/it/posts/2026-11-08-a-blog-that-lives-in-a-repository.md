---
postId: 105
title: "Un blog che vive in un repository"
description: "Che cos’è nuxt-gitpress: un software per blog che funziona come WordPress e conserva tutto in un repository Git."
date: "2026-11-08"
slug: un-blog-che-vive-in-un-repository
image: /images/frames.svg
featured: false
pinned: true
categories: ["Nozioni di base"]
tags: ["Introduzione", "Git"]
---

**Questo blog è una dimostrazione.** Funziona con nuxt-gitpress, e i suoi articoli spiegano il software con cui sono scritti.

nuxt-gitpress funziona come WordPress: articoli e pagine, categorie e tag, un menu, una barra laterale, una libreria media, temi. A cambiare è il luogo in cui si trova tutto questo: in file, all’interno di un repository Git.

<!--more-->

## Due siti da un solo repository

- **Il sito pubblico** è generato in modo statico: pagine già pronte, che non hanno bisogno di un server.
- **L’amministrazione** è il luogo in cui si scrivono gli articoli. Ha un server, fa accedere con GitHub e salva tramite commit.

## Per cominciare

Un solo comando crea la cartella di un nuovo blog:

```bash
npx nuxt-gitpress new my-blog
```

Un blog WordPress esistente può essere trasferito con i suoi articoli, le sue pagine e le sue immagini. Il software è libero, distribuito con licenza GPL, e ciò che scrivi con esso è tuo.
