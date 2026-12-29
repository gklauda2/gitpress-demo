---
postId: 102
title: "Editorul scrie commit-uri"
description: "Nimeni nu trebuie să știe Git ca să scrie aici: administrarea are un editor cu previzualizare, iar salvarea este un commit."
date: "2026-09-17"
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Scriere"]
tags: ["Editor", "Git"]
---

Un blog făcut din fișiere sună a muncă pentru cei cărora le place terminalul. Nu este așa: pe lângă site-ul public rulează o a doua instanță, administrarea, cu un editor pe două coloane.

În stânga scrii, în dreapta vezi articolul cu aspectul blogului, la lățimea unui telefon, a unei tablete sau a unui ecran de calculator.

<!--more-->

![Editorul cu previzualizarea în timp real](/uploads/2026/12/editor.avif)

## Salvarea

Te autentifici cu contul tău GitHub. **Salvarea unui articol este un commit** în repository-ul blogului, sub numele tău, iar site-ul public se reconstruiește cu el. Istoricul blogului este istoricul repository-ului.

## Biblioteca media

Imaginile se încarcă în editor și sunt aranjate pe ani și luni, ca în WordPress. Sunt convertite în AVIF direct în browser, cu versiuni mai înguste pentru ecrane mici. Înainte de ștergerea unei imagini, biblioteca spune unde este încă folosită.

Administrarea se află la adresa blogului, sub `/admin/`. Paginile publice nu trimit la ea și nu au nevoie de ea ca să funcționeze.

## Un istoric fără goluri

Pentru că fiecare modificare este un commit, nu se pierde nimic: orice versiune a oricărui articol poate fi consultată și readusă.

Același istoric arată și fiecare ciornă oricui poate citi repository-ul. Păstrează privat repository-ul unui blog, în afară de cazul în care accepți ca oricine să-i citească ciornele. Istoricul poate fi curățat ulterior, dar acesta este un subiect separat.
