---
title: "Primi passi"
description: "Un blog tutto tuo in tre passi, senza installare nulla."
---

Per avere un blog tutto tuo ti bastano due account gratuiti e un clic su un pulsante. Non c’è nulla da installare, e non serve saper programmare.

## In tre passi

::steps

### Un account su GitHub

Su GitHub stanno i tuoi testi e le tue immagini. Se non hai ancora un account, [creane uno](https://github.com/signup) e conferma il tuo indirizzo e-mail.

### Un account su Vercel

Vercel mette online il tuo blog. [Crea l’account](https://vercel.com/signup) con il piano «Hobby», gratuito per i blog personali, e scegli «Continue with GitHub». Lì trovi anche GitLab e Bitbucket, ma l’amministrazione del blog funziona solo con GitHub.

### Il tuo blog

Premi il pulsante solo quando hai entrambi gli account. Il blog viene creato negli account con cui hai fatto l’accesso in quel momento.

:create-blog{label="Crea un blog"}

- Al posto di `my-blog` metti un nome tuo. Diventa parte dell’indirizzo.
- Lascia il repository privato.
- Aspetta che il blog sia pronto. Ci vogliono alcuni minuti, e gli avvisi gialli puoi ignorarli.

::

Se Vercel chiede quale repository vuoi importare, significa che ha perso di vista il pulsante mentre creavi l’account. Torna qui e premilo ancora una volta.

## Poi: scrivere

Apri l’indirizzo del tuo blog con `/admin/` in fondo. Quella è l’amministrazione. La prima volta ti guida nella creazione del suo accesso a GitHub; dopo ti basta accedere.

![La prima schermata dell’amministrazione, da cui parte la configurazione](/uploads/2026/12/setup-it.avif)

Ora puoi scegliere un aspetto, dare un nome al blog e scrivere il tuo primo articolo. Puoi [provare tutto questo](https://nuxt-gitpress.vercel.app/admin/) prima, senza account. Lì non viene salvato nulla.

## Buono a sapersi

- **L’indirizzo:** se il nome scelto è già preso, Vercel aggiunge una parola. Puoi cambiare l’indirizzo nel progetto su Vercel in «Settings» → «Domains», meglio se prima di aprire l’amministrazione per la prima volta.
- **Privato:** il repository deve restare privato, perché contiene le tue bozze e la chiave del tuo accesso. Il blog, invece, è comunque visibile a tutti.
- **Aggiornamenti:** il tuo blog scarica da solo le nuove versioni del software.
- **Backup:** puoi scaricare tutti i testi e le immagini nell’amministrazione, sotto «Strumenti».

La [guida dettagliata](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.it.md) spiega anche come usare un tuo dominio, trasferire un blog WordPress e scrivere in più persone.

## Per chi sviluppa

`npx nuxt-gitpress new my-blog` crea un blog sul tuo computer, e `npm run dev` lo avvia. Il sito pubblico è fatto di file statici e funziona su qualsiasi hosting; l’amministrazione ne richiede uno con Node.js. I dettagli sono nel [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## A essere sinceri

Il software è ancora giovane e in versione beta. Qualcosa può cambiare, e ogni tanto qualcosa non funzionerà. Noi lo usiamo per i nostri blog.
