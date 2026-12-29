---
postId: 102
title: "L’editor scrive i commit"
description: "Per scrivere qui non occorre conoscere Git: l’amministrazione offre un editor con anteprima, e salvare significa fare un commit."
date: "2026-09-17"
slug: l-editor-scrive-i-commit
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Scrittura"]
tags: ["Editor", "Git"]
---

Un blog fatto di file sembra un lavoro per chi ama il terminale. Non è così: accanto al sito pubblico gira una seconda istanza, l’amministrazione, con un editor su due colonne.

A sinistra si scrive, a destra si vede l’articolo con l’aspetto del blog, alla larghezza di un telefono, di un tablet o di un computer.

<!--more-->

![L’editor con l’anteprima in tempo reale](/uploads/2026/12/editor.avif)

## Salvare

Si accede con il proprio account GitHub. **Salvare un articolo significa fare un commit** nel repository del blog, a proprio nome, e il sito pubblico viene compilato di nuovo con quella modifica. La cronologia del blog è la cronologia del repository.

## La libreria media

Le immagini si caricano nell’editor e vengono archiviate per anno e mese, come fa WordPress. Vengono convertite in AVIF nel browser, con versioni ridotte per gli schermi piccoli. Prima che un’immagine venga eliminata, la libreria indica dove è ancora usata.

L’amministrazione si trova sotto `/admin/`, all’indirizzo del blog. Le pagine pubbliche non vi rimandano e non ne hanno bisogno per funzionare.

## Una cronologia senza lacune

Poiché ogni modifica è un commit, nulla va mai perduto: ogni versione di ogni articolo si può ritrovare e ripristinare.

La stessa cronologia mostra però ogni bozza a chiunque possa leggere il repository. Conviene quindi mantenere privato il repository di un blog, a meno che le bozze non possano essere lette da tutti. Una cronologia si può ripulire anche in seguito, ma questo è un argomento a sé.
