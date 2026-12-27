---
postId: 101
title: "Ett inlägg är en Markdown-fil"
description: "Ingen databas, inget exportformat: varje inlägg är en textfil med ett kort huvud, och filnamnet avgör adressen."
date: "2026-09-03"
slug: ett-inlagg-ar-en-markdown-fil
image: /images/marks.svg
featured: false
pinned: false
categories: ["Skrivande"]
tags: ["Markdown", "Filer"]
---

Varje inlägg i den här bloggen är en fil i mappen `content/posts`. Namnet börjar med datumet, resten blir en del av adressen: `2026-09-03-a-post-is-a-markdown-file.md`.

I filens huvud står det som inte är text: rubriken, en beskrivning för sökmotorer, bilden, kategorier och etiketter. Under det kommer vanlig Markdown, med **fetstilta partier**, [länkar](https://example.org) och listor.

<!--more-->

## Utdraget

En rad med `<!--more-->` avslutar utdraget. Det som står ovanför visas i listan på startsidan, resten bara på inläggets egen sida. Du har just passerat den raden.

## Vad ett inlägg kan ha

- en bild, som visas liten i listor och i full storlek när man klickar
- en plats i bildspelet på startsidan (`featured`)
- en fast plats överst i listan (`pinned`)
- ett nummer som är detsamma på alla språk

> Eftersom ett inlägg är en fil kan det läsas, flyttas och rättas i vilken textredigerare som helst, och det går fortfarande att öppna om tjugo år.
