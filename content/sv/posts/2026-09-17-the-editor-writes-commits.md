---
postId: 102
title: "Redigeraren skriver commits"
description: "Ingen behöver kunna Git för att skriva här: administrationen har en redigerare med förhandsgranskning, och varje gång du sparar skapas en commit."
date: "2026-09-17"
slug: redigeraren-skriver-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Skrivande"]
tags: ["Redigerare", "Git"]
---

En blogg som består av filer låter som något för folk som gillar terminalen. Så är det inte: vid sidan av den publika webbplatsen körs en andra instans, administrationen, med en redigerare i två kolumner.

Till vänster skriver du, till höger ser du inlägget med bloggens utseende, i samma bredd som på en mobil, en surfplatta eller en datorskärm.

<!--more-->

![Redigeraren med förhandsgranskning i realtid](/uploads/2026/12/editor.avif)

## Spara

Du loggar in med ditt GitHub-konto. **När du sparar ett inlägg skapas en commit** i bloggens repo, under ditt namn, och den publika webbplatsen byggs om. Bloggens historik är repots historik.

## Mediabiblioteket

Bilder laddas upp i redigeraren och sorteras efter år och månad, precis som i WordPress. De omvandlas till AVIF i webbläsaren, med smalare versioner för små skärmar. Innan en bild tas bort visar mediabiblioteket var den fortfarande används.

Administrationen är en separat webbplats med en egen adress. De publika sidorna länkar inte dit och behöver den inte för att fungera.

## En historik utan luckor

Eftersom varje ändring är en commit går ingenting förlorat: varje version av varje inlägg går att ta fram och återställa.

Samma historik visar också alla utkast för den som kan läsa repot. Låt därför bloggens repo vara privat, om inte utkasten får läsas av vem som helst. Det går att rensa historiken i efterhand, men det är ett ämne för sig.
