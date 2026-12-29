---
postId: 103
title: "Pagini statice și nimic din altă parte"
description: "Site-ul public este un dosar cu pagini gata făcute. Fonturile, iconurile, până și căutarea vin chiar de la blog."
date: "2026-10-02"
image: /images/rings.svg
featured: false
pinned: false
categories: ["Noțiuni de bază"]
tags: ["Viteză", "Confidențialitate"]
---

Ce văd vizitatorii aici a fost scris pe disc o singură dată, când a fost construit blogul. Niciun server nu asamblează pagina în timp ce cineva o așteaptă și nu există o bază de date care să fie lentă sau să poată fi spartă.

Asta face site-ul rapid și ieftin: un dosar cu fișiere poate fi găzduit aproape oriunde, adesea gratuit.

<!--more-->

## Nimic din altă parte

Paginile nu încarcă nimic de la alte companii. Fonturile fac parte din build, iconurile la fel, și nicio pagină nu cere nimic de la terți. Nu este treaba nimănui altcuiva cine citește acest blog.

## O căutare fără server

Căutarea rulează în browser. La finalul build-ului se scrie un index al tuturor articolelor și paginilor, împărțit în fișiere mici, iar fereastra de căutare încarcă doar părțile de care are nevoie o interogare. Încearcă: apasă pe câmpul de căutare din bara laterală.

- paginile sunt construite o dată și apoi doar livrate
- imaginile vin la lățimea de care are nevoie ecranul
- o modificare a conținutului pornește un build nou
