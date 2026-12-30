---
postId: 108
title: "Co přináší Nuxt"
description: "nuxt-gitpress je postavený na Nuxtu. Statické sestavení, soubory s obsahem, komponenty i jazyky zajišťuje Nuxt a jeho moduly."
date: "2026-12-19"
slug: co-prinasi-nuxt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Základy"]
tags: ["Nuxt", "Technologie"]
---

nuxt-gitpress nevznikl od nuly. Stojí na frameworku [Nuxt](https://nuxt.com) pro Vue a přenechává mu to, co Nuxt umí dobře.

Pro blog to znamená, že stránky jsou komponenty Vue a Nuxt z nich při sestavení webu vytvoří statické soubory.

<!--more-->

## Co odkud pochází

- **Nuxt** sestavuje stránky, pro každou adresu jednou, a zapisuje je na disk.
- **Nuxt Content** čte soubory Markdown a předává je stránkám jako data.
- **Nuxt UI** dodává komponenty od záhlaví až po editor a s nimi i jejich přístupnost.
- **Nuxt I18n** zajišťuje jednadvacet jazyků rozhraní.

## Vrstvy

Projekt v Nuxtu se dá složit z vrstev, z nichž každá je malým samostatným projektem. Software to využívá pro své části: jádro s logikou blogu, editor a jednu vrstvu pro každý motiv. Váš blog je poslední vrstva úplně nahoře.

Proto zůstává blog malý. V jeho složce je obsah, nastavení a to, co má být jinak: komponenta se stejným názvem nahradí tu z nižší vrstvy.

## Aktualizace

Software se dodává jako balíček npm. Nová verze znamená změnu jednoho řádku v souboru `package.json` a použije se při příštím sestavení. Stránky, které už jsou online, na ní nezávisí.
