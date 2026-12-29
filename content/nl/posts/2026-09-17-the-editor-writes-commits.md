---
postId: 102
title: "De editor schrijft commits"
description: "Niemand hoeft Git te kennen om hier te schrijven: het beheer heeft een editor met voorbeeldweergave, en opslaan is een commit."
date: "2026-09-17"
slug: de-editor-schrijft-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Schrijven"]
tags: ["Editor", "Git"]
---

Een blog dat uit bestanden bestaat, klinkt als werk voor mensen die graag in een terminal zitten. Dat is het niet: naast de openbare site draait een tweede instantie, het beheer, met een editor in twee kolommen.

Links schrijf je, rechts zie je het bericht in de vormgeving van het blog, in de breedte van een telefoon, een tablet of een desktop.

<!--more-->

![De editor met de live voorvertoning](/uploads/2026/12/editor.avif)

## Opslaan

Je logt in met je GitHub-account. **Een bericht opslaan is een commit** in de repository van het blog, onder je eigen naam, en de openbare site wordt daarmee opnieuw gebouwd. De geschiedenis van het blog is de geschiedenis van de repository.

## De mediabibliotheek

Afbeeldingen upload je in de editor; ze worden per jaar en maand opgeslagen, zoals WordPress dat doet. Ze worden in de browser omgezet naar AVIF, met smallere versies voor kleine schermen. Voordat een afbeelding wordt verwijderd, meldt de bibliotheek waar die nog wordt gebruikt.

Het beheer staat onder `/admin/` op het adres van het blog. De openbare pagina’s linken er niet naar en hebben het niet nodig om te werken.

## Een geschiedenis zonder gaten

Omdat elke wijziging een commit is, gaat er nooit iets verloren: elke versie van elk bericht kun je opzoeken en terughalen.

Diezelfde geschiedenis toont ook elk concept aan iedereen die de repository kan lezen. Houd de repository van een blog dus privé, tenzij iedereen de concepten mag lezen. Een geschiedenis kan achteraf worden opgeschoond, maar dat is een onderwerp op zich.
