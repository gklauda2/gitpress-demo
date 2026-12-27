---
postId: 103
title: "Pagine statiche, e nulla di esterno"
description: "Il sito pubblico è una cartella di pagine già pronte. Caratteri, icone e perfino la ricerca provengono dal blog stesso."
date: "2026-10-02"
slug: pagine-statiche-e-nulla-di-esterno
image: /images/rings.svg
featured: false
pinned: false
categories: ["Nozioni di base"]
tags: ["Velocità", "Riservatezza"]
---

Ciò che i visitatori vedono qui è stato scritto su disco una sola volta, quando il blog è stato compilato. Nessun server compone una pagina mentre qualcuno aspetta, e non c’è un database che possa essere lento o violato.

Questo rende il sito veloce, e anche economico: una cartella di file si può ospitare quasi ovunque, spesso gratis.

<!--more-->

## Nulla di esterno

Le pagine non caricano nulla dai server di altre aziende. I caratteri sono inclusi nella compilazione, le icone anche, e nessuna pagina chiede qualcosa a terzi. Sapere chi legge questo blog non riguarda nessun altro.

## Una ricerca senza server

La ricerca funziona nel browser. La compilazione si conclude scrivendo un indice di tutti gli articoli e di tutte le pagine, suddiviso in piccoli file, e la finestra di ricerca carica soltanto le parti necessarie per la ricerca in corso. Prova: fai clic sul campo di ricerca nella barra laterale.

- le pagine vengono generate una volta e poi soltanto distribuite
- le immagini arrivano nella larghezza adatta allo schermo
- una modifica ai contenuti avvia una nuova compilazione
