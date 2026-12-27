---
postId: 103
title: "Statische pagina’s, en niets van elders"
description: "De openbare site is een map met kant-en-klare pagina’s. Lettertypen, pictogrammen en zelfs de zoekfunctie komen van het blog zelf."
date: "2026-10-02"
slug: statische-paginas-en-niets-van-elders
image: /images/rings.svg
featured: false
pinned: false
categories: ["Basis"]
tags: ["Snelheid", "Privacy"]
---

Wat bezoekers hier zien, is één keer naar schijf geschreven, toen het blog werd gebouwd. Geen server stelt een pagina samen terwijl iemand erop wacht, en er is geen database die traag kan zijn of gekraakt kan worden.

Dat maakt de site snel en ook goedkoop: een map met bestanden kan bijna overal worden gehost, vaak gratis.

<!--more-->

## Niets van elders

De pagina’s laden niets van andere bedrijven. De lettertypen maken deel uit van de build, de pictogrammen ook, en geen enkele pagina vraagt iets op bij een derde partij. Wie dit blog leest, gaat niemand anders iets aan.

## Zoeken zonder server

De zoekfunctie werkt in de browser. Aan het einde van de build wordt een index van alle berichten en pagina’s weggeschreven, opgedeeld in kleine bestanden, en het zoekvenster laadt alleen de stukken die een zoekopdracht nodig heeft. Probeer het: klik op het zoekveld in de zijbalk.

- pagina’s worden één keer gebouwd en daarna alleen nog uitgeleverd
- afbeeldingen komen in de breedte die het scherm nodig heeft
- een wijziging in de inhoud start een nieuwe build
