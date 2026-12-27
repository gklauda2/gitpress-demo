---
postId: 103
title: "Statiska sidor, och inget utifrån"
description: "Den publika webbplatsen är en mapp med färdiga sidor. Typsnitt, ikoner och även sökningen kommer från bloggen själv."
date: "2026-10-02"
slug: statiska-sidor-och-inget-utifran
image: /images/rings.svg
featured: false
pinned: false
categories: ["Grunder"]
tags: ["Hastighet", "Integritet"]
---

Det besökarna ser här skrevs till disk en gång, när bloggen byggdes. Ingen server sätter ihop en sida medan någon väntar på den, och det finns ingen databas som kan vara långsam eller utsättas för intrång.

Det gör webbplatsen både snabb och billig: en mapp med filer kan ligga nästan var som helst, ofta gratis.

<!--more-->

## Inget utifrån

Sidorna laddar ingenting från andra företag. Typsnitten ingår i bygget, ikonerna också, och ingen sida hämtar något från tredje part. Vem som läser den här bloggen angår ingen annan.

## En sökning utan server

Sökningen körs i webbläsaren. Bygget avslutas med att ett index över alla inlägg och sidor skrivs, uppdelat i små filer, och sökfönstret laddar bara de delar som en sökning behöver. Prova: klicka på sökfältet i sidofältet.

- sidorna byggs en gång och behöver sedan bara levereras
- bilderna kommer i den bredd som skärmen behöver
- en ändring i innehållet startar ett nytt bygge
