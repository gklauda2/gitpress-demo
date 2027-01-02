---
postId: 108
title: "Vad Nuxt bidrar med"
description: "nuxt-gitpress bygger på Nuxt. Det statiska bygget, innehållsfilerna, komponenterna och språken kommer alla från Nuxt och dess moduler."
date: "2026-12-19"
slug: vad-nuxt-bidrar-med
image: /images/layers.svg
featured: false
pinned: false
categories: ["Grunder"]
tags: ["Nuxt", "Teknik"]
---

nuxt-gitpress är inte skrivet från grunden. Det bygger på [Nuxt](https://nuxt.com), ramverket för Vue, och överlåter åt det sådant som det gör bra.

För en blogg innebär det att sidorna är Vue-komponenter, som Nuxt omvandlar till statiska filer när webbplatsen byggs.

<!--more-->

## Vad som kommer varifrån

- **Nuxt** bygger sidorna, en gång för varje adress, och skriver dem till disk.
- **Nuxt Content** läser Markdown-filerna och lämnar över dem till sidorna som data.
- **Nuxt UI** står för komponenterna, från sidhuvudet till redigeraren, och därmed också för deras tillgänglighet.
- **Nuxt I18n** hanterar gränssnittets tjugotvå språk.

## Lager

Ett Nuxt-projekt kan sättas ihop av lager, som vart och ett är ett litet eget projekt. Programvaran använder det för sina delar: kärnan med blogglogiken, redigeraren och ett lager per tema. Din blogg är det sista lagret, överst.

Därför förblir en blogg liten. I mappen ligger innehållet, inställningarna och det som ska vara annorlunda: en komponent med samma namn ersätter den i lagret under.

## Uppdateringar

Programvaran levereras som ett npm-paket. En ny version är en rad i `package.json`, och nästa bygge använder den. De sidor som redan är publicerade påverkas inte.
