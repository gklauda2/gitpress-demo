---
title: "Primi passi"
description: "Da zero a un blog tutto tuo, in quattro passi."
---

Per avere un blog tutto tuo bastano quattro passi. Servono Node.js e, per pubblicare, un account GitHub.

## I quattro passaggi

::steps

### Creare la cartella

`npx nuxt-gitpress new my-blog` crea un blog con contenuti di esempio.

### Installare e avviare

`npm install`, poi `npm run dev`: l’amministrazione si apre sul tuo computer.

### Scrivere

Modifica le impostazioni, scegli un tema, scrivi un primo articolo.

### Pubblicare

Metti la cartella in un repository e fai compilare il sito da un servizio di hosting. `npm run build` genera il sito pubblico sotto forma di pagine statiche.

::

Il pacchetto include una guida che accompagna in ogni passaggio, dall’account fino al sito online, in dieci lingue.

Puoi [provare l’amministrazione](https://nuxt-gitpress.vercel.app/admin/) direttamente qui, senza account. Non salva nulla.

## Hosting su Vercel

I blog che gestiamo noi sono ospitati su Vercel, e il suo piano gratuito, pensato per siti privati e non commerciali, è sufficiente. Lì un blog è un unico progetto, alimentato dal suo repository. Contiene il sito pubblico, fatto soltanto di file statici, e, sotto `/admin/`, l’amministrazione, che ha bisogno di un piccolo server per l’accesso e per scrivere su GitHub. Ogni commit avvia una nuova compilazione, e pochi minuti dopo la modifica è online. `gitpress deploy` configura il progetto tramite la CLI di Vercel.

Nulla vincola il sito pubblico a Vercel: va bene qualsiasi servizio di hosting in grado di distribuire una cartella di file. L’amministrazione ha bisogno di un servizio di hosting che esegua Node.js.

## A essere sinceri

Il software è ancora in versione beta. Configurare l’hosting e l’accesso richiede al momento parecchi passaggi, e qualcosa può ancora cambiare. Stiamo lavorando a un’app di configurazione che se ne occuperà al posto tuo; a meno che non ti piaccia smanettare, conviene aspettarla.
