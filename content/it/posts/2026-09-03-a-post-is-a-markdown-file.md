---
postId: 101
title: "Un articolo è un file Markdown"
description: "Nessun database, nessun formato di esportazione: ogni articolo è un file di testo con una breve intestazione, e il suo nome ne determina l’indirizzo."
date: "2026-09-03"
slug: un-articolo-e-un-file-markdown
image: /images/marks.svg
featured: false
pinned: false
categories: ["Scrittura"]
tags: ["Markdown", "File"]
---

Ogni articolo di questo blog è un file nella cartella `content/posts`. Il suo nome comincia con la data, il resto diventa parte dell’indirizzo: `2026-09-03-a-post-is-a-markdown-file.md`.

L’intestazione del file contiene ciò che non è testo: il titolo, una descrizione per i motori di ricerca, l’immagine, le categorie e i tag. Sotto c’è semplice testo Markdown, con **passaggi in grassetto**, [link](https://example.org) ed elenchi.

<!--more-->

## L’estratto

Una riga con `<!--more-->` chiude l’estratto. Ciò che sta sopra compare nell’elenco della pagina iniziale, il resto soltanto nella pagina dell’articolo. Hai appena superato quella riga.

## Che cosa può avere un articolo

- un’immagine, mostrata in piccolo negli elenchi e a grandezza piena con un clic
- un posto nel carosello della pagina iniziale (`featured`)
- un posto fisso in cima all’elenco (`pinned`)
- un numero che resta lo stesso in tutte le lingue

> Poiché un articolo è un file, lo si può leggere, spostare e correggere con qualsiasi editor, e si aprirà ancora tra vent’anni.
