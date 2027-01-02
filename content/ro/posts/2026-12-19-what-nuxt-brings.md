---
postId: 108
title: "Ce aduce Nuxt"
description: "nuxt-gitpress este construit pe Nuxt. Build-ul static, fișierele de conținut, componentele și limbile vin toate de la Nuxt și de la modulele lui."
date: "2026-12-19"
image: /images/layers.svg
featured: false
pinned: false
categories: ["Noțiuni de bază"]
tags: ["Nuxt", "Tehnologie"]
---

nuxt-gitpress nu a fost scris de la zero. Se sprijină pe [Nuxt](https://nuxt.com), framework-ul pentru Vue, și îi lasă acestuia ceea ce știe să facă bine.

Pentru un blog, asta înseamnă: paginile sunt componente Vue, iar Nuxt le transformă în fișiere statice când este construit site-ul.

<!--more-->

## Ce și de unde vine

- **Nuxt** construiește paginile, o dată pentru fiecare adresă, și le scrie pe disc.
- **Nuxt Content** citește fișierele Markdown și le dă paginilor ca date.
- **Nuxt UI** furnizează componentele, de la antet până la editor, și odată cu ele accesibilitatea lor.
- **Nuxt I18n** gestionează cele douăzeci și două de limbi ale interfeței.

## Layere

Un proiect Nuxt poate fi compus din layere, fiecare un mic proiect de sine stătător. Software-ul folosește asta pentru părțile lui: nucleul cu logica blogului, editorul și câte un layer pentru fiecare temă. Blogul tău este ultimul layer, deasupra celorlalte.

De aceea un blog rămâne mic. Dosarul lui cuprinde conținutul, setările și ce vrea să aibă altfel: o componentă cu același nume o înlocuiește pe cea de dedesubt.

## Actualizări

Software-ul vine ca pachet npm. O versiune nouă înseamnă un rând în `package.json`, iar următorul build o folosește. Paginile deja online nu depind de ea.
