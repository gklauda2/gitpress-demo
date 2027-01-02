---
postId: 108
title: "Che cosa offre Nuxt"
description: "nuxt-gitpress si basa su Nuxt. La generazione statica, i file dei contenuti, i componenti e le lingue provengono tutti da Nuxt e dai suoi moduli."
date: "2026-12-19"
slug: che-cosa-offre-nuxt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Nozioni di base"]
tags: ["Nuxt", "Tecnologia"]
---

nuxt-gitpress non è stato scritto partendo da zero. Si appoggia a [Nuxt](https://nuxt.com), il framework per Vue, e gli lascia fare ciò che sa fare bene.

Per un blog significa questo: le pagine sono componenti Vue, e Nuxt le trasforma in file statici quando il sito viene compilato.

<!--more-->

## Da dove viene che cosa

- **Nuxt** genera le pagine, una volta per ogni indirizzo, e le scrive su disco.
- **Nuxt Content** legge i file Markdown e li passa alle pagine sotto forma di dati.
- **Nuxt UI** fornisce i componenti, dall’intestazione all’editor, e con essi la loro accessibilità.
- **Nuxt I18n** gestisce le ventidue lingue dell’interfaccia.

## I layer

Un progetto Nuxt può essere composto da più layer, cioè strati, ciascuno dei quali è un piccolo progetto a sé. Il software li usa per le sue parti: il nucleo con la logica del blog, l’editor e un layer per ogni tema. Il tuo blog è l’ultimo layer, sopra tutti gli altri.

Per questo un blog resta piccolo. La sua cartella contiene i contenuti, le impostazioni e ciò che si vuole diverso: un componente con lo stesso nome sostituisce quello del layer sottostante.

## Aggiornamenti

Il software arriva come pacchetto npm. Una nuova versione è una riga in `package.json`, e la compilazione successiva la utilizza. Le pagine già online non ne dipendono.
