---
postId: 103
title: "Statyczne strony i nic z zewnątrz"
description: "Publiczna witryna to folder gotowych stron. Czcionki, ikony, a nawet wyszukiwarka pochodzą z samego bloga."
date: "2026-10-02"
slug: statyczne-strony-i-nic-z-zewnatrz
image: /images/rings.svg
featured: false
pinned: false
categories: ["Podstawy"]
tags: ["Szybkość", "Prywatność"]
---

To, co widzą tu odwiedzający, zostało zapisane na dysku raz, podczas budowania bloga. Żaden serwer nie składa strony, gdy ktoś na nią czeka, i nie ma bazy danych, która mogłaby działać wolno lub paść ofiarą włamania.

Dzięki temu witryna jest szybka i tania w utrzymaniu: folder z plikami można hostować niemal wszędzie, często za darmo.

<!--more-->

## Nic z zewnątrz

Strony nie pobierają niczego od innych firm. Czcionki są częścią zbudowanej witryny, ikony również, i żadna strona nie wysyła zapytań do podmiotów trzecich. Nikogo innego nie powinno obchodzić, kto czyta ten blog.

## Wyszukiwanie bez serwera

Wyszukiwarka działa w przeglądarce. Na koniec budowania powstaje indeks wszystkich wpisów i stron, podzielony na małe pliki, a okno wyszukiwania pobiera tylko te części, których wymaga zapytanie. Można to sprawdzić, klikając pole wyszukiwania w panelu bocznym.

- strony są budowane raz, a potem tylko udostępniane
- obrazki mają taką szerokość, jakiej wymaga ekran
- zmiana w treści uruchamia ponowne budowanie witryny
