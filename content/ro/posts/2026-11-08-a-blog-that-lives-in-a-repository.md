---
postId: 105
title: "Un blog care trăiește într-un repository"
description: "Ce este nuxt-gitpress: un software de blog care funcționează ca WordPress și păstrează totul într-un repository Git."
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["Noțiuni de bază"]
tags: ["Introducere", "Git"]
---

**Acest blog este o demonstrație.** Rulează pe nuxt-gitpress, iar articolele lui explică software-ul cu care sunt scrise.

nuxt-gitpress funcționează ca WordPress: articole și pagini, categorii și etichete, un meniu, o bară laterală, o bibliotecă media, teme. Diferă locul în care se află toate acestea: sunt fișiere într-un repository Git.

<!--more-->

## Două site-uri dintr-un singur repository

- **Site-ul public** este construit static: pagini gata făcute, care nu au nevoie de server.
- **Administrarea** este locul unde se scriu articolele. Are un server, te autentifică prin GitHub și salvează prin commit-uri.

## Cum începi

O singură comandă creează dosarul unui blog nou:

```bash
npx nuxt-gitpress new my-blog
```

Un blog WordPress existent poate fi preluat cu articolele, paginile și imaginile lui. Software-ul este liber, sub licența GPL, iar ce scrii cu el îți aparține.
