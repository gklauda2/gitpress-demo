---
postId: 108
title: "Wat Nuxt meebrengt"
description: "nuxt-gitpress is gebouwd op Nuxt. De statische build, de inhoudsbestanden, de componenten en de talen komen allemaal van Nuxt en zijn modules."
date: "2026-12-19"
slug: wat-nuxt-meebrengt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Basis"]
tags: ["Nuxt", "Techniek"]
---

nuxt-gitpress is niet vanaf nul geschreven. Het bouwt voort op [Nuxt](https://nuxt.com), het framework voor Vue, en laat daaraan over wat het goed kan.

Voor een blog betekent dat: de pagina’s zijn Vue-componenten, en Nuxt maakt er statische bestanden van wanneer de site wordt gebouwd.

<!--more-->

## Wat waarvandaan komt

- **Nuxt** bouwt de pagina’s, één keer voor elk adres, en schrijft ze naar schijf.
- **Nuxt Content** leest de Markdown-bestanden en geeft ze als gegevens door aan de pagina’s.
- **Nuxt UI** levert de componenten, van de header tot de editor, en daarmee ook hun toegankelijkheid.
- **Nuxt I18n** verzorgt de tweeëntwintig talen van de interface.

## Lagen

Een Nuxt-project kan uit lagen worden opgebouwd, die elk een klein project op zich zijn. De software gebruikt dat voor haar onderdelen: de kern met de bloglogica, de editor en één laag per thema. Je eigen blog is de laatste laag, bovenop de rest.

Daarom blijft een blog klein. In de map staan de inhoud, de instellingen en alles wat het blog anders wil: een component met dezelfde naam vervangt die uit de laag eronder.

## Updates

De software wordt geleverd als npm-pakket. Een nieuwe versie is één regel in `package.json`, en de volgende build gebruikt die versie. De pagina’s die al online staan, zijn er niet van afhankelijk.
